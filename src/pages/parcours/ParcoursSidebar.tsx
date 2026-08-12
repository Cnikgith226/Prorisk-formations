import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, ClipboardCheck, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Formation, FormationProgress, Lesson } from '@/lib/learning'

interface SidebarProps {
  formation: Formation
  progress: FormationProgress
  currentLessonId: string
  onSelect: (lessonId: string) => void
  onLockedClick: () => void
}

function moduleDuration(lecons: Lesson[]): number {
  return lecons.reduce((sum, l) => sum + l.dureeMin, 0)
}

/** Un module est verrouillé tant que le module précédent n'est pas terminé. */
function isModuleLocked(formation: Formation, moduleIndex: number, done: Set<string>): boolean {
  if (moduleIndex === 0) return false
  const prev = formation.modules[moduleIndex - 1]
  return prev.lecons.some((l) => !done.has(l.id))
}

export default function ParcoursSidebar({
  formation,
  progress,
  currentLessonId,
  onSelect,
  onLockedClick,
}: SidebarProps) {
  const done = new Set(progress.completedLessons)
  const [closedModules, setClosedModules] = useState<Set<string>>(new Set())

  const toggleModule = (id: string) => {
    setClosedModules((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-baseline justify-between px-6 pt-6">
        <span className="label-mono text-ivory-500">Plan de formation</span>
        <span className="font-mono text-[11px] font-medium text-ivory-500">
          {progress.completedCount} / {progress.totalLessons} leçons
        </span>
      </div>

      <div className="mt-4 flex-1 space-y-1 overflow-y-auto px-4 pb-4">
        {formation.modules.map((module, mIndex) => {
          const locked = isModuleLocked(formation, mIndex, done)
          const isClosed = closedModules.has(module.id)
          return (
            <div key={module.id} className="rounded-xl">
              <button
                type="button"
                onClick={() => toggleModule(module.id)}
                className="flex w-full items-start gap-3 rounded-xl px-2 py-3 text-left transition-colors hover:bg-night-800"
                aria-expanded={!isClosed}
              >
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400">
                    Module {String(mIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-0.5 block font-display text-[15px] font-semibold leading-snug text-ivory-50">
                    {module.titre}
                  </span>
                  <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-500">
                    {moduleDuration(module.lecons)} min
                    {locked && ' · verrouillé'}
                  </span>
                </div>
                <motion.span
                  animate={{ rotate: isClosed ? 0 : 180 }}
                  transition={{ duration: 0.3 }}
                  className="mt-1 shrink-0 text-ivory-500"
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {!isClosed && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    {module.lecons.map((lesson) => {
                      const isDone = done.has(lesson.id)
                      const isCurrent = lesson.id === currentLessonId
                      const lessonLocked = locked
                      return (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            disabled={lessonLocked}
                            onClick={() => (lessonLocked ? onLockedClick() : onSelect(lesson.id))}
                            className={cn(
                              'group flex min-h-[48px] w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-200',
                              isCurrent
                                ? 'border-l-2 border-amber-400 bg-night-800'
                                : 'border-l-2 border-transparent hover:bg-night-800',
                              lessonLocked && 'cursor-not-allowed',
                            )}
                          >
                            {/* Pastille d'état */}
                            <span className="relative mt-1 flex h-4 w-4 shrink-0 items-center justify-center">
                              {isDone ? (
                                <motion.span
                                  initial={{ scale: 0.6 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                                  className="flex h-4 w-4 items-center justify-center rounded-full bg-teal-400"
                                >
                                  <Check className="h-2.5 w-2.5 text-night-950" strokeWidth={3.5} />
                                </motion.span>
                              ) : isCurrent ? (
                                <>
                                  <span className="absolute inset-0 animate-pulse rounded-full border-2 border-amber-400" />
                                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                                </>
                              ) : lessonLocked ? (
                                <Lock className="h-3.5 w-3.5 text-ivory-500" />
                              ) : (
                                <span className="h-4 w-4 rounded-full border-2 border-night-700" />
                              )}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span
                                className={cn(
                                  'block text-[15px] leading-snug transition-colors',
                                  isDone
                                    ? 'text-ivory-500'
                                    : isCurrent
                                      ? 'text-ivory-50'
                                      : lessonLocked
                                        ? 'text-ivory-500'
                                        : 'text-ivory-300 group-hover:text-ivory-50',
                                )}
                              >
                                {lesson.titre}
                              </span>
                              <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-[0.12em] text-ivory-500">
                                {lesson.dureeMin} min
                              </span>
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      {/* Item QCM */}
      <div className="border-t border-night-700 p-4">
        {progress.qcmUnlocked ? (
          <div className="rounded-xl border border-amber-400/60 bg-night-800 p-4 shadow-[0_0_32px_rgba(245,166,35,0.12)]">
            <div className="flex items-center gap-2.5">
              <ClipboardCheck className="h-5 w-5 shrink-0 text-amber-400" />
              <span className="font-display text-[15px] font-semibold text-ivory-50">
                QCM final débloqué
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-ivory-300">
              20 questions, réussite à 12/20. Votre attestation vous attend.
            </p>
            <Link
              to={`/parcours/${formation.id}/qcm`}
              className="mt-3 flex h-11 items-center justify-center rounded-full bg-amber-400 font-display text-sm font-semibold text-night-950 transition-all hover:bg-amber-300"
            >
              Accéder au QCM
            </Link>
          </div>
        ) : (
          <div className="rounded-xl border border-night-700 bg-night-800/50 p-4">
            <div className="flex items-center gap-2.5">
              <ClipboardCheck className="h-5 w-5 shrink-0 text-ivory-500" />
              <span className="font-display text-[15px] font-semibold text-ivory-300">
                QCM final
              </span>
              <Lock className="ml-auto h-4 w-4 shrink-0 text-ivory-500" />
            </div>
            <p className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ivory-500">
              Débloqué à 100 %
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
