import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * Toast discret façon « marquage chantier » (mono, fond night-800).
 * Usage : const { toast, showToast } = useToast() … {toast}
 */

export function useToast() {
  const [message, setMessage] = useState<string | null>(null)
  const timer = useRef<number | null>(null)

  const showToast = useCallback((msg: string) => {
    setMessage(msg)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMessage(null), 3200)
  }, [])

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  const toast = (
    <AnimatePresence>
      {message && (
        <motion.div
          key="toast"
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          className="fixed bottom-6 left-1/2 z-[80] max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-xl border border-night-700 bg-night-800/95 px-5 py-3 text-center shadow-[0_16px_48px_rgba(0,0,0,0.5)] backdrop-blur-md"
        >
          <span className="font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-amber-400">
            {message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return { toast, showToast }
}
