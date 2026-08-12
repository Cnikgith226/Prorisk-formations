import { useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardCheck,
  KeyRound,
  Lightbulb,
  Lock,
  Scale,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Formation, Lesson, LessonBlock } from '@/lib/learning'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const blockVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
}

function Encadre({ block }: { block: Extract<LessonBlock, { kind: 'encadre' }> }) {
  const isReg = block.variante === 'reglementation'
  return (
    <motion.div variants={blockVariants} className="relative overflow-hidden">
      <motion.span
        aria-hidden
        className={cn('absolute inset-y-0 left-0 w-[3px]', isReg ? 'bg-signal-red' : 'bg-amber-400')}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.4, ease: EASE }}
        style={{ transformOrigin: 'top' }}
      />
      <div className="rounded-r-xl border border-l-0 border-night-700 bg-night-800 px-6 py-5">
        <div className="flex items-center gap-2">
          {isReg ? (
            <Scale className="h-4 w-4 shrink-0 text-signal-red" />
          ) : (
            <Lightbulb className="h-4 w-4 shrink-0 text-amber-400" />
          )}
          <span
            className={cn(
              'font-mono text-[11px] font-bold uppercase tracking-[0.14em]',
              isReg ? 'text-signal-red' : 'text-amber-400',
            )}
          >
            {isReg ? 'Référence réglementaire' : 'À retenir'}
          </span>
        </div>
        <p className="mt-2 font-display text-[15px] font-semibold text-ivory-50">{block.titre}</p>
        <p className="mt-1.5 break-words text-[15px] leading-relaxed text-ivory-300">
          {block.texte}
        </p>
      </div>
    </motion.div>
  )
}

/** Burst de 6 particules ambre autour du bouton « Marquer comme terminé ». */
function Burst({ triggerKey }: { triggerKey: number }) {
  if (triggerKey === 0) return null
  return (
    <span key={triggerKey} aria-hidden className="pointer-events-none absolute inset-0">
      {Array.from({ length: 6 }, (_, i) => {
        const angle = (i / 6) * Math.PI * 2
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full bg-amber-400"
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos(angle) * 40,
              y: Math.sin(angle) * 40,
              opacity: 0,
              scale: 0.4,
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        )
      })}
    </span>
  )
}

interface LessonViewProps {
  formation: Formation
  lesson: Lesson
  moduleIndex: number
  lessonIndexInModule: number
  flatIndex: number
  totalLessons: number
  isDone: boolean
  isFirst: boolean
  isLast: boolean
  canGoNext: boolean
  qcmUnlocked: boolean
  onToggleDone: () => void
  onPrev: () => void
  onNext: () => void
}

