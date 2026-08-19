import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router'
import { X, Zap } from 'lucide-react'

const STORAGE_KEY = 'prorisk-topbanner-dismissed'

export default function TopBanner({ onToggle }: { onToggle: (open: boolean) => void }) {
  const [visible, setVisible] = useState(
    () => sessionStorage.getItem(STORAGE_KEY) !== '1',
  )

  const close = () => {
    sessionStorage.setItem(STORAGE_KEY, '1')
    setVisible(false)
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
              <span className="hidden sm:inline">14 articles gratuits sur la prévention des risques</span>
              <span className="sm:hidden">14 articles gratuits</span>
            </p>

            <Link
              to="/ressources"
              className="text-[13px] font-semibold text-night-950 underline-offset-2 transition-colors hover:underline"
            >
              Lire le dossier →
            </Link>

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
