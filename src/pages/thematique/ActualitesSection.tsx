import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import type { Thematique } from '@/pages/formations/data'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function ActualitesSection({ theme }: { theme: Thematique }) {
  return (
    <section className="border-b border-night-700 bg-night-950 py-20 md:py-28">
      <div className="container-site">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p className="label-mono text-amber-400">[ 02 — Veille ]</p>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold tracking-[-0.02em] text-ivory-50">
              Veille réglementaire <em className="font-semibold italic text-amber-400">liée</em>
            </h2>
          </div>
          <Link
            to="/ressources"
            className="group flex items-center gap-2 font-semibold text-ivory-50 transition-colors hover:text-amber-400"
          >
            Toutes les actualités
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </motion.div>

        <div className="mt-10 grid gap-5">
          {theme.actualites.map((a, i) => (
            <motion.div
              key={a.titre}
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-8% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
            >
              <Link
                to="/ressources"
                className="group flex items-center gap-5 rounded-2xl border border-night-700 bg-night-800 p-4 transition-colors duration-300 hover:border-ivory-500/50 sm:gap-7 sm:p-5"
              >
                <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-36">
                  <img
                    src={a.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="label-mono" style={{ color: theme.accent }}>
                      {a.tag}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.08em] text-ivory-500">
                      {a.date}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold tracking-tight text-ivory-50 sm:text-lg">
                    <span className="bg-gradient-to-r from-amber-400 to-amber-400 bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                      {a.titre}
                    </span>
                  </h3>
                </div>
                <ArrowRight className="hidden h-5 w-5 shrink-0 text-ivory-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-amber-400 sm:block" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
