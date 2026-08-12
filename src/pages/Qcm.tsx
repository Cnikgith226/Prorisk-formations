import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, BadgeCheck, Lock, ShieldAlert } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  getCertificate,
  getFormation,
  getProgress,
  isQcmUnlocked,
  saveQcmResult,
} from '@/lib/learning'
import type { QcmQuestion } from '@/lib/learning'
import QcmIntro from '@/pages/qcm/QcmIntro'
import QuestionCard from '@/pages/qcm/QuestionCard'
import ResultScreen from '@/pages/qcm/ResultScreen'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

type Phase = 'intro' | 'playing' | 'result'

/** Mélange Fisher-Yates. */
function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Mélange les questions et les options (en préservant la bonne réponse). */
function shuffleQcm(questions: QcmQuestion[]): QcmQuestion[] {
  return shuffle(questions).map((q) => {
    const order = shuffle([0, 1, 2, 3])
    return {
      ...q,
      options: order.map((i) => q.options[i]) as QcmQuestion['options'],
      reponse: order.indexOf(q.reponse),
    }
  })
}

function formatDateFr(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  } catch {
    return iso
  }
}

function StatePage({
  icon,
  title,
  text,
  cta,
}: {
  icon: ReactNode
  title: string
  text: string
  cta: ReactNode
}) {
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="flex max-w-md flex-col items-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/40 bg-night-800">
          {icon}
        </span>
        <h1 className="mt-6 font-display text-[28px] font-bold tracking-[-0.02em] text-ivory-50">
          {title}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ivory-300">{text}</p>
        <div className="mt-8 flex flex-col items-center gap-3">{cta}</div>
      </motion.div>
    </div>
  )
}

