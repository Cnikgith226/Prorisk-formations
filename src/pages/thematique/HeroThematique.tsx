import { useRef, useLayoutEffect } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import { NAV_HEIGHT } from '@/components/Navbar'
import type { Thematique } from '@/pages/formations/data'

gsap.registerPlugin(SplitText)

const PILLS = ['Dès 2 heures', '3 niveaux', 'Attestation incluse']

/* Cadre biseauté : coin inférieur droit coupé à 24px (panneau de chantier) */
const CLIP = 'polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)'

export default function HeroThematique({ theme }: { theme: Thematique }) {
  const rootRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const imgWrapRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Fil d'Ariane + icône
      gsap.fromTo(
        '[data-hero-fade]',
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' },
      )

      // H1 split-word
      const split = new SplitText(titleRef.current, { type: 'words', mask: 'words' })
      gsap.fromTo(
        split.words,
        { yPercent: 110 },
        { yPercent: 0, duration: 0.9, stagger: 0.05, ease: 'power3.out', delay: 0.25 },
      )

      // Image : reveal clip-path de droite à gauche, puis flottement
      gsap.fromTo(
        imgWrapRef.current,
        { clipPath: 'inset(0 0 0 100%)' },
        { clipPath: 'inset(0 0 0 0%)', duration: 0.8, ease: 'power3.inOut', delay: 0.3 },
      )
      gsap.to(imgWrapRef.current, {
        y: 8,
        duration: 2.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.4,
      })

      return () => split.revert()
    }, rootRef)
    return () => ctx.revert()
  }, [theme.slug])

  const [before, after] = theme.title.split(theme.emphasis)

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden py-16 md:py-24"
      style={{ marginTop: -NAV_HEIGHT, paddingTop: NAV_HEIGHT + 64 }}
    >
      {/* Halo accent */}
      <div
        className="pointer-events-none absolute -top-24 right-[-8%] h-[560px] w-[560px] rounded-full opacity-[0.12]"
        style={{ background: `radial-gradient(circle, ${theme.accent} 0%, transparent 65%)` }}
        aria-hidden
      />

      <div className="container-site relative z-10 grid items-center gap-14 lg:grid-cols-2">
        {/* Colonne texte */}
        <div>
          <nav data-hero-fade aria-label="Fil d'Ariane" className="label-mono text-ivory-500">
            <Link to="/" className="transition-colors hover:text-amber-400">
              Accueil
            </Link>
            <span className="mx-2 text-ivory-500/50">/</span>
            <Link to="/formations" className="transition-colors hover:text-amber-400">
              Formations
            </Link>
            <span className="mx-2 text-ivory-500/50">/</span>
            <span style={{ color: theme.accent }}>{theme.title}</span>
          </nav>

          <div
            data-hero-fade
            className="mt-8 flex h-14 w-14 items-center justify-center rounded-2xl border"
            style={{ borderColor: `${theme.accent}66`, backgroundColor: `${theme.accent}14` }}
          >
            <ShieldCheck className="h-7 w-7" style={{ color: theme.accent }} />
          </div>

          <h1
            ref={titleRef}
            className="mt-6 font-display text-[clamp(2.25rem,5vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ivory-50"
          >
            {before}
            <em className="font-semibold italic" style={{ color: theme.accent }}>
              {theme.emphasis}
            </em>
            {after}
          </h1>

          <p data-hero-fade className="mt-5 max-w-xl text-lg leading-[1.65] text-ivory-300">
            {theme.promesse}
          </p>

          {/* Pills métadonnées */}
          <div data-hero-fade className="mt-7 flex flex-wrap gap-2.5">
            {PILLS.map((p) => (
              <span
                key={p}
                className="label-mono rounded-full border border-night-700 bg-night-800/60 px-4 py-2 text-ivory-300"
              >
                {p}
              </span>
            ))}
          </div>

          {/* Public cible */}
          <p data-hero-fade className="mt-7 border-l-2 pl-4 text-[15px] leading-[1.65] text-ivory-300" style={{ borderColor: theme.accent }}>
            <span className="label-mono mr-2 text-ivory-500">Public cible</span>
            {theme.publicCible}
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#formules"
              className="group flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 font-semibold text-night-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-[0_20px_60px_rgba(245,166,35,0.25)]"
            >
              Voir les formules
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <Link
              to="/register"
              className="rounded-xl border border-night-700 px-7 py-3.5 font-medium text-ivory-50 transition-colors duration-300 hover:border-amber-400"
            >
              Extrait gratuit
            </Link>
          </div>
        </div>

        {/* Colonne image */}
        <div className="relative">
          <div
            className="pointer-events-none absolute -inset-6 rounded-full opacity-25 blur-3xl"
            style={{ background: `radial-gradient(circle, ${theme.accent} 0%, transparent 70%)` }}
            aria-hidden
          />
          <div ref={imgWrapRef} className="relative">
            <div className="p-[1.5px]" style={{ backgroundColor: `${theme.accent}88`, clipPath: CLIP }}>
              <div style={{ clipPath: CLIP }}>
                <img
                  src={theme.image}
                  alt={theme.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
            <span
              className="label-mono absolute left-4 top-4 rounded-lg bg-night-950/85 px-3 py-1.5 backdrop-blur-sm"
              style={{ color: theme.accent }}
            >
              {theme.tab}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
