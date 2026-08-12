import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, Check, ChevronDown, RotateCcw, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { QCM_PASS_SCORE } from '@/lib/learning'
import type { Formation, QcmQuestion } from '@/lib/learning'
import Confetti from '@/components/parcours/Confetti'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

function Gauge({ score, total }: { score: number; total: number }) {
  const radius = 70
  const circumference = 2 * Math.PI * radius
  const passed = score >= QCM_PASS_SCORE
  const color = passed ? '#2DD4A8' : '#E4573D'
  const target = circumference * (1 - score / total)

  return (
    <div className="relative h-32 w-32 md:h-40 md:w-40">
      <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90">
        <circle cx="80" cy="80" r={radius} fill="none" stroke="#1E2E47" strokeWidth="10" />
        <motion.circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: target }}
          transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1], delay: 0.3 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl font-bold text-ivory-50 md:text-[44px]">
          {score}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-500">
          / {total}
        </span>
      </div>
    </div>
  )
}

interface ResultScreenProps {
  formation: Formation
  questions: QcmQuestion[]
  answers: (number | null)[]
  score: number
  passed: boolean
  bestScore: number
  onReplay: () => void
}

export default function ResultScreen({
  formation,
  questions,
  answers,
  score,
  passed,
  bestScore,
  onReplay,
}: ResultScreenProps) {
  const [correctionOpen, setCorrectionOpen] = useState(false)
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

  const toggleItem = (i: number) => {
    setOpenItems((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  const missing = QCM_PASS_SCORE - score

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="relative mx-auto w-full max-w-[640px] px-6 py-14"
    >
      {passed && <Confetti />}

      <div
        className={cn(
          'relative flex flex-col items-center rounded-2xl border-[1.5px] bg-night-800 p-7 text-center md:p-12',
          passed ? 'border-teal-400' : 'border-signal-red',
        )}
      >
        <Gauge score={score} total={questions.length} />
        <span className="mt-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-500">
          Seuil de réussite : {QCM_PASS_SCORE} / {questions.length}
        </span>

        {passed ? (
          <>
            <h1 className="mt-6 font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-ivory-50 md:text-[32px]">
              Félicitations, formation <em className="italic text-teal-400">validée</em> !
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-ivory-300 md:text-base">
              Vous avez validé le QCM avec {score}/{questions.length}. Votre attestation de fin
              de formation est disponible immédiatement.
            </p>
            <Link
              to={`/attestation/${formation.id}`}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-teal-400 py-3.5 font-display text-[15px] font-semibold text-night-950 transition-colors hover:brightness-110"
            >
              <Award className="h-5 w-5" />
              Obtenir mon attestation
            </Link>
          </>
        ) : (
          <>
            <h1 className="mt-6 font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-ivory-50 md:text-[32px]">
              Pas encore <em className="italic text-amber-400">validé</em> — vous y êtes presque.
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-ivory-300 md:text-base">
              Il vous manque {missing} bonne{missing > 1 ? 's' : ''} réponse{missing > 1 ? 's' : ''}{' '}
              pour atteindre le seuil de {QCM_PASS_SCORE}/{questions.length}. Relisez les leçons
              clés puis retentez le QCM : il est rejouable sans limite.
            </p>
            <button
              type="button"
              onClick={onReplay}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 py-3.5 font-display text-[15px] font-semibold text-night-950 transition-colors hover:bg-amber-300"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={2.5} />
              Rejouer le QCM
            </button>
          </>
        )}

        <p className="mt-5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-500">
          Meilleur score : {bestScore} / {questions.length}
        </p>

        <button
          type="button"
          onClick={() => setCorrectionOpen((o) => !o)}
          className="mt-4 flex items-center gap-2 text-sm font-medium text-ivory-300 transition-colors hover:text-amber-400"
        >
          Revoir la correction
          <motion.span animate={{ rotate: correctionOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </button>

        {!passed && (
          <Link
            to={`/parcours/${formation.id}`}
            className="mt-3 text-[15px] font-medium text-ivory-300 underline-offset-4 transition-colors hover:text-amber-400 hover:underline"
          >
            Retour aux leçons
          </Link>
        )}
      </div>

      {/* Correction en accordéons */}
      <AnimatePresence>
        {correctionOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="overflow-hidden"
          >
            <div className="mt-6 space-y-3">
              {questions.map((q, i) => {
                const userAnswer = answers[i]
                const isCorrect = userAnswer === q.reponse
                const isOpen = openItems.has(i)
                return (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.05, ease: EASE }}
                    className="overflow-hidden rounded-xl border border-night-700 bg-night-800"
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-night-800/70"
                    >
                      <span className="mt-0.5 font-mono text-[11px] font-bold text-ivory-500">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1 break-words text-[15px] leading-snug text-ivory-50">
                        {q.question}
                      </span>
                      <span
                        className={cn(
                          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full',
                          isCorrect ? 'bg-teal-400/15 text-teal-400' : 'bg-signal-red/15 text-signal-red',
                        )}
                      >
                        {isCorrect ? (
                          <Check className="h-3 w-3" strokeWidth={3} />
                        ) : (
                          <X className="h-3 w-3" strokeWidth={3} />
                        )}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-0.5 shrink-0 text-ivory-500"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: 'auto' }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-2.5 border-t border-night-700 px-5 py-4">
                            {q.options.map((option, oIndex) => {
                              const isGoodAnswer = oIndex === q.reponse
                              const isUserAnswer = oIndex === userAnswer
                              return (
                                <div
                                  key={oIndex}
                                  className={cn(
                                    'flex items-start gap-3 rounded-lg border px-4 py-3 text-[15px] leading-relaxed',
                                    isGoodAnswer
                                      ? 'border-teal-400 bg-teal-400/[0.08] text-ivory-50'
                                      : isUserAnswer
                                        ? 'border-signal-red bg-signal-red/[0.06] text-ivory-300'
                                        : 'border-night-700 bg-night-900 text-ivory-300',
                                  )}
                                >
                                  {isGoodAnswer && (
                                    <Check className="mt-1 h-4 w-4 shrink-0 text-teal-400" strokeWidth={3} />
                                  )}
                                  {isUserAnswer && !isGoodAnswer && (
                                    <X className="mt-1 h-4 w-4 shrink-0 text-signal-red" strokeWidth={3} />
                                  )}
                                  <span className="break-words">{option}</span>
                                </div>
                              )
                            })}
                            {userAnswer === null && (
                              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-signal-red">
                                Sans réponse
                              </p>
                            )}
                            <div className="mt-2 border-l-[3px] border-amber-400 bg-night-900 px-4 py-3">
                              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400">
                                Pourquoi ?
                              </span>
                              <p className="mt-1.5 break-words text-[15px] leading-relaxed text-ivory-300">
                                {q.explication}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
