import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion } from 'framer-motion'
import { Check, Star, X, ShoppingCart } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Formule, Thematique } from './data'
import { buildFormules } from './data'
import { useAccess } from '@/context/AccessContext'
import { useAuth } from '@/context/AuthContext'
import { STRIPE_PRICE_IDS } from '@/config/stripe'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const FORMULE_PRICE_IDS: Record<string, string> = {
  essentiel: STRIPE_PRICE_IDS.essentiel,
  complet: STRIPE_PRICE_IDS.complet,
  premium: STRIPE_PRICE_IDS.premium,
}

interface PricingGridProps {
  theme: Thematique
}

function FormuleCard({
  formule,
  theme,
  index,
  themeId,
}: {
  formule: Formule
  theme: Thematique
  index: number
  themeId: string
}) {
  const isPremium = formule.highlight
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { hasFormationAccess } = useAccess()
  const { user } = useAuth()
  const navigate = useNavigate()

  const formationKey = `${themeId}-${formule.id}`
  const hasAccess = hasFormationAccess(formationKey)

  const handlePurchase = async () => {
    if (!user) {
      navigate(`/login?redirect=/thematiques/${themeId}`)
      return
    }

    const priceId = FORMULE_PRICE_IDS[formule.id]
    if (!priceId) {
      setError('Le prix Stripe n\'est pas configuré. Veuillez contacter l\'administrateur.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const token = localStorage.getItem('prorisk_token');
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          priceId,
          mode: 'payment',
          metadata: {
            type: 'formation',
            theme: themeId,
            niveau: formule.id,
            formationKey,
          },
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Erreur lors de la création de la session')
      }

      if (data.url) {
        window.location.href = data.url
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erreur inattendue'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      id={`formule-${formule.id}`}
      className={cn('scroll-mt-40', isPremium && 'lg:-translate-y-2 lg:scale-[1.04]')}
    >
      <motion.article
        initial={{ y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: '-8% 0px' }}
        transition={{ duration: 0.8, delay: index * 0.12, ease: EASE }}
        whileHover={{ y: -10 }}
        className={cn(
          'group relative flex h-full flex-col rounded-2xl border bg-night-800 p-8 transition-shadow duration-300',
          isPremium
            ? 'border-amber-400/70 shadow-[0_0_80px_rgba(245,166,35,0.15)]'
            : 'border-night-700 hover:shadow-[0_20px_60px_rgba(245,166,35,0.12)]',
        )}
      >
        {/* Liseré haut coloré au hover */}
        <span
          className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 rounded-t-2xl transition-transform duration-500 group-hover:scale-x-100"
          style={{ backgroundColor: theme.accent }}
          aria-hidden
        />

        {/* Badge flottant Premium */}
        {isPremium && (
          <span className="absolute -top-3.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-amber-400 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-night-950">
            <Star className="h-3 w-3 fill-night-950" />
            Recommandé — Meilleur rapport qualité-prix
          </span>
        )}

        {/* Badge accès acquis */}
        {hasAccess && (
          <span className="absolute -top-3.5 right-4 flex items-center gap-1 whitespace-nowrap rounded-full bg-teal-400 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-night-950">
            <Check className="h-3 w-3" />
            Accès acquis
          </span>
        )}

        {/* En-tête */}
        <div className="flex items-center justify-between">
          <span className="label-mono text-ivory-500">{formule.nom}</span>
          <span
            className="label-mono rounded-lg border px-2.5 py-1"
            style={{ color: theme.accent, borderColor: `${theme.accent}55` }}
          >
            {formule.dureeBadge}
          </span>
        </div>

        <p className="mt-5 font-display text-xl font-semibold text-ivory-50">
          {formule.duree} de formation
        </p>
        <p className="mt-2 flex items-baseline gap-2">
          <span className="font-display text-5xl font-extrabold tracking-tight text-ivory-50 transition-colors duration-300 group-hover:text-amber-300">
            {formule.prix} €
          </span>
          <span className="label-mono text-ivory-500">TTC</span>
        </p>

        {/* Prestations */}
        <ul className="mt-7 flex-1 space-y-3 border-t border-night-700 pt-7">
          {formule.features.map((f) => (
            <li
              key={f.label}
              className={cn(
                'flex items-start gap-3 text-[15px] leading-relaxed',
                f.included ? 'text-ivory-300' : 'text-ivory-500/40',
                f.strong && f.included && 'font-semibold text-ivory-50',
              )}
            >
              {f.included ? (
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
              ) : (
                <X className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              {f.label}
            </li>
          ))}
        </ul>

        {/* Erreur */}
        {error && (
          <p className="mt-4 text-center text-xs text-signal-red">{error}</p>
        )}

        {/* CTA */}
        <motion.div whileTap={{ scale: 0.97 }} className="mt-8">
          {hasAccess ? (
            <Link
              to={`/parcours/${formationKey}`}
              className={cn(
                'flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-300',
                'bg-teal-400 text-night-950 hover:bg-teal-300',
              )}
            >
              <Check className="h-4 w-4" />
              Accéder à la formation
            </Link>
          ) : (
            <button
              type="button"
              onClick={handlePurchase}
              disabled={loading}
              className={cn(
                'flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-300 disabled:opacity-60',
                isPremium
                  ? 'bg-amber-400 text-night-950 hover:bg-amber-300'
                  : 'border border-night-700 text-ivory-50 hover:border-amber-400',
              )}
            >
              {loading ? (
                'Redirection...'
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" />
                  Acheter la formation
                </>
              )}
            </button>
          )}
        </motion.div>

        <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-ivory-500">
          Accès {formule.accesJours} jours · 24h/24
        </p>
      </motion.article>
    </div>
  )
}

export default function PricingGrid({ theme }: PricingGridProps) {
  const formules = buildFormules(theme)
  return (
    <div className="grid gap-6 pt-10 md:grid-cols-3 md:gap-6 lg:gap-8">
      {formules.map((f, i) => (
        <FormuleCard key={f.id} formule={f} theme={theme} index={i} themeId={theme.key} />
      ))}
    </div>
  )
}
