import { useRef, useLayoutEffect } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function CtaSection() {
  const rootRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Parallaxe lente du fond (scale 1.1 → 1.0)
      gsap.fromTo(
        '[data-cta-bg]',
        { scale: 1.1 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      // H2 split par mots
      const split = new SplitText(titleRef.current, { type: 'words', mask: 'words' })
      gsap.fromTo(
        split.words,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 75%' },
        },
      )

      gsap.fromTo(
        '[data-cta-fade]',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 70%' },
        },
      )

      return () => split.revert()
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={rootRef} className="relative overflow-hidden">
      {/* Hachures haut */}
      <div className="hatch-bg relative z-10 h-10 border-b border-night-700 bg-night-950" aria-hidden />

      <div className="relative flex min-h-[70dvh] items-center justify-center py-28">
        {/* Fond */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            data-cta-bg
            src="/cta-banner.png"
            alt=""
            aria-hidden
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-night-950/80" />
        </div>

        <div className="container-site relative z-10 flex flex-col items-center text-center">
          <p data-cta-fade className="label-mono text-amber-400">
            [ Prêt à démarrer ? ]
          </p>
          <h2
            ref={titleRef}
            className="mt-5 max-w-3xl font-display text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight tracking-[-0.02em] text-ivory-50"
          >
            Prêt à former vos{' '}
            <em className="font-semibold italic text-amber-400">équipes</em> ?
          </h2>
          <p data-cta-fade className="mt-5 max-w-xl leading-[1.65] text-ivory-300">
            Accès immédiat après paiement. Certificat de formation délivré dès validation. Support sous 24–48h.
          </p>
          <div data-cta-fade className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/formations"
              className="group flex animate-cta-breathe items-center gap-2 rounded-full bg-amber-400 px-8 py-4 font-semibold text-night-950 transition-colors hover:bg-amber-300"
            >
              Découvrir nos formations
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="rounded-xl border border-night-700 px-8 py-4 font-medium text-ivory-50 transition-colors hover:border-amber-400"
            >
              Demander un devis entreprise
            </Link>
          </div>
        </div>
      </div>

      {/* Hachures bas */}
      <div className="hatch-bg relative z-10 h-10 border-t border-night-700 bg-night-950" aria-hidden />
    </section>
  )
}
