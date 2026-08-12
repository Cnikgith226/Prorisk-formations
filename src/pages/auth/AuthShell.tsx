import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { motion, useAnimationControls } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

/**
 * Gabarit commun des pages d'authentification (`/login`, `/register`).
 * Fond night-950 + grille de points statique + halo ambre bas-gauche,
 * carte centrale glass. La Navbar/Footer globales restent gérées par Layout.
 */

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

export const fieldContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
}

export const fieldItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}

interface AuthShellProps {
  title: ReactNode
  subtitle: string
  children: ReactNode
  footer: ReactNode
  /** Incrémenter pour déclencher le shake d'erreur (±8px, 0.4s). */
  shakeSignal?: number
}

export default function AuthShell({ title, subtitle, children, footer, shakeSignal = 0 }: AuthShellProps) {
  const controls = useAnimationControls()

  useEffect(() => {
    if (shakeSignal > 0) {
      controls.start({ x: [0, -8, 8, -6, 6, 0], transition: { duration: 0.4, ease: 'easeInOut' } })
    }
  }, [shakeSignal, controls])

  return (
    <section className="relative flex min-h-[calc(100dvh-72px)] items-center justify-center overflow-hidden py-16">
      {/* Grille de points statique */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(184,192,206,0.10) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Halo ambre bas-gauche */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-40 h-[480px] w-[480px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.16) 0%, transparent 65%)' }}
      />
      {/* Filet hachuré discret en haut */}
      <div aria-hidden className="hatch-bg pointer-events-none absolute inset-x-0 top-0 h-12 opacity-40" />

      <div className="relative z-10 flex w-full flex-col items-center px-6">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-500 transition-colors hover:text-amber-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Retour à l'accueil
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="w-full max-w-[440px]"
        >
          <motion.div
            animate={controls}
            className="rounded-[20px] border border-night-700 bg-night-800/50 p-8 backdrop-blur-[20px] md:p-10"
          >
            <img src="/logo.svg" alt="ProRisk Formations" className="h-11 w-11" />
            <h1 className="mt-6 font-display text-[28px] font-bold leading-tight tracking-[-0.02em] text-ivory-50">
              {title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ivory-300">{subtitle}</p>

            <div className="mt-8">{children}</div>
          </motion.div>

          <div className="mt-6 text-center text-sm text-ivory-300">{footer}</div>
        </motion.div>
      </div>
    </section>
  )
}
