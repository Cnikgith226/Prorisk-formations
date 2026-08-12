import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { UserPlus, MonitorPlay, ClipboardCheck, Award } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    icon: UserPlus,
    title: 'Inscription',
    text: 'Créez votre compte et choisissez votre formule. Paiement sécurisé par Stripe.',
  },
  {
    icon: MonitorPlay,
    title: 'Formation',
    text: "Suivez les modules en ligne, à votre rythme, 24h/24 pendant toute la durée d'accès.",
  },
  {
    icon: ClipboardCheck,
    title: 'Validation',
    text: 'Quiz final de 20 questions — 12/20 minimum pour valider.',
  },
  {
    icon: Award,
    title: 'Attestation',
    text: 'Téléchargez immédiatement votre attestation de fin de formation.',
  },
]

export default function HowItWorksSection() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // Desktop : section épinglée, ligne tracée au scroll, activation séquentielle
      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top+=72', // épingle sous la navbar fixed (72px) — évite le titre rogné
            end: '+=150%',
            pin: true,
            scrub: 0.6,
          },
        })
        tl.fromTo(
          '[data-progress-line]',
          { scaleX: 0 },
          { scaleX: 1, duration: 3, ease: 'none' },
          0,
        )
        gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step, i) => {
          const at = i * 0.75
          tl.fromTo(
            step.querySelector('[data-step-number]'),
            { color: 'rgba(30,46,71,0.9)', WebkitTextStrokeColor: '#1E2E47' },
            { color: '#F5A623', duration: 0.35, ease: 'power2.out' },
            at,
          )
          tl.fromTo(
            step.querySelector('[data-step-icon]'),
            { scale: 0.8, opacity: 0.35 },
            { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2)' },
            at,
          )
          tl.fromTo(
            step.querySelector('[data-step-body]'),
            { y: 24, opacity: 0.25 },
            { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' },
            at,
          )
        })
      })

      // Mobile / tablette : révélations standard
      mm.add('(max-width: 1023px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step, i) => {
          gsap.fromTo(
            step,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              delay: (i % 2) * 0.1,
              ease: 'power3.out',
              scrollTrigger: { trigger: step, start: 'top 80%' },
            },
          )
        })
        gsap.set('[data-step-number]', { color: '#F5A623' })
      })

      // Header
      gsap.fromTo(
        '[data-howitworks-header]',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 75%' },
        },
      )
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="flex min-h-[100dvh] flex-col justify-center border-b border-night-700 bg-night-950 py-24 lg:py-0"
    >
      <div className="container-site">
        <div data-howitworks-header className="max-w-2xl">
          <p className="label-mono text-amber-400">[ Le parcours ]</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-[-0.02em] text-ivory-50">
            Comment ça <em className="font-semibold italic text-amber-400">marche</em>
          </h2>
          <p className="mt-4 leading-[1.65] text-ivory-300">
            De l'inscription à l'attestation, un parcours simple en 4 étapes,
            pensé pour les contraintes du terrain.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mt-16 lg:mt-24">
          {/* Ligne pointillée + progression */}
          <div className="absolute left-0 right-0 top-8 hidden lg:block" aria-hidden>
            <div className="h-px w-full border-t border-dashed border-night-700" />
            <div
              data-progress-line
              className="absolute inset-x-0 top-0 h-px origin-left border-t border-dashed border-amber-400"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, i) => (
              <div key={step.title} data-step className="relative">
                <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                  <span
                    data-step-number
                    className="font-display text-[64px] font-extrabold leading-none text-night-700 lg:text-[96px]"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    data-step-icon
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-night-700 bg-night-800"
                  >
                    <step.icon className="h-5 w-5 text-amber-400" />
                  </span>
                </div>
                <div data-step-body className="mt-5">
                  <h3 className="font-display text-xl font-bold text-ivory-50">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-ivory-300">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
