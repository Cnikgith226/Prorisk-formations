import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FAQ_ITEMS } from './data'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="container-site py-20 md:py-28">
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-15% 0px' }}
        transition={{ duration: 0.9, ease: EASE }}
        className="max-w-2xl"
      >
        <p className="label-mono text-amber-400">[ FAQ ]</p>
        <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-[-0.02em] text-ivory-50">
          Questions <em className="font-semibold italic text-amber-400">fréquentes</em>
        </h2>
      </motion.div>

      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
        className="mt-12 divide-y divide-night-700 border-y border-night-700"
      >
        {FAQ_ITEMS.map((item, i) => {
          const open = openIndex === i
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span
                  className={cn(
                    'font-display text-lg font-semibold tracking-tight transition-colors md:text-xl',
                    open ? 'text-amber-400' : 'text-ivory-50 hover:text-amber-300',
                  )}
                >
                  {item.q}
                </span>
                <span
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                    open
                      ? 'rotate-45 border-amber-400 text-amber-400'
                      : 'border-night-700 text-ivory-300',
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-3xl pb-7 leading-[1.65] text-ivory-300">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </motion.div>
    </section>
  )
}
