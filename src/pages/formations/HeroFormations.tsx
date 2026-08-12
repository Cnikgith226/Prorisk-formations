import { useEffect, useRef, useLayoutEffect } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { BadgeCheck, Clock, FileBadge, ShieldCheck } from 'lucide-react'
import { NAV_HEIGHT } from '@/components/Navbar'

gsap.registerPlugin(SplitText)

const BADGES = [
  { icon: ShieldCheck, text: 'Paiement sécurisé Stripe' },
  { icon: Clock, text: 'Accès immédiat 24h/24' },
  { icon: FileBadge, text: 'Attestation incluse' },
  { icon: BadgeCheck, text: 'Satisfait ou remboursé 14 j' },
]

/** Canvas 2D : grille de points « respirants », intensité réduite vs home. */
function useDotsCanvas(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let width = 0
    let height = 0
    let dots: { x: number; y: number; active: boolean; phase: number; speed: number }[] = []

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect()
      width = rect?.width ?? window.innerWidth
      height = rect?.height ?? window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      const gap = 72
      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          dots.push({
            x,
            y,
            active: Math.random() < 0.05,
            phase: Math.random() * Math.PI * 2,
            speed: 0.3 + Math.random() * 0.7,
          })
        }
      }
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height)
      for (const d of dots) {
        if (d.active) {
          const pulse = (Math.sin(t * 0.001 * d.speed + d.phase) + 1) / 2
          const r = 1.2 + pulse * 1.8
          ctx.beginPath()
          ctx.arc(d.x, d.y, r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(245,166,35,${0.25 + pulse * 0.4})`
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.arc(d.x, d.y, 1, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(184,192,206,0.12)'
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [canvasRef])
}

export default function HeroFormations() {
  const rootRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useDotsCanvas(canvasRef)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const split = new SplitText(titleRef.current, { type: 'words', mask: 'words' })
      gsap.set(split.words, { yPercent: 110 })
      const tl = gsap.timeline({ delay: 0.2 })
      tl.to(split.words, {
        yPercent: 0,
        duration: 0.9,
        stagger: 0.05,
        ease: 'power3.out',
      })
        .fromTo(
          '[data-hero-fade]',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out' },
          '-=0.4',
        )
        .fromTo(canvasRef.current, { opacity: 0 }, { opacity: 1, duration: 2 }, 0)
      return () => split.revert()
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[55dvh] flex-col justify-center overflow-hidden py-24"
      style={{ marginTop: -NAV_HEIGHT, paddingTop: NAV_HEIGHT + 48 }}
    >
      {/* Fond : canvas points + halo ambre haut droit */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 opacity-0" aria-hidden />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[600px] w-[600px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(245,166,35,0.12) 0%, transparent 65%)' }}
        aria-hidden
      />

      <div className="container-site relative z-10 flex flex-col items-center text-center">
        {/* Fil d'Ariane */}
        <nav data-hero-fade aria-label="Fil d'Ariane" className="label-mono text-ivory-500">
          <Link to="/" className="transition-colors hover:text-amber-400">
            Accueil
          </Link>
          <span className="mx-2 text-ivory-500/50">/</span>
          <span className="text-amber-400">Nos formations</span>
        </nav>

        <h1
          ref={titleRef}
          className="mt-6 font-display text-[clamp(2.5rem,5.5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ivory-50"
        >
          Nos formations et{' '}
          <em className="font-semibold italic text-amber-400">tarifs</em>
        </h1>

        <p data-hero-fade className="mt-6 max-w-2xl text-lg leading-[1.65] text-ivory-300">
          4 thématiques × 3 niveaux. Choisissez la thématique, comparez les formules,
          commencez aujourd'hui.
        </p>

        {/* Badges confiance */}
        <div
          data-hero-fade
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-night-700/80 pt-6"
        >
          {BADGES.map(({ icon: Icon, text }) => (
            <span key={text} className="flex items-center gap-2">
              <Icon className="h-3.5 w-3.5 text-amber-400" />
              <span className="label-mono text-ivory-300">{text}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
