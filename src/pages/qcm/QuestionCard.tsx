import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { QcmQuestion } from '@/lib/learning'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]
const LETTERS = ['A', 'B', 'C', 'D']

interface QuestionCardProps {
  question: QcmQuestion
  index: number
  total: number
  selected: number | null
  direction: 1 | -1
  answeredCount: number
  onSelect: (optionIndex: number) => void
  onPrev: () => void
  onNext: () => void
  onValidate: () => void
}

export default function QuestionCard({
  question,
  index,
  total,
  selected,
  direction,
  answeredCount,
  onSelect,
  onPrev,
  onNext,
  onValidate,
}: QuestionCardProps) {
  const isFirst = index === 0
  const isLast = index === total - 1
  const missing = total - answeredCount

  return (
    <motion.div
      key={question.id + String(index)}
      initial={{ opacity: 0, x: 60 * direction }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -60 * direction }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      <div className="rounded-2xl border border-night-700 bg-night-800 p-6 md:p-10">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-500">
          {question.categorie}
        </span>
        <h2 className="mt-3 break-words font-display text-[19px] font-semibold leading-[1.4] text-ivory-50 md:text-[22px]">
          {question.question}
        </h2>

        <div className="mt-7 space-y-3" role="radiogroup" aria-label="Options de réponse">
          {question.options.map((option, oIndex) => {
            const isSelected = selected === oIndex
            return (
              <button
                key={oIndex}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelect(oIndex)}
                className={cn(
                  'flex w-full items-start gap-4 rounded-xl border-[1.5px] px-5 py-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400',
                  isSelected
                    ? 'border-amber-400 bg-night-800 shadow-[inset_0_0_0_999px_rgba(245,166,35,0.06)]'
                    : 'border-night-700 bg-night-900 hover:border-amber-400/50 hover:bg-night-800',
                )}
              >
                <span
                  className={cn(
                    'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[12px] font-bold transition-colors',
                    isSelected ? 'bg-amber-400 text-night-950' : 'bg-night-800 text-amber-400',
                  )}
                >
                  {LETTERS[oIndex]}
                </span>
                <span className="min-w-0 flex-1 break-words text-[15px] leading-relaxed text-ivory-50 md:text-base">
                  {option}
                </span>
                <span
                  className={cn(
                    'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
                    isSelected ? 'border-amber-400' : 'border-night-700',
                  )}
                >
                  {isSelected && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 600, damping: 20, duration: 0.25 }}
                      className="h-2.5 w-2.5 rounded-full bg-amber-400"
                    />
                  )}
                </span>
              </button>
            )
          })}
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onPrev}
            disabled={isFirst}
            className={cn(
              'flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-ivory-300 transition-colors md:px-5',
              isFirst ? 'cursor-not-allowed opacity-40' : 'hover:text-ivory-50',
            )}
          >
            <ArrowLeft className="h-4 w-4" />
            Précédente
          </button>

          {isLast ? (
            <button
              type="button"
              onClick={onValidate}
              title={missing > 0 ? `${missing} question${missing > 1 ? 's' : ''} sans réponse` : undefined}
              className={cn(
                'flex h-12 items-center gap-2 rounded-full bg-amber-400 px-6 font-display text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300',
                selected === null && 'opacity-60',
              )}
            >
              <Check className="h-4 w-4" strokeWidth={3} />
              Valider mes réponses
            </button>
          ) : (
            <button
              type="button"
              onClick={onNext}
              disabled={selected === null}
              title={selected === null ? 'Sélectionnez une réponse' : undefined}
              className={cn(
                'group flex h-11 items-center gap-2 rounded-full border border-night-700 px-5 text-sm font-medium transition-colors',
                selected === null
                  ? 'cursor-not-allowed text-ivory-300 opacity-50'
                  : 'text-ivory-50 hover:border-amber-400/60',
              )}
            >
              Suivante
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
