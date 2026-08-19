import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'

const THEMATIQUES = [
  {
    key: 'plomb',
    slug: 'risques-plomb',
    tag: 'Plomb',
    title: 'Risques Plomb',
    image: '/thematique-plomb.png',
    points: [
      "Identifier les sources d'exposition",
      'Maîtriser la réglementation',
      'Protéger ses équipes',
    ],
  },
  {
    key: 'amiante',
    slug: 'risques-amiante',
    tag: 'Amiante',
    title: 'Risques Amiante',
    image: '/thematique-amiante.png',
    points: [
      'Repérage et diagnostic',
      'Procédures SS3/SS4',
      'Gestion des déchets amiantés',
    ],
  },
  {
    key: 'silice',
    slug: 'silice-cristalline',
    tag: 'Silice',
    title: 'Silice Cristalline',
    image: '/thematique-silice.png',
    points: [
      'Poussières minérales',
      'Travail à faible émission',
      'Équipements de protection',
    ],
  },
  {
    key: 'curage',
    slug: 'curage-demolition',
    tag: 'Curage',
    title: 'Curage & Démolition',
    image: '/thematique-curage.png',
    points: [
      'Stabilité des structures',
      'Tri sélectif',
      'Économie circulaire',
    ],
  },
]

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function FormationsSection() {
  return (
    <section className="bg-paper py-24 text-night-900 md:py-32">
      <div className="container-site">
        {/* Header */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-20% 0px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="flex flex-wrap items-end justify-between gap-8"
        >
          <div className="max-w-2xl">
            <p className="label-mono text-amber-400">[ 01 — Nos formations ]</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-[-0.02em]">
              4 thématiques{' '}
              <em className="font-semibold italic text-amber-400">essentielles</em>
            </h2>
            <p className="mt-4 leading-[1.65] text-night-900/70">
              Chaque thématique est déclinée en 3 niveaux — Essentiel, Complet, Premium —
              pour s'adapter à votre exposition et vos responsabilités.
            </p>
          </div>
          <Link
            to="/formations"
            className="group flex items-center gap-2 font-semibold text-night-900 transition-colors hover:text-amber-400"
          >
            Comparer les tarifs
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </motion.div>

        {/* Grille cartes */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {THEMATIQUES.map((t, i) => (
            <motion.div
              key={t.slug}
              initial={{ y: 60, opacity: 0, rotate: -1.5 }}
              whileInView={{ y: 0, opacity: 1, rotate: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
            >
              <Link
                to={`/thematiques/${t.key}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(11,21,36,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(245,166,35,0.12)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={t.image}
                    alt={t.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="label-mono absolute left-4 top-4 rounded-lg bg-night-950/85 px-3 py-1.5 text-amber-400 backdrop-blur-sm">
                    {t.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-[22px] font-bold tracking-tight">
                    {t.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {t.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-[15px] text-night-900/75">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="label-mono text-night-900/60">Dès 2h · 99 € TTC</span>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-night-900">
                      Découvrir
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </div>

                {/* Liseré ambre au hover */}
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-amber-400 transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
