import { useState } from 'react'
import { NAV_HEIGHT } from '@/components/Navbar'
import TopBanner from '@/pages/home/TopBanner'
import HeroSection from '@/pages/home/HeroSection'
import MarqueeSection from '@/pages/home/MarqueeSection'
import FormationsSection from '@/pages/home/FormationsSection'
import HowItWorksSection from '@/pages/home/HowItWorksSection'
import StatsSection from '@/pages/home/StatsSection'
import TestimonialsSection from '@/pages/home/TestimonialsSection'
import CtaSection from '@/pages/home/CtaSection'

const BANNER_HEIGHT = 44

export default function Home() {
  const [bannerOpen, setBannerOpen] = useState(
    () => sessionStorage.getItem('prorisk-topbanner-dismissed') !== '1',
  )

  // Le hero plein écran passe sous la nav fixe (et le bandeau) via marge négative.
  const topOffset = NAV_HEIGHT + (bannerOpen ? BANNER_HEIGHT : 0)

  return (
    <>
      <TopBanner onToggle={setBannerOpen} />
      <HeroSection topOffset={topOffset} />
      <MarqueeSection />
      <FormationsSection />
      <HowItWorksSection />
      <StatsSection />
      <TestimonialsSection />
      <CtaSection />
    </>
  )
}
