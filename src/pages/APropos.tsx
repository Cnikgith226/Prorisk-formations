import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Clock, GraduationCap, HardHat, Mail, Scale } from 'lucide-react'
import PageHero from '@/pages/info/PageHero'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

/* ---------- Section Chiffres ---------- */

const STATS = [
  { value: 4, suffix: '', label: 'Thématiques' },
  { value: 12, suffix: '', label: 'Formations' },
  { value: 3, suffix: '', label: 'Niveaux' },
  { value: 24, suffix: ' h', label: 'Délai de réponse support' },
]

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1200
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return (
    <span ref={ref} className="font-display text-[56px] font-extrabold leading-none text-amber-400">
      {display}
      {suffix}
    </span>
  )
}

/* ---------- Section Valeurs ---------- */

const VALUES = [
  {
    icon: Scale,
    title: 'Rigueur réglementaire',
    text: 'Contenus alignés sur la réglementation 2026 et la veille normative.',
  },
  {
    icon: HardHat,
    title: 'Pédagogie de terrain',
    text: 'Études de cas issues de chantiers réels, fiches mémo exploitables.',
  },
  {
    icon: Clock,
    title: 'Accessibilité',
    text: '24h/24, sur tous les écrans, à des tarifs transparents.',
  },
]

/* ---------- Équipe pédagogique ---------- */

const TEAM = [
  {
    name: 'Karim B.',
    role: 'Responsable HSE — Référent plomb & démolition',
    avatar: '/avatar-karim.png',
  },
  {
    name: 'Stéphanie L.',
    role: 'Ingénieure prévention — Référente amiante',
    avatar: '/avatar-stephanie.png',
  },
  {
    name: 'Mehdi A.',
    role: 'Coordinateur sécurité — Référent silice',
    avatar: '/avatar-mehdi.png',
  },
  {
    name: 'Nathalie R.',
    role: 'Formatrice HSE — Ingénierie pédagogique',
    avatar: '/avatar-nathalie.png',
  },
]

