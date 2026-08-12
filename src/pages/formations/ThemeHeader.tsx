import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Thematique } from './data'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const META = ['Dès 2h', 'Quiz 20 questions', 'Seuil 12/20', 'Attestation PDF']

/** En-tête de la thématique active (miniature + titre + pitch + métadonnées). */
export default function ThemeHeader({ theme }: { theme: Thematique }) {
  const [before, after] = theme.title.split(theme.emphasis)

  return (
    <motion.div
      initial={{ x: -30, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="flex flex-col gap-6 sm:flex-row sm:items-center"
    >
      <img
        src={theme.image}
        alt={theme.title}
        className="h-24 w-24 shrink-0 rounded-2xl border border-night-700 object-cover"
      />
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <h2 className="font-display text-[32px] font-bold tracking-[-0.02em] text-ivory-50">
            {before}
            <em className="font-semibold italic" style={{ color: theme.accent }}>
              {theme.emphasis}
            </em>
            {after}
          </h2>
          <Link
            to={`/thematique/${theme.slug}`}
            className="group flex items-center gap-1.5 text-sm font-semibold text-ivory-300 transition-colors hover:text-amber-400"
          >
            Page détaillée
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <p className="mt-2 max-w-xl leading-[1.65] text-ivory-300">{theme.pitch}</p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {META.map((m) => (
            <li key={m} className="label-mono flex items-center gap-2 text-ivory-500">
              <span
                className="h-1 w-1 rounded-full"
                style={{ backgroundColor: theme.accent }}
                aria-hidden
              />
              {m}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
