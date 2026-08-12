import { useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, X, Zap } from 'lucide-react'

const STORAGE_KEY = 'prorisk-topbanner-dismissed'

export default function TopBanner({ onToggle }: { onToggle: (open: boolean) => void }) {
  const [visible, setVisible] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) !== '1',
  )
  const [sent, setSent] = useState(false)
  const [email, setEmail] = useState('')

  const close = () => {
    sessionStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSent(true)
  }

  return (
    <AnimatePresence onExitComplete={() => onToggle(false)}>
      {visible && (
        <motion.div
          initial={{ y: -44, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -44, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-30 flex h-11 items-center bg-amber-400 text-night-950"
        >
          <div className="container-site flex items-center justify-between gap-4">
            <p className="flex items-center gap-2 text-[13px] font-semibold">
              <Zap className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Recevez un extrait gratuit de formation</span>
              <span className="sm:hidden">Extrait gratuit</span>
            </p>

            {sent ? (
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 text-[13px] font-semibold"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-night-950">
                  <Check className="h-2.5 w-2.5 text-teal-400" />
                </span>
                Extrait envoyé, vérifiez votre boîte
              </motion.p>
            ) : (
              <form onSubmit={submit} className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre email pro"
                  className="h-7 w-36 rounded-full bg-night-950/10 px-3 text-xs font-medium text-night-950 placeholder:text-night-950/50 focus:outline-none focus:ring-1 focus:ring-night-950/40 sm:w-48"
                />
                <button
                  type="submit"
                  className="h-7 rounded-full bg-night-950 px-4 text-xs font-semibold text-amber-400 transition-colors hover:bg-night-800"
                >
                  Recevoir
                </button>
              </form>
            )}

            <button
              type="button"
              onClick={close}
              aria-label="Fermer le bandeau"
              className="ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-night-950/10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