export default function APropos() {
  return (
    <>
      {/* Section 1 — Hero */}
      <PageHero
        crumb="À propos"
        minH="min-h-[50dvh]"
        title={
          <>
            La prévention des risques BTP,{' '}
            <em className="font-semibold italic text-amber-400">accessible à tous</em>
          </>
        }
        subtitle="ProRisk Formations est né d'un constat simple : la formation aux risques du chantier doit être rigoureuse, à jour et disponible quand les équipes en ont besoin."
      />

      {/* Section 2 — Mission (fond clair) */}
      <section className="bg-paper py-24 text-night-950 md:py-32">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative"
          >
            {/* Halo ambre */}
            <div
              className="absolute -inset-6 rounded-[28px] bg-amber-400/25 blur-3xl"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl [clip-path:polygon(0_0,100%_0,100%_calc(100%-40px),calc(100%-40px)_100%,0_100%)]">
              <img
                src="/about-team.png"
                alt="Deux formateurs HSE échangeant autour de plans sur un chantier"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          <div>
            <motion.p
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.9, ease: EASE }}
              className="label-mono text-amber-400"
            >
              [ Notre mission ]
            </motion.p>
            <motion.h2
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
              className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-[-0.02em]"
            >
              Former, c'est{' '}
              <em className="font-semibold italic text-amber-400">protéger</em>
            </motion.h2>
            <motion.p
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
              className="mt-6 leading-[1.65] text-[#3A4557]"
            >
              Chaque année, les expositions au plomb, à l'amiante et à la silice
              cristalline affectent des milliers de professionnels du BTP. Notre
              mission : rendre la prévention aussi exigeante qu'accessible, grâce
              à des formations 100 % en ligne, conçues par des experts HSE.
            </motion.p>
            <motion.p
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
              className="mt-4 leading-[1.65] text-[#3A4557]"
            >
              Du niveau Essentiel au niveau Premium, nos parcours combinent
              réglementation à jour, études de cas chantier et validation par
              quiz — avec attestation immédiate à la clé.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Section 3 — Chiffres (dark) */}
      <section className="border-y border-night-700 bg-night-950 py-20">
        <div className="container-site grid grid-cols-2 gap-10 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <Counter value={s.value} suffix={s.suffix} />
              <span className="label-mono text-ivory-300">{s.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Section 4 — Valeurs (fond clair) */}
      <section className="bg-paper py-24 text-night-950 md:py-32">
        <div className="container-site">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.9, ease: EASE }}
            className="max-w-2xl"
          >
            <p className="label-mono text-amber-400">[ Nos valeurs ]</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-[-0.02em]">
              Ce qui guide chaque{' '}
              <em className="font-semibold italic text-amber-400">formation</em>
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-night-700/15 bg-white p-8 shadow-sm transition-shadow hover:shadow-[0_20px_60px_rgba(245,166,35,0.12)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400 transition-colors group-hover:bg-amber-400 group-hover:text-night-950">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-sm leading-[1.65] text-[#3A4557]">{v.text}</p>
                <div className="mt-6 h-px w-full bg-night-700/10 transition-colors group-hover:bg-amber-400" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — Équipe pédagogique (dark) */}
      <section className="border-y border-night-700 bg-night-900 py-24 md:py-32">
        <div className="container-site">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.9, ease: EASE }}
            className="max-w-2xl"
          >
            <p className="label-mono text-amber-400">[ Équipe pédagogique ]</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-[-0.02em] text-ivory-50">
              Des experts de{' '}
              <em className="font-semibold italic text-amber-400">terrain</em>
            </h2>
            <p className="mt-5 leading-[1.65] text-ivory-300">
              Nos contenus sont conçus et relus par des professionnels HSE qui
              connaissent la réalité du chantier — pas seulement la théorie.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-night-700 bg-night-800 p-6 transition-shadow hover:shadow-[0_20px_60px_rgba(245,166,35,0.12)]"
              >
                <div className="relative mx-auto h-28 w-28 overflow-hidden rounded-full border-2 border-night-700 transition-colors group-hover:border-amber-400">
                  <img
                    src={m.avatar}
                    alt={`Portrait de ${m.name}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-5 text-center font-display text-lg font-semibold text-ivory-50">
                  {m.name}
                </h3>
                <p className="mt-2 text-center font-mono text-[11px] uppercase leading-relaxed tracking-[0.08em] text-ivory-500">
                  {m.role}
                </p>
                <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs text-ivory-300">
                  <GraduationCap className="h-4 w-4 text-teal-400" />
                  Expert·e pédagogique certifié·e
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 — CTA compact (dark) */}
      <section className="relative overflow-hidden bg-night-950 py-24">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
        >
          <div className="absolute left-1/2 top-0 h-64 w-[560px] max-w-full -translate-x-1/2 rounded-full bg-amber-400/10 blur-[100px]" />
        </div>
        <div className="container-site relative flex flex-col items-center text-center">
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.9, ease: EASE }}
            className="label-mono text-amber-400"
          >
            [ Rejoindre ProRisk ]
          </motion.p>
          <motion.h2
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="mt-5 max-w-2xl font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight tracking-[-0.02em] text-ivory-50"
          >
            Envie de nous rejoindre ou de former vos{' '}
            <em className="font-semibold italic text-amber-400">équipes</em> ?
          </motion.h2>
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/formations"
              className="group flex animate-cta-breathe items-center gap-2 rounded-full bg-amber-400 px-8 py-4 font-semibold text-night-950 transition-colors hover:bg-amber-300"
            >
              Voir les formations
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="flex items-center gap-2 rounded-xl border border-night-700 px-8 py-4 font-medium text-ivory-50 transition-colors hover:border-amber-400"
            >
              <Mail className="h-4 w-4" />
              Nous contacter
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