export default function Qcm() {
  const { formationId } = useParams<{ formationId: string }>()
  const formation = getFormation(formationId)
  const unlocked = formation ? isQcmUnlocked(formation.id) : false
  const certificate = formation ? getCertificate(formation.id) : null

  const [phase, setPhase] = useState<Phase>('intro')
  const [questions, setQuestions] = useState<QcmQuestion[]>([])
  const [answers, setAnswers] = useState<(number | null)[]>([])
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [result, setResult] = useState<{ score: number; passed: boolean; bestScore: number } | null>(null)
  const [quitConfirm, setQuitConfirm] = useState(false)
  const [validateConfirm, setValidateConfirm] = useState(false)

  const progress = formation ? getProgress(formation.id) : null
  const answeredCount = useMemo(() => answers.filter((a) => a !== null).length, [answers])

  if (!formation) {
    return (
      <StatePage
        icon={<ShieldAlert className="h-8 w-8 text-amber-400" />}
        title="Formation introuvable"
        text="Cette formation n’existe pas ou n’est pas accessible."
        cta={
          <Link
            to="/dashboard"
            className="flex h-12 items-center rounded-full bg-amber-400 px-7 font-display text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300"
          >
            Retour à mon espace
          </Link>
        }
      />
    )
  }

  if (!unlocked) {
    return (
      <StatePage
        icon={<Lock className="h-8 w-8 text-amber-400" />}
        title="QCM verrouillé"
        text="Terminez toutes les leçons de la formation pour débloquer l’évaluation finale."
        cta={
          <>
            <div className="w-64">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-500">
                <span>Progression</span>
                <span className="text-amber-400">{progress?.percent ?? 0} %</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-night-700">
                <div
                  className="h-full rounded-full bg-amber-400"
                  style={{ width: `${progress?.percent ?? 0}%` }}
                />
              </div>
            </div>
            <Link
              to={`/parcours/${formation.id}`}
              className="flex h-12 items-center rounded-full bg-amber-400 px-7 font-display text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300"
            >
              Reprendre la formation
            </Link>
          </>
        }
      />
    )
  }

  const startQcm = () => {
    const shuffled = shuffleQcm(formation.qcm)
    setQuestions(shuffled)
    setAnswers(new Array(shuffled.length).fill(null))
    setCurrent(0)
    setDirection(1)
    setResult(null)
    setPhase('playing')
    window.scrollTo({ top: 0 })
  }

  const selectOption = (optionIndex: number) => {
    setAnswers((prev) => {
      const next = [...prev]
      next[current] = optionIndex
      return next
    })
  }

  const goTo = (index: number) => {
    if (index < 0 || index >= questions.length) return
    setDirection(index > current ? 1 : -1)
    setCurrent(index)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const validate = () => {
    const missing = questions.length - answeredCount
    if (missing > 0) {
      setValidateConfirm(true)
      return
    }
    finishQcm()
  }

  const finishQcm = () => {
    const score = questions.reduce(
      (sum, q, i) => sum + (answers[i] === q.reponse ? 1 : 0),
      0,
    )
    const saved = saveQcmResult(formation.id, score)
    setResult({ score, passed: saved.passed, bestScore: saved.bestScore })
    setValidateConfirm(false)
    setPhase('result')
    window.scrollTo({ top: 0 })
  }

  /* ---------------- Intro ---------------- */
  if (phase === 'intro') {
    return (
      <div className="bg-night-950">
        {certificate && (
          <div className="border-b border-teal-400/30 bg-teal-400/[0.07]">
            <p className="mx-auto flex max-w-[720px] items-center justify-center gap-2 px-6 py-3 text-center font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-teal-400">
              <BadgeCheck className="h-4 w-4 shrink-0" />
              Attestation déjà obtenue le {formatDateFr(certificate.dateObtention)} — ce QCM est en
              mode révision.
            </p>
          </div>
        )}
        <QcmIntro formation={formation} bestScore={progress?.bestScore ?? null} onStart={startQcm} />
      </div>
    )
  }

  /* ---------------- Résultat ---------------- */
  if (phase === 'result' && result) {
    return (
      <div className="bg-night-950">
        <ResultScreen
          formation={formation}
          questions={questions}
          answers={answers}
          score={result.score}
          passed={result.passed}
          bestScore={result.bestScore}
          onReplay={startQcm}
        />
      </div>
    )
  }

  /* ---------------- Jeu ---------------- */
  const question = questions[current]
  const missingCount = questions.length - answeredCount

  return (
    <div className="min-h-[70dvh] bg-night-950">
      {/* Header QCM sticky */}
      <div className="sticky top-[72px] z-40 border-b border-night-700 bg-night-950/90 backdrop-blur-[16px]">
        <div className="mx-auto flex h-16 max-w-[720px] items-center gap-4 px-4 md:px-6">
          <button
            type="button"
            onClick={() => setQuitConfirm(true)}
            className="flex h-10 shrink-0 items-center gap-2 rounded-full border border-night-700 px-3 text-ivory-300 transition-colors hover:border-amber-400/60 hover:text-ivory-50 md:px-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden text-sm font-medium md:inline">Quitter</span>
          </button>
          <div
            className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-night-700"
            role="progressbar"
            aria-valuenow={answeredCount}
            aria-valuemin={0}
            aria-valuemax={questions.length}
            aria-label="Questions répondues"
          >
            <motion.div
              className="h-full rounded-full bg-amber-400"
              initial={false}
              animate={{ width: `${(answeredCount / questions.length) * 100}%` }}
              transition={{ duration: 0.4, ease: EASE }}
            />
          </div>
          <span className="shrink-0 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-amber-400">
            Question {current + 1} / {questions.length}
          </span>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[720px] px-4 py-8 md:px-6 md:py-12">
        <AnimatePresence mode="wait" initial={false}>
          <QuestionCard
            key={current}
            question={question}
            index={current}
            total={questions.length}
            selected={answers[current]}
            direction={direction}
            answeredCount={answeredCount}
            onSelect={selectOption}
            onPrev={() => goTo(current - 1)}
            onNext={() => goTo(current + 1)}
            onValidate={validate}
          />
        </AnimatePresence>

        {/* Grille de navigation directe (desktop) */}
        <div className="mt-8 hidden flex-wrap justify-center gap-2 md:flex">
          {questions.map((q, i) => (
            <motion.button
              key={q.id}
              type="button"
              onClick={() => goTo(i)}
              whileTap={{ scale: 0.85 }}
              aria-label={`Aller à la question ${i + 1}`}
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-lg font-mono text-[12px] font-bold transition-colors',
                answers[i] !== null
                  ? 'bg-amber-400 text-night-950'
                  : 'bg-night-800 text-ivory-500 hover:text-ivory-300',
                i === current && 'ring-2 ring-amber-400 ring-offset-2 ring-offset-night-950',
              )}
            >
              {i + 1}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modale quitter */}
      <AnimatePresence>
        {quitConfirm && (
          <Modal key="quit" onClose={() => setQuitConfirm(false)}>
            <h2 className="font-display text-xl font-semibold text-ivory-50">
              Quitter le QCM ?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ivory-300">
              Votre progression dans le QCM sera perdue.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setQuitConfirm(false)}
                className="flex h-12 flex-1 items-center justify-center rounded-full bg-amber-400 font-display text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300"
              >
                Continuer le QCM
              </button>
              <Link
                to={`/parcours/${formation.id}`}
                className="flex h-12 flex-1 items-center justify-center rounded-full border border-night-700 text-sm font-medium text-ivory-300 transition-colors hover:border-amber-400/60 hover:text-ivory-50"
              >
                Quitter
              </Link>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* Modale validation incomplète */}
      <AnimatePresence>
        {validateConfirm && (
          <Modal key="validate" onClose={() => setValidateConfirm(false)}>
            <h2 className="font-display text-xl font-semibold text-ivory-50">
              Questions sans réponse
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ivory-300">
              Il reste {missingCount} question{missingCount > 1 ? 's' : ''} sans réponse. Valider
              quand même ?
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={finishQcm}
                className="flex h-12 flex-1 items-center justify-center rounded-full bg-amber-400 font-display text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300"
              >
                Valider quand même
              </button>
              <button
                type="button"
                onClick={() => setValidateConfirm(false)}
                className="flex h-12 flex-1 items-center justify-center rounded-full border border-night-700 text-sm font-medium text-ivory-300 transition-colors hover:border-amber-400/60 hover:text-ivory-50"
              >
                Continuer le QCM
              </button>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  )
}

function Modal({
  children,
  onClose,
}: {
  children: ReactNode
  onClose: () => void
}) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] bg-night-950/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.3, ease: EASE }}
        role="dialog"
        aria-modal="true"
        className="fixed left-1/2 top-1/2 z-[80] w-[calc(100vw-32px)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-night-700 bg-night-800 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.5)]"
      >
        {children}
      </motion.div>
    </>
  )
}
