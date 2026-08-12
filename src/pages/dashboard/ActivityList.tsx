import { motion } from 'framer-motion'
import { Activity, Award, Check, ListChecks } from 'lucide-react'
import type { ActivityItem } from './learning-live'
import { formatActivityDate } from './learning-live'
import { cn } from '@/lib/utils'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

const KIND_STYLE: Record<ActivityItem['kind'], { icon: typeof Check; classes: string }> = {
  lesson: { icon: Check, classes: 'border-teal-400/30 text-teal-400' },
  qcm: { icon: ListChecks, classes: 'border-amber-400/30 text-amber-400' },
  certificate: { icon: Award, classes: 'border-teal-400/30 text-teal-400' },
}

/**
 * Bloc « Activité récente » — événements réels (leçons, QCM, attestations),
 * état vide conservé si aucune progression.
 */
export default function ActivityList({ items }: { items: ActivityItem[] }) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-dashed border-night-700 bg-night-900/40 px-6 py-12 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-night-700 bg-night-800">
          <Activity className="h-5 w-5 text-amber-400" />
        </span>
        <p className="mt-4 font-display text-base font-semibold text-ivory-50">
          Votre activité apparaîtra ici.
        </p>
        <p className="mt-1.5 max-w-sm text-[15px] leading-relaxed text-ivory-300">
          Chaque leçon terminée, QCM validé ou attestation obtenue sera horodaté dans ce journal.
        </p>
      </div>
    )
  }

  return (
    <ul className="overflow-hidden rounded-2xl border border-night-700 bg-night-800">
      {items.map((item, i) => {
        const style = KIND_STYLE[item.kind]
        const Icon = style.icon
        return (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE, delay: 0.05 * i }}
            className={cn(
              'flex items-start gap-4 px-5 py-4',
              i > 0 && 'border-t border-night-700',
            )}
          >
            <span
              className={cn(
                'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border bg-night-900',
                style.classes,
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p
                className="text-[15px] leading-relaxed text-ivory-300"
                style={{ overflowWrap: 'break-word' }}
              >
                {item.text}
              </p>
              <p className="label-mono mt-1 text-ivory-500">
                {item.date ? formatActivityDate(item.date) : 'En cours'}
              </p>
            </div>
          </motion.li>
        )
      })}
    </ul>
  )
}
