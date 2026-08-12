import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar, { NAV_HEIGHT } from '@/components/Navbar'
import Footer from '@/components/Footer'
import Cursor from '@/components/Cursor'

gsap.registerPlugin(ScrollTrigger)

/**
 * Layout partagé — pattern nested-route (rend <Outlet/>).
 * La Navbar est `fixed` (overlay transparent → blur au scroll) : ce Layout
 * possède l'offset haut (padding = hauteur nav) pour que chaque page
 * démarre sous la nav. Les heros plein écran compensent via une marge
 * négative à l'intérieur de la page.
 */
export default function Layout() {
  const { pathname } = useLocation()
  const lenisRef = useRef<Lenis | null>(null)

  // Scroll fluide global (Lenis) — synchronisé avec GSAP ScrollTrigger :
  // Lenis est piloté par le ticker GSAP et notifie ScrollTrigger à chaque scroll.
  // Sans cette synchro, les sections épinglées (pin) se désynchronisent et la
  // page paraît « figée ».
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1 })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    // Recalcule les triggers quand tout est chargé (fonts, images)
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => {
      window.removeEventListener('load', onLoad)
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Retour en haut à chaque changement de route (via Lenis, scroll natif
  // immédiat) puis recalcul des ScrollTriggers de la nouvelle page
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => window.clearTimeout(t)
  }, [pathname])

  return (
    <div className="min-h-[100dvh] bg-night-950 text-ivory-50">
      <Cursor />
      <Navbar />
      <main style={{ paddingTop: NAV_HEIGHT }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
