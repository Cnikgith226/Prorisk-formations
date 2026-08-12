import { useParams } from 'react-router'
import { motion, useScroll, useSpring } from 'framer-motion'
import HeroThematique from '@/pages/thematique/HeroThematique'
import ObjectifsSection from '@/pages/thematique/ObjectifsSection'
import ActualitesSection from '@/pages/thematique/ActualitesSection'
import AutresThematiques from '@/pages/thematique/AutresThematiques'
import PricingGrid from '@/pages/formations/PricingGrid'
import { getThematique } from '@/pages/formations/data'

/** Barre de progression de lecture (3px, ambre) — haut de page. */
function ReadingProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 })
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-amber-400"
      style={{ scaleX }}
      aria-hidden
    />
  )
}

export default function Thematique() {
  const { slug } = useParams()
  const theme = getThematique(slug)

  return (
    <>
      <ReadingProgress />
      <HeroThematique key={theme.slug} theme={theme} />
      <ObjectifsSection theme={theme} />
      <ActualitesSection theme={theme} />

      {/* Choisissez votre formule */}
      <section id="formules" className="scroll-mt-24 bg-night-950 py-20 md:py-28">
        <div className="container-site">
          <div className="max-w-2xl">
            <p className="label-mono" style={{ color: theme.accent }}>
              [ 03 — Formules ]
            </p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-[-0.02em] text-ivory-50">
              Choisissez votre{' '}
              <em className="font-semibold italic text-amber-400">formule</em>
            </h2>
            <p className="mt-3 leading-[1.65] text-ivory-300">
              Quiz de 20 questions (seuil 12/20) et attestation PDF inclus dans les trois
              niveaux. Accès immédiat après paiement.
            </p>
          </div>
          <PricingGrid theme={theme} />
        </div>
      </section>

      <AutresThematiques current={theme.slug} />
    </>
  )
}
