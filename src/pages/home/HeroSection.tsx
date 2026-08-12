import { useEffect, useRef, useLayoutEffect } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ArrowRight, ShieldCheck, Clock, FileBadge } from 'lucide-react'

gsap.registerPlugin(SplitText)

const STATS = ['4 thématiques', '12 formations', '3 niveaux']

/** Canvas 2D : grille de points dont certains « respirent » en ambre. */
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
      const gap = 64
      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          dots.push({
            x,
            y,
            active: Math.random() < 0.08,
            phase: Math.random() * Math.PI * 2,
            speed: 0.4 + Math.random() * 0.8,
          })
        }
      }
    }

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height)
      for (const d of dots) {
        if (d.active) {
          const pulse = (Math.sin(t * 0.001 * d.speed + d.phase) + 1) / 2
          const r = 1.4 + pulse * 2.2
          ctx.beginPath()
          ctx.arc(d.x, d.y, r * 3.2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(245,166,35,${0.05 + pulse * 0.1})`
          ctx.fill()
          ctx.beginPath()
          ctx.arc(d.x, d.y, r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(245,166,35,${0.35 + pulse * 0.55})`
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.arc(d.x, d.y, 1, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(184,192,206,0.16)'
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

export default function HeroSection({ topOffset }: { topOffset: number }) {
  const rootRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const statRef = useRef<HTMLSpanElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useDotsCanvas(canvasRef)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // H1 : split par caractères, y 110% → 0
      // Split par mots + caractères : les mots restent indivisibles (aucune césure
      // au milieu d'un mot), seuls les caractères sont animés à l'intérieur.
      const split = new SplitText(titleRef.current, { type: 'words,chars', mask: 'words' })
      split.words.forEach((w) => {
        ;(w as HTMLElement).style.whiteSpace = 'nowrap'
      })
      gsap.set(split.chars, { yPercent: 110 })
      const tl = gsap.timeline({ delay: 0.3 })
      tl.to(split.chars, {
        yPercent: 0,
        duration: 1,
        stagger: 0.02,
        ease: 'power3.out',
      })
        .fromTo(
          '[data-hero-fade]',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' },
          '-=0.5',
        )
        .fromTo(
          canvasRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 2, ease: 'power2.out' },
          0,
        )
        .fromTo(
          cardRef.current,
          { x: 60, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: 'power3.out' },
          '-=0.7',
        )

      // Carte glass : flottement en boucle
      gsap.to(cardRef.current, {
        y: 8,
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.4,
      })

      // Mini-stat rotative
      let statIndex = 0
      const statTimer = window.setInterval(() => {
        if (!statRef.current) return
        gsap.to(statRef.current, {
          y: -8,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => {
            statIndex = (statIndex + 1) % STATS.length
            if (statRef.current) {
              statRef.current.textContent = STATS[statIndex]
              gsap.fromTo(
                statRef.current,
                { y: 8, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' },
              )
            }
          },
        })
      }, 2600)

      // Parallax curseur sur la carte glass (max 12px)
      const quickX = gsap.quickTo(cardRef.current, 'x', { duration: 0.6, ease: 'power3.out' })
      const quickRot = gsap.quickTo(cardRef.current, 'rotation', { duration: 0.6, ease: 'power3.out' })
      const onMouse = (e: MouseEvent) => {
        const rect = rootRef.current?.getBoundingClientRect()
        if (!rect) return
        const nx = (e.clientX - rect.left) / rect.width - 0.5
        quickX(nx * 12)
        quickRot(nx * 1.5)
      }
      rootRef.current?.addEventListener('mousemove', onMouse)

      return () => {
        window.clearInterval(statTimer)
        rootRef.current?.removeEventListener('mousemove', onMouse)
        split.revert()
      }
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100dvh] flex-col overflow-hidden"
      style={{ marginTop: -topOffset, paddingTop: topOffset }}
    >
      {/* Fond */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.png"
          alt="Chantier BTP au crépuscule, silhouettes d'ouvriers et grues en contre-jour"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-night-950/95 via-night-950/70 to-night-950/40" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-night-950 to-transparent" />
      </div>

      {/* Canvas grille de points */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 opacity-0"
        aria-hidden
      />

      {/* Contenu */}
      <div className="container-site relative z-10 flex flex-1 items-center">
        <div className="grid w-full items-center gap-16 py-24 lg:grid-cols-[1fr_360px]">
          <div className="max-w-[720px]">
            <p data-hero-fade className="label-mono text-amber-400">
              [ Formations certifiantes — Prévention des risques BTP ]
            </p>
            <h1
              ref={titleRef}
              className="mt-6 font-display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ivory-50"
            >
              Formez vos équipes aux{' '}
              <em className="font-semibold italic text-amber-400">risques</em> du BTP
            </h1>
            <p data-hero-fade className="mt-6 max-w-xl text-lg leading-[1.65] text-ivory-300">
              Des formations en ligne certifiantes sur le plomb, l'amiante, la silice
              cristalline et le curage-démolition. Attestation incluse, accès immédiat
              24h/24.
            </p>
            <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/formations"
                className="group flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 font-semibold text-night-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-[0_20px_60px_rgba(245,166,35,0.25)]"
              >
                Découvrir nos formations
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/register"
                className="rounded-xl border border-night-700 px-7 py-3.5 font-medium text-ivory-50 transition-colors duration-300 hover:border-amber-400"
              >
                Extrait gratuit
              </Link>
            </div>

            {/* Badges confiance */}
            <div
              data-hero-fade
              className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-night-700/80 pt-6"
            >
              {[
                { icon: ShieldCheck, text: 'Stripe — Paiement sécurisé' },
                { icon: Clock, text: '24h/24 — Accès immédiat' },
                { icon: FileBadge, text: 'PDF — Attestation incluse' },
              ].map(({ icon: Icon, text }) => (
                <span key={text} className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-amber-400" />
                  <span className="label-mono text-ivory-300">{text}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Carte glass flottante */}
          <div className="hidden lg:block">
            <div
              ref={cardRef}
              className="rounded-2xl border border-night-700 bg-night-800/40 p-8 opacity-0 backdrop-blur-[20px]"
            >
              <p className="label-mono text-ivory-500">ProRisk en bref</p>
              <p className="mt-4 font-display text-2xl font-bold text-ivory-50">
                <span ref={statRef} className="inline-block">4 thématiques</span>
              </p>
              <p className="mt-1 text-[15px] text-ivory-300">
                de prévention des risques, 100% en ligne
              </p>
              {/* Sparkline décorative */}
              <svg viewBox="0 0 260 64" className="mt-6 w-full" aria-hidden>
                <polyline
                  points="0,52 26,46 52,50 78,36 104,40 130,28 156,32 182,20 208,24 234,12 260,16"
                  fill="none"
                  stroke="#F5A623"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <polyline
                  points="0,52 26,46 52,50 78,36 104,40 130,28 156,32 182,20 208,24 234,12 260,16 260,64 0,64"
                  fill="url(#spark-fill)"
                  stroke="none"
                />
                <defs>
                  <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#F5A623" stopOpacity="0.25" />
                    <stop offset="1" stopColor="#F5A623" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="mt-6 flex items-center justify-between border-t border-night-700 pt-4">
                <span className="label-mono text-ivory-500">Attestation</span>
                <span className="label-mono text-teal-400">Incluse</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Indicateur scroll */}
      <div className="relative z-10 flex justify-center pb-8">
        <div className="flex flex-col items-center gap-3">
          <span className="label-mono text-ivory-500">Scroll</span>
          <span className="block h-10 w-px overflow-hidden">
            <span className="block h-full w-full animate-scroll-pulse bg-amber-400" />
          </span>
        </div>
      </div>
    </section>
  )
}
