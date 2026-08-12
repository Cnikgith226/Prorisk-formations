import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CellValue } from './data'
import { COMPARATEUR_ROWS } from './data'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const COLUMNS = [
  { id: 'essentiel', nom: 'Essentiel', prix: '99 €' },
  { id: 'complet', nom: 'Complet', prix: '149 €' },
  { id: 'premium', nom: 'Premium', prix: '199 €' },
] as const

function Cell({ value }: { value: CellValue }) {
  if (value.type === 'check') {
    return (
      <motion.span
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        className="inline-flex"
      >
        <Check className="h-4 w-4 text-teal-400" />
      </motion.span>
    )
  }
  if (value.type === 'dash') {
    return <span className="text-ivory-500/40">—</span>
  }
  return <span className="font-mono text-xs tracking-wide text-ivory-300">{value.value}</span>
}

export default function Comparator() {
  const scrollTo = (id: string) => {
    document.getElementById(`formule-${id}`)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <section className="container-site py-20 md:py-28">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-15% 0px' }}
        transition={{ duration: 0.9, ease: EASE }}
        className="max-w-2xl"
      >
        <p className="label-mono text-amber-400">[ Comparateur ]</p>
        <h2 className="mt-4 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold tracking-[-0.02em] text-ivory-50">
          Tout comparer, en un <em className="font-semibold italic text-amber-400">coup d'œil</em>
        </h2>
        <p className="mt-3 leading-[1.65] text-ivory-300">
          Les trois niveaux, toutes thématiques confondues. Cliquez sur une colonne pour
          remonter à la formule correspondante.
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
        className="mt-10 overflow-x-auto rounded-2xl border border-night-700 md:overflow-visible"
      >
        <table className="w-full min-w-[640px] border-collapse bg-night-800 text-[15px]">
          <thead>
            <tr className="border-b border-night-700">
              <th className="bg-night-900 px-6 py-4 text-left md:sticky md:top-[140px]">
                <span className="label-mono text-ivory-500">Prestation</span>
              </th>
              {COLUMNS.map((col) => (
                <th
                  key={col.id}
                  className={cn(
                    'bg-night-900 px-6 py-4 text-center md:sticky md:top-[140px]',
                    col.id === 'premium' && 'bg-amber-400/[0.06]',
                  )}
                >
                  <button
                    type="button"
                    onClick={() => scrollTo(col.id)}
                    className="group mx-auto flex flex-col items-center gap-1"
                  >
                    <span
                      className={cn(
                        'label-mono transition-colors group-hover:text-amber-400',
                        col.id === 'premium' ? 'text-amber-400' : 'text-ivory-50',
                      )}
                    >
                      {col.nom}
                    </span>
                    <span className="font-mono text-[11px] text-ivory-500">
                      {col.prix} TTC
                    </span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARATEUR_ROWS.map((row, i) => (
              <motion.tr
                key={row.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
                className="group border-b border-night-700/60 transition-colors last:border-0 hover:bg-night-700/30"
              >
                <td className="px-6 py-4 text-ivory-300">{row.label}</td>
                <td className="px-6 py-4 text-center">
                  <Cell value={row.essentiel} />
                </td>
                <td className="px-6 py-4 text-center">
                  <Cell value={row.complet} />
                </td>
                <td className="bg-amber-400/[0.06] px-6 py-4 text-center">
                  <Cell value={row.premium} />
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </section>
  )
}
