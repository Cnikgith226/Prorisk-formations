import { useEffect } from 'react'
import type { ComponentType } from 'react'
import { animate, motion, useMotionValue, useTransform } from 'framer-motion'
import { BookOpen, CheckCircle2, Award, Clock } from 'lucide-react'
import type { DashboardStats } from './learning-live'
import { formatMinutes } from './learning-live'
import { cn } from '@/lib/utils'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

/** Compteur animé (0 → valeur, 1s, easeOut). */
function CountUp({ value }: { value: number }) {
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, (v) => Math.round(v).toString())

  useEffect(() => {
    const controls = animate(mv, value, { duration: 1, ease: 'easeOut' })
    return () => controls.stop()
  }, [mv, value])

  return <motion.span>{rounded}</motion.span>
}

/** Compteur de durée animé, format mono `3H25`. */
function DurationCountUp({ minutes }: { minutes: number }) {
  const mv = useMotionValue(0)
  const text = useTransform(mv, (v) => formatMinutes(Math.round(v)))

  useEffect(() => {
    const controls = animate(mv, minutes, { duration: 1, ease: 'easeOut' })
    return () => controls.stop()
  }, [mv, minutes])

  return <motion.span className="font-mono tracking-tight">{text}</motion.span>
}

interface StatDef {
  label: string
  icon: ComponentType<{ className?: string }>
  tone: 'amber' | 'teal'
  render: (stats: DashboardStats) => number
  isDuration?: boolean
}

const STATS: StatDef[] = [
  { label: 'Formations actives', icon: BookOpen, tone: 'amber', render: (s) => s.actives },
  { label: 'Formations terminées', icon: CheckCircle2, tone: 'amber', render: (s) => s.terminees },
  { label: 'Attestations obtenues', icon: Award, tone: 'teal', render: (s) => s.attestations },
  { label: 'Temps de formation', icon: Clock, tone: 'amber', render: (s) => s.minutesFormation, isDuration: true },
]

export default function StatsGrid({ stats }: { stats: DashboardStats }) {
  return (
    <div className="mt-10 grid grid-cols-2 gap-4 xl:grid-cols-4">
      {STATS.map((stat, i) => {
        const Icon = stat.icon
        const teal = stat.tone === 'teal'
        return (
          <motion.div
            key={stat.label}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="rounded-2xl border border-night-700 bg-night-800 p-5"
          >
            <span
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-xl',
                teal ? 'bg-teal-400/15' : 'bg-amber-400/15',
              )}
            >
              <Icon className={cn('h-5 w-5', teal ? 'text-teal-400' : 'text-amber-400')} />
            </span>
            <p className="mt-4 font-display text-[40px] font-bold leading-none tracking-tight text-ivory-50">
              {stat.isDuration ? (
                <DurationCountUp minutes={stats.minutesFormation} />
              ) : (
                <CountUp value={stat.render(stats)} />
              )}
            </p>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: EASE }}
              className={cn(
                'mt-3 block h-0.5 w-10 origin-left rounded-full',
                teal ? 'bg-teal-400' : 'bg-amber-400',
              )}
            />
            <p className="label-mono mt-3 text-ivory-500">{stat.label}</p>
          </motion.div>
        )
      })}
    </div>
  )
}