export default function LessonView({
  formation,
  lesson,
  moduleIndex,
  lessonIndexInModule,
  isDone,
  isFirst,
  isLast,
  canGoNext,
  qcmUnlocked,
  onToggleDone,
  onPrev,
  onNext,
}: LessonViewProps) {
  const module = formation.modules[moduleIndex]
  const [burstKey, setBurstKey] = useState(0)

  const handleToggle = () => {
    if (!isDone) setBurstKey((k) => k + 1)
    onToggleDone()
  }

  return (
    <div className="flex min-h-full flex-col">
      {/* Contenu de la leçon */}
      <motion.article
        key={lesson.id}
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-[760px] flex-1 px-6 py-10 md:px-12 md:py-14"
      >
        <motion.p
          variants={blockVariants}
          className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-500"
        >
          Module {String(moduleIndex + 1).padStart(2, '0')} · Leçon {lessonIndexInModule + 1} /{' '}
          {module.lecons.length} · Lecture {lesson.dureeMin} min
        </motion.p>

        <motion.h2
          variants={blockVariants}
          className="mt-4 font-display text-[clamp(1.5rem,6vw,1.75rem)] font-bold leading-tight tracking-[-0.02em] text-ivory-50 md:text-[clamp(1.75rem,3vw,2.5rem)]"
        >
          {lesson.titre}
        </motion.h2>

        <div className="mt-8 space-y-6">
          {lesson.contenu.map((block, i) => {
            if (block.kind === 'paragraphe') {
              return (
                <motion.p
                  key={i}
                  variants={blockVariants}
                  className="break-words text-[15px] leading-[1.65] text-ivory-300 md:text-base"
                >
                  {block.texte}
                </motion.p>
              )
            }
            if (block.kind === 'sous-titre') {
              return (
                <motion.h3
                  key={i}
                  variants={blockVariants}
                  className="border-l-[3px] border-amber-400 pl-4 font-display text-xl font-semibold text-ivory-50"
                >
                  {block.texte}
                </motion.h3>
              )
            }
            if (block.kind === 'liste') {
              return (
                <motion.ul key={i} variants={blockVariants} className="space-y-3">
                  {block.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-[15px] leading-[1.65] text-ivory-300 md:text-base">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden />
                      <span className="break-words">{item}</span>
                    </li>
                  ))}
                </motion.ul>
              )
            }
            return <Encadre key={i} block={block} />
          })}
        </div>

        {/* Points clés */}
        <motion.div
          variants={blockVariants}
          className="mt-10 rounded-2xl border border-night-700 bg-night-800 p-6 shadow-[0_0_48px_rgba(45,212,168,0.05)]"
        >
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 shrink-0 text-amber-400" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400">
              Points clés
            </span>
          </div>
          <ul className="mt-4 space-y-3">
            {lesson.pointsCles.map((point, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-400/15">
                  <Check className="h-2.5 w-2.5 text-teal-400" strokeWidth={3} />
                </span>
                <span className="break-words text-[15px] leading-relaxed text-ivory-50">{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Illustration thématique */}
        <motion.figure variants={blockVariants} className="mt-10">
          <img
            src={formation.image}
            alt={`Illustration — ${formation.themeTitre}`}
            className="aspect-[16/10] w-full rounded-xl border border-night-700 object-cover"
            loading="lazy"
          />
          <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ivory-500">
            {formation.themeTitre} — chantier en conditions réelles
          </figcaption>
        </motion.figure>
      </motion.article>

      {/* Barre d'actions */}
      <div className="sticky bottom-0 border-t border-night-700 bg-night-950/90 backdrop-blur-[12px]">
        <div className="mx-auto flex w-full max-w-[760px] flex-col gap-3 px-6 py-4 md:flex-row md:items-center md:justify-between md:px-12">
          {/* Précédente */}
          <button
            type="button"
            onClick={onPrev}
            disabled={isFirst}
            className={cn(
              'order-2 flex h-12 items-center justify-center gap-2 rounded-full border border-night-700 px-5 text-sm font-medium text-ivory-300 transition-colors md:order-1',
              isFirst
                ? 'cursor-not-allowed opacity-40'
                : 'hover:border-amber-400/60 hover:text-ivory-50',
            )}
          >
            <ArrowLeft className="h-4 w-4" />
            Leçon précédente
          </button>

          {/* Marquer comme terminé */}
          <div className="relative order-1 md:order-2">
            <Burst triggerKey={burstKey} />
            <motion.button
              type="button"
              onClick={handleToggle}
              whileTap={{ scale: 0.97 }}
              title={isDone ? 'Marquer comme non terminé' : undefined}
              className={cn(
                'flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-display text-sm font-semibold transition-colors duration-300',
                isDone
                  ? 'bg-teal-400 text-night-950'
                  : 'bg-amber-400 text-night-950 hover:bg-amber-300',
              )}
            >
              <Check className="h-4 w-4" strokeWidth={3} />
              {isDone ? 'Terminé' : 'Marquer comme terminé'}
            </motion.button>
          </div>

          {/* Suivante / QCM */}
          {isLast ? (
            qcmUnlocked ? (
              <Link
                to={`/parcours/${formation.id}/qcm`}
                className="order-3 flex h-12 items-center justify-center gap-2 rounded-full bg-amber-400 px-6 font-display text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300"
              >
                <ClipboardCheck className="h-4 w-4" />
                Accéder au QCM
              </Link>
            ) : (
              <span
                title="Terminez toutes les leçons pour débloquer le QCM"
                className="order-3 flex h-12 cursor-not-allowed items-center justify-center gap-2 rounded-full bg-amber-400/40 px-6 font-display text-sm font-semibold text-night-950/70"
              >
                <Lock className="h-4 w-4" />
                Accéder au QCM
              </span>
            )
          ) : (
            <button
              type="button"
              onClick={onNext}
              disabled={!canGoNext}
              title={!canGoNext ? 'Terminez d’abord cette leçon' : undefined}
              className={cn(
                'group order-3 flex h-12 items-center justify-center gap-2 rounded-full border border-night-700 px-5 text-sm font-medium transition-colors',
                canGoNext
                  ? 'text-ivory-50 hover:border-amber-400/60'
                  : 'cursor-not-allowed text-ivory-300 opacity-50',
              )}
            >
              Leçon suivante
              <ArrowRight
                className={cn(
                  'h-4 w-4 transition-transform',
                  canGoNext && 'group-hover:translate-x-1',
                )}
              />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
