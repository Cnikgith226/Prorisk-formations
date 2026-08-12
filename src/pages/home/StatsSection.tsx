import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const STATS = [
  { value: 4, suffix: '', label: 'Thématiques' },
  { value: 12, suffix: '', label: 'Formations' },
  { value: 3, suffix: '', label: 'Niveaux' },
  { value: 100, suffix: '%', label: 'En ligne' },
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

export default function StatsSection() {
  return (
    <section className="border-b border-night-700 bg-night-950 py-20">
      <div className="container-site grid grid-cols-2 gap-10 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-3 text-center"
          >
            <Counter value={s.value} suffix={s.suffix} />
            <span className="label-mono text-ivory-300">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
