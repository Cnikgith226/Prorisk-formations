import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import HeroFormations from '@/pages/formations/HeroFormations'
import ThemeTabs from '@/pages/formations/ThemeTabs'
import ThemeHeader from '@/pages/formations/ThemeHeader'
import PricingGrid from '@/pages/formations/PricingGrid'
import Comparator from '@/pages/formations/Comparator'
import WhyUs from '@/pages/formations/WhyUs'
import FaqSection from '@/pages/formations/FaqSection'
import CtaCompact from '@/pages/formations/CtaCompact'
import { THEMATIQUES, getThematique } from '@/pages/formations/data'

export default function Formations() {
  const [activeSlug, setActiveSlug] = useState(THEMATIQUES[0].slug)
  const theme = getThematique(activeSlug)

  return (
    <>
      <HeroFormations />
      <ThemeTabs active={activeSlug} onChange={setActiveSlug} />

      {/* Zone contenu de la thématique active */}
      <section className="relative border-b border-night-700 bg-night-950">
        <AnimatePresence mode="wait">
          <motion.div
            key={theme.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
            exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
          >
            {/* Liseré 2px couleur thématique */}
            <div className="h-0.5 w-full" style={{ backgroundColor: theme.accent }} aria-hidden />
            <div className="container-site py-14 md:py-20">
              <ThemeHeader theme={theme} />
              <PricingGrid theme={theme} />
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <Comparator />
      <WhyUs />
      <FaqSection />
      <CtaCompact />
    </>
  )
}
