import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams, Navigate } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, ShieldAlert, Sparkles } from 'lucide-react'
import {
  findLesson,
  getFlatLessons,
  getFormation,
  getProgress,
  getResumeLesson,
  isLessonComplete,
  markLessonComplete,
  markLessonIncomplete,
} from '@/lib/learning'
import type { Formation } from '@/lib/learning'
import { useToast } from '@/components/parcours/Toast'
import { useAccess } from '@/context/AccessContext'
import ParcoursHeader from '@/pages/parcours/ParcoursHeader'
import ParcoursSidebar from '@/pages/parcours/ParcoursSidebar'
import LessonView from '@/pages/parcours/LessonView'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

/** Une leçon est accessible si toutes les leçons des modules précédents sont terminées. */
function isLessonLocked(formation: Formation, lessonId: string, done: Set<string>): boolean {
  const loc = findLesson(formation, lessonId)
  if (!loc) return true
  const moduleIndex = formation.modules.findIndex((m) => m.id === loc.module.id)
  for (let i = 0; i < moduleIndex; i++) {
    if (formation.modules[i].lecons.some((l) => !done.has(l.id))) return true
  }
  return false
}

function NotFound() {
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="flex max-w-md flex-col items-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/40 bg-night-800">
          <ShieldAlert className="h-8 w-8 text-amber-400" />
        </span>
        <h1 className="mt-6 font-display text-[28px] font-bold tracking-[-0.02em] text-ivory-50">
          Formation introuvable
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ivory-300">
          Cette formation n’existe pas ou n’est pas accessible. Retrouvez vos 12 formations
          depuis votre espace apprenant.
        </p>
        <Link
          to="/dashboard"
          className="mt-8 flex h-12 items-center rounded-full bg-amber-400 px-7 font-display text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300"
        >
          Retour à mon espace
        </Link>
      </motion.div>
    </div>
  )
}

