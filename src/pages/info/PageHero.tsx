import { useRef, useLayoutEffect } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ChevronRight } from 'lucide-react'
import { NAV_HEIGHT } from '@/components/Navbar'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

gsap.registerPlugin(SplitText)

interface PageHeroProps {
  crumb: string
  title: ReactNode
  subtitle: string
  /** Classes de hauteur min, ex. "min-h-[50dvh]" */
  minH?: string
}

/**
 * Hero sombre plein écran (partiel) pour les pages éditoriales.
 * La nav est fixed : le hero passe dessous via marge négative (pattern Home).
 * GSAP isolé dans ce composant (split-word H1 + fades).
 */
export default function PageHero({ crumb, title, subtitle, minH = 'min-h-[45dvh]' }: PageHeroProps) {
  const rootRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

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
      }).fromTo(
        '[data-hero-fade]',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' },
        '-=0.4',
      )
      return () => split.revert()
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className={cn(
        'relative flex flex-col justify-center overflow-hidden border-b border-night-700 bg-night-950',
        minH,
      )}
      style={{ marginTop: -NAV_HEIGHT, paddingTop: NAV_HEIGHT }}
    >
      {/* Décor : halo ambre + hachures */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-40 left-1/2 h-96 w-[720px] max-w-full -translate-x-1/2 rounded-full bg-amber-400/10 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-teal-400/5 blur-[100px]" />
        <div className="hatch-bg absolute inset-x-0 bottom-0 h-12 opacity-40" />
      </div>

      <div className="container-site relative py-20">
        <nav data-hero-fade aria-label="Fil d'Ariane" className="flex items-center gap-2">
          <Link
            to="/"
            className="label-mono text-ivory-500 transition-colors hover:text-amber-400"
          >
            Accueil
          </Link>
          <ChevronRight className="h-3 w-3 text-ivory-500" aria-hidden />
          <span className="label-mono text-amber-400">{crumb}</span>
        </nav>

        <h1
          ref={titleRef}
          className="mt-6 max-w-4xl font-display text-[clamp(2.5rem,6vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ivory-50"
        >
          {title}
        </h1>

        <p data-hero-fade className="mt-6 max-w-2xl text-base leading-[1.65] text-ivory-300 md:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  )
}
