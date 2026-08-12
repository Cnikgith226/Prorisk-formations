import { useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { THEMATIQUES } from './data'

interface ThemeTabsProps {
  active: string
  onChange: (slug: string) => void
}

/**
 * Barre sticky de sélection de thématique (sous la navbar fixed, h=72px).
 * Indicateur animé via layoutId, navigation clavier ← / →.
 */
export default function ThemeTabs({ active, onChange }: ThemeTabsProps) {
  const listRef = useRef<HTMLDivElement>(null)

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const idx = THEMATIQUES.findIndex((t) => t.slug === active)
    const next =
      e.key === 'ArrowRight'
        ? (idx + 1) % THEMATIQUES.length
        : (idx - 1 + THEMATIQUES.length) % THEMATIQUES.length
    const slug = THEMATIQUES[next].slug
    onChange(slug)
    listRef.current
      ?.querySelector<HTMLButtonElement>(`[data-tab="${slug}"]`)
      ?.focus()
  }

  return (
    <div className="sticky top-[72px] z-40 border-b border-night-700 bg-night-900/90 backdrop-blur-[16px]">
      <div className="container-site">
        <div
          ref={listRef}
          role="tablist"
          aria-label="Choisir une thématique"
          onKeyDown={onKeyDown}
          className="flex gap-2 overflow-x-auto py-3 sm:gap-3 sm:py-4"
        >
          {THEMATIQUES.map((t) => {
            const isActive = t.slug === active
            return (
              <button
                key={t.slug}
                data-tab={t.slug}
                role="tab"
                aria-selected={isActive}
                onClick={() => onChange(t.slug)}
                className={cn(
                  'relative flex shrink-0 items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300',
                  isActive
                    ? 'border-transparent text-night-950'
                    : 'border-night-700 text-ivory-300 hover:border-ivory-500 hover:text-ivory-50',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="theme-tab-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: t.accent }}
                  />
                )}
                <span
                  className="relative z-10 h-2 w-2 rounded-full"
                  style={{ backgroundColor: isActive ? '#070D18' : t.accent }}
                  aria-hidden
                />
                <span className="relative z-10">{t.tab}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
