import { motion } from 'framer-motion'
import type { Thematique } from '@/pages/formations/data'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function ObjectifsSection({ theme }: { theme: Thematique }) {
  return (
    <section className="bg-paper py-20 text-night-900 md:py-28">
      <div className="container-site">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="max-w-2xl"
        >
          <p className="label-mono" style={{ color: theme.accent }}>
            [ 01 — Objectifs ]
          </p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-[-0.02em]">
            Cette formation vous apprendra à :
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {theme.objectifs.map((obj, i) => (
            <motion.div
              key={obj.text}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
              className="group relative overflow-hidden rounded-2xl bg-white p-7 shadow-[0_8px_30px_rgba(11,21,36,0.08)]"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-xs font-bold tracking-[0.14em] text-night-900/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <obj.icon
                  className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-1"
                  style={{ color: theme.accent }}
                />
              </div>
              <p className="mt-6 font-display text-lg font-semibold leading-snug tracking-tight">
                {obj.text}
              </p>
              {/* Bordure basse accent au hover */}
              <span
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ backgroundColor: theme.accent }}
                aria-hidden
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
