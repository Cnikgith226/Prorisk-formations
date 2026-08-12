import { Link } from 'react-router'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import type { Formation, FormationProgress } from '@/lib/learning'

/**
 * Header sticky du lecteur de formation (mode focus).
 * Positionné sous la navbar marketing (72 px).
 */
export default function ParcoursHeader({
  formation,
  progress,
}: {
  formation: Formation
  progress: FormationProgress
}) {
  const complete = progress.percent >= 100

  return (
    <div className="sticky top-[72px] z-40 border-b border-night-700 bg-night-950/90 backdrop-blur-[16px]">
      <div className="flex h-16 items-center gap-3 px-4 md:h-[72px] md:gap-5 md:px-8">
        <Link
          to="/dashboard"
          aria-label="Retour à mon espace"
          className="flex h-10 shrink-0 items-center gap-2 rounded-full border border-night-700 px-3 text-ivory-300 transition-colors hover:border-amber-400/60 hover:text-ivory-50 md:px-4"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden text-sm font-medium md:inline">Mon espace</span>
        </Link>

        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: formation.accent }}
            aria-hidden
          />
          <h1 className="font-display text-[15px] font-semibold leading-snug text-ivory-50 md:text-[17px]">
            {formation.titre}
          </h1>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <AnimatePresence>
            {complete && (
              <motion.span
                key="done"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                className="hidden rounded-full bg-teal-400/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-teal-400 md:inline-block"
              >
                Formation terminée
              </motion.span>
            )}
          </AnimatePresence>
          <motion.span
            key={progress.percent}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="font-mono text-sm font-bold text-amber-400"
          >
            {progress.percent}&nbsp;%
          </motion.span>
          <div
            className="hidden h-1.5 w-40 overflow-hidden rounded-full bg-night-700 md:block"
            role="progressbar"
            aria-valuenow={progress.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progression de la formation"
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                backgroundColor: complete ? '#2DD4A8' : '#F5A623',
                boxShadow: complete
                  ? '0 0 12px rgba(45,212,168,0.35)'
                  : '0 0 12px rgba(245,166,35,0.35)',
              }}
              initial={false}
              animate={{ width: `${progress.percent}%` }}
              transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
