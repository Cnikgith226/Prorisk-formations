import { useMemo } from 'react'
import { motion } from 'framer-motion'

/**
 * Confettis discrets (12 particules ambre/teal, trajectoires courbes,
 * 1.5 s, une seule fois) — QCM réussi & attestation.
 */

const COLORS = ['#F5A623', '#FFC95C', '#2DD4A8']

export default function Confetti() {
  const particles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2 + 0.3
        const dist = 90 + (i % 4) * 28
        return {
          x: Math.cos(angle) * dist,
          y: Math.sin(angle) * dist * 0.6 - 60,
          rotate: (i % 2 === 0 ? 1 : -1) * (120 + i * 30),
          color: COLORS[i % COLORS.length],
          size: 5 + (i % 3) * 2,
          delay: i * 0.03,
        }
      }),
    [],
  )

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-visible">
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 top-16 rounded-[2px]"
          style={{ width: p.size, height: p.size * 1.6, backgroundColor: p.color }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 1 }}
          animate={{ x: p.x, y: p.y + 140, opacity: 0, rotate: p.rotate, scale: 0.6 }}
          transition={{ duration: 1.5, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </div>
  )
}