export default function Parcours() {
  const { formationId } = useParams<{ formationId: string }>()
  const formation = getFormation(formationId)
  const { toast, showToast } = useToast()
  const { hasFormationAccess } = useAccess()

  const hasAccess = formationId ? hasFormationAccess(formationId) : false

  const [version, setVersion] = useState(0)
  const refresh = useCallback(() => setVersion((v) => v + 1), [])

  const flatLessons = useMemo(
    () => (formation ? getFlatLessons(formation) : []),
    [formation],
  )

  const [currentLessonId, setCurrentLessonId] = useState<string | null>(null)
  const [planOpen, setPlanOpen] = useState(false)
  const [welcomeDismissed, setWelcomeDismissed] = useState(false)
  const resumeToasted = useRef(false)

  // Initialisation / reprise à la leçon en cours
  useEffect(() => {
    if (!formation) return
    const resume = getResumeLesson(formation.id)
    setCurrentLessonId(resume?.id ?? flatLessons[0]?.id ?? null)
  }, [formation, flatLessons])

  const progress = formation ? getProgress(formation.id) : null
  void version

  // Toast de reprise (une seule fois par formation)
  useEffect(() => {
    if (!formation || !progress || resumeToasted.current) return
    resumeToasted.current = true
    if (progress.completedCount > 0 && progress.completedCount < progress.totalLessons) {
      const resume = getResumeLesson(formation.id)
      const idx = resume ? flatLessons.findIndex((l) => l.id === resume.id) : -1
      if (idx >= 0) showToast(`Reprise à la leçon ${idx + 1}`)
    }
  }, [formation, progress, flatLessons, showToast])

  const doneSet = useMemo(
    () => new Set(progress?.completedLessons ?? []),
    [progress],
  )

  const currentIndex = currentLessonId
    ? flatLessons.findIndex((l) => l.id === currentLessonId)
    : -1

  const selectLesson = useCallback(
    (lessonId: string) => {
      if (!formation) return
      if (isLessonLocked(formation, lessonId, doneSet)) {
        showToast('Terminez le module précédent pour débloquer cette leçon.')
        return
      }
      setCurrentLessonId(lessonId)
      setPlanOpen(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [formation, doneSet, showToast],
  )

  const goToIndex = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= flatLessons.length) return
      selectLesson(flatLessons[idx].id)
    },
    [flatLessons, selectLesson],
  )

  const currentLesson = currentIndex >= 0 ? flatLessons[currentIndex] : null
  const isDone = formation && currentLesson ? isLessonComplete(formation.id, currentLesson.id) : false

  const toggleDone = useCallback(() => {
    if (!formation || !currentLesson) return
    if (isLessonComplete(formation.id, currentLesson.id)) {
      markLessonIncomplete(formation.id, currentLesson.id)
    } else {
      markLessonComplete(formation.id, currentLesson.id)
    }
    refresh()
  }, [formation, currentLesson, refresh])

  const nextLesson = currentIndex >= 0 && currentIndex < flatLessons.length - 1
    ? flatLessons[currentIndex + 1]
    : null
  const canGoNext =
    !!formation && !!nextLesson && !!isDone && !isLessonLocked(formation, nextLesson.id, doneSet)

  // Navigation clavier ← →
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goToIndex(currentIndex - 1)
      else if (e.key === 'ArrowRight' && canGoNext) goToIndex(currentIndex + 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [currentIndex, canGoNext, goToIndex])

  if (!formation || !progress) return <NotFound />

  if (!hasAccess) return <Navigate to="/pricing" replace />

  const showWelcome = progress.completedCount === 0 && !welcomeDismissed
  const currentLocation = currentLesson ? findLesson(formation, currentLesson.id) : null

  return (
    <div className="bg-night-950">
      <ParcoursHeader formation={formation} progress={progress} />

      {/* Bouton plan mobile */}
      <div className="sticky top-[136px] z-30 border-b border-night-700 bg-night-900 lg:hidden">
        <button
          type="button"
          onClick={() => setPlanOpen((o) => !o)}
          aria-expanded={planOpen}
          className="flex h-12 w-full items-center justify-between px-4"
        >
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-300">
            Plan de formation · {progress.completedCount}/{progress.totalLessons}
          </span>
          <motion.span animate={{ rotate: planOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronDown className="h-4 w-4 text-ivory-500" />
          </motion.span>
        </button>
      </div>

      {/* Panneau plan mobile (overlay) */}
      <AnimatePresence>
        {planOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-night-950/70 lg:hidden"
              onClick={() => setPlanOpen(false)}
            />
            <motion.div
              key="panel"
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
              className="fixed inset-x-0 top-[136px] z-50 max-h-[70dvh] overflow-hidden border-b border-night-700 bg-night-900 lg:hidden"
            >
              <ParcoursSidebar
                formation={formation}
                progress={progress}
                currentLessonId={currentLessonId ?? ''}
                onSelect={selectLesson}
                onLockedClick={() =>
                  showToast('Terminez le module précédent pour débloquer cette leçon.')
                }
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex">
        {/* Sidebar desktop */}
        <aside className="sticky top-[144px] hidden h-[calc(100dvh-144px)] w-[320px] shrink-0 border-r border-night-700 bg-night-900 lg:block">
          <ParcoursSidebar
            formation={formation}
            progress={progress}
            currentLessonId={currentLessonId ?? ''}
            onSelect={selectLesson}
            onLockedClick={() =>
              showToast('Terminez le module précédent pour débloquer cette leçon.')
            }
          />
        </aside>

        {/* Colonne contenu */}
        <div className="relative min-w-0 flex-1">
          {/* Halo ambre discret */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[500px]"
            style={{
              background:
                'radial-gradient(ellipse 500px 300px at 50% 0%, rgba(245,166,35,0.06), transparent)',
            }}
          />

          {/* Bannière de bienvenue (formation à 0 %) */}
          <AnimatePresence>
            {showWelcome && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                transition={{ duration: 0.5, ease: EASE }}
                className="relative z-10 mx-auto mt-8 max-w-[760px] px-6 md:px-12"
              >
                <div className="flex flex-col items-start gap-4 rounded-2xl border border-amber-400/50 bg-night-800 p-6 sm:flex-row sm:items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15">
                    <Sparkles className="h-5 w-5 text-amber-400" />
                  </span>
                  <p className="flex-1 text-[15px] leading-relaxed text-ivory-300">
                    <strong className="font-semibold text-ivory-50">
                      Bienvenue dans votre formation.
                    </strong>{' '}
                    Progressez à votre rythme : votre avancement est enregistré automatiquement.
                  </p>
                  <button
                    type="button"
                    onClick={() => setWelcomeDismissed(true)}
                    className="h-11 shrink-0 rounded-full bg-amber-400 px-6 font-display text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300"
                  >
                    Commencer
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {currentLesson && currentLocation ? (
            <LessonView
              formation={formation}
              lesson={currentLesson}
              moduleIndex={formation.modules.findIndex((m) => m.id === currentLocation.module.id)}
              lessonIndexInModule={currentLocation.lessonIndex}
              flatIndex={currentIndex}
              totalLessons={flatLessons.length}
              isDone={!!isDone}
              isFirst={currentIndex === 0}
              isLast={currentIndex === flatLessons.length - 1}
              canGoNext={canGoNext}
              qcmUnlocked={progress.qcmUnlocked}
              onToggleDone={toggleDone}
              onPrev={() => goToIndex(currentIndex - 1)}
              onNext={() => goToIndex(currentIndex + 1)}
            />
          ) : null}
        </div>
      </div>

      {toast}
    </div>
  )
}
