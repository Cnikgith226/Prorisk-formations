import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { ListChecks, RotateCcw, Target } from 'lucide-react'
import type { Formation } from '@/lib/learning'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

export default function QcmIntro({
  formation,
  bestScore,
  onStart,
}: {
  formation: Formation
  bestScore: number | null
  onStart: () => void
}) {
  const infos = [
    { icon: ListChecks, text: '20 questions à choix unique' },
    { icon: Target, text: 'Réussite à partir de 12 bonnes réponses' },
    { icon: RotateCcw, text: 'Rejouable à volonté, sans limite' },
  ]

  return (
    <div className="relative flex min-h-[70dvh] items-center justify-center px-6 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[400px]"
        style={{
          background:
            'radial-gradient(ellipse 500px 260px at 50% 0%, rgba(245,166,35,0.07), transparent)',
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative w-full max-w-[640px] rounded-2xl border border-night-700 bg-night-800 p-7 md:p-12"
      >
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400">
          Évaluation finale
        </span>
        <h1 className="mt-3 font-display text-[26px] font-bold leading-tight tracking-[-0.02em] text-ivory-50 md:text-[32px]">
          QCM — {formation.titre}
        </h1>
        {bestScore !== null && (
          <p className="mt-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-500">
            Meilleur score : {bestScore} / 20
          </p>
        )}

        <div className="mt-8 space-y-3">
          {infos.map((info, i) => (
            <motion.div
              key={info.text}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1, ease: EASE }}
              className="flex items-center gap-3.5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-night-900">
                <info.icon className="h-5 w-5 text-amber-400" />
              </span>
              <span className="text-[15px] text-ivory-50">{info.text}</span>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-[15px] leading-relaxed text-ivory-300">
          Prenez votre temps : il n’y a pas de chronomètre. Vous pouvez revenir sur vos réponses
          avant de valider.
        </p>

        <motion.button
          type="button"
          onClick={onStart}
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(245,166,35,0.35)',
              '0 0 0 12px rgba(245,166,35,0)',
              '0 0 0 0 rgba(245,166,35,0)',
            ],
          }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-8 flex w-full items-center justify-center rounded-full bg-amber-400 py-3.5 font-display text-[15px] font-semibold text-night-950 transition-colors hover:bg-amber-300"
        >
          Commencer le QCM
        </motion.button>

        <div className="mt-5 text-center">
          <Link
            to={`/parcours/${formation.id}`}
            className="text-sm font-medium text-ivory-300 underline-offset-4 transition-colors hover:text-amber-400 hover:underline"
          >
            Revenir aux leçons
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
