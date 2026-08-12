import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Lenis from 'lenis'
import Navbar, { NAV_HEIGHT } from '@/components/Navbar'
import Footer from '@/components/Footer'
import Cursor from '@/components/Cursor'

/**
 * Layout partagé — pattern nested-route (rend <Outlet/>).
 * La Navbar est `fixed` (overlay transparent → blur au scroll) : ce Layout
 * possède l'offset haut (padding = hauteur nav) pour que chaque page
 * démarre sous la nav. Les heros plein écran compensent via une marge
 * négative à l'intérieur de la page.
 */
export default function Layout() {
  const { pathname } = useLocation()

  // Scroll fluide global (Lenis, lerp 0.1)
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.1 })
    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  // Retour en haut à chaque changement de route
  useEffect(() => {
    window.scrollTo(0, 0)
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
