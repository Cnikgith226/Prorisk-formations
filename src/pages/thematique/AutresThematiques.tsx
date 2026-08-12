import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { THEMATIQUES } from '@/pages/formations/data'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function AutresThematiques({ current }: { current: string }) {
  const autres = THEMATIQUES.filter((t) => t.slug !== current)

  return (
    <section className="bg-night-900 py-20 md:py-24">
      <div className="container-site">
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 0.8, ease: EASE }}
          className="label-mono text-amber-400"
        >
          [ Découvrir aussi ]
        </motion.p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {autres.map((t, i) => (
            <motion.div
              key={t.slug}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
              whileHover={{ y: -6 }}
            >
              <Link
                to={`/thematique/${t.slug}`}
                className="group flex h-full items-center gap-4 rounded-2xl border border-night-700 bg-night-800 p-4 transition-colors duration-300 hover:border-ivory-500/50"
              >
                <img
                  src={t.image}
                  alt=""
                  loading="lazy"
                  className="h-16 w-20 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <span className="label-mono" style={{ color: t.accent }}>
                    {t.tab}
                  </span>
                  <p className="mt-1 break-words font-display text-base font-semibold tracking-tight text-ivory-50">
                    {t.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-ivory-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-amber-400" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
