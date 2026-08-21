import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { NAV_HEIGHT } from '@/components/Navbar';
import { STRIPE_PRICE_IDS } from '@/config/stripe';
import { useAuth } from '@/context/AuthContext';

const PLANS = [
  {
    key: 'monthly',
    name: 'Mensuel',
    priceId: STRIPE_PRICE_IDS.monthly,
    displayPrice: '29\u00a0\u20ac',
    period: '/mois',
    description: 'Accès complet à toutes nos formations, sans engagement.',
    features: [
      'Accès illimité à toutes les formations (4 thématiques × 3 niveaux)',
      'Attestations de fin de formation incluses',
      'Accès 24h/24, avancez à votre rythme',
      'Quiz de validation avec seuil de réussite',
      'Sans engagement, résiliable à tout moment',
    ],
    cta: 'Commencer maintenant',
    highlight: false,
  },
  {
    key: 'annual',
    name: 'Annuel',
    priceId: STRIPE_PRICE_IDS.annual,
    displayPrice: '290\u00a0\u20ac',
    period: '/an',
    monthlyEquiv: '24,17\u00a0\u20ac/mois',
    savings: 'Économisez 17\u00a0%',
    description: 'Le meilleur rapport qualité-prix pour votre montée en compétences.',
    features: [
      'Tout le plan Mensuel inclus',
      'Fiches mémo téléchargeables pour toutes les formations',
      'Support prioritaire par email',
      'Accès prioritaire aux nouvelles thématiques',
      'Économisez 58\u00a0€ par rapport au mensuel',
    ],
    cta: 'Choisir le plan annuel',
    highlight: true,
  },
] as const;

export default function Pricing() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = async (priceId: string, planKey: string) => {
    if (!priceId) {
      setError('Le prix Stripe n\'est pas configuré. Veuillez contacter l\'administrateur.');
      return;
    }

    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent('/pricing')}`);
      return;
    }

    setLoading(planKey);
    setError(null);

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
          metadata: {
            type: 'subscription',
            plan: planKey
          }
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Erreur lors de la création de la session');
      }

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Erreur inattendue';
      setError(message);
    } finally {
      setLoading(null);
    }
  };

  return (
    <main style={{ paddingTop: NAV_HEIGHT }}>
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="container-site relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="label-mono inline-flex items-center gap-2 rounded-full border border-night-700 bg-night-900/60 px-4 py-1.5 text-ivory-300"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            Tarifs transparents
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold tracking-tight text-ivory-50 md:text-5xl lg:text-6xl"
          >
            Investissez dans votre{' '}
            <span className="text-amber-400">avenir professionnel</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-ivory-300"
          >
            Choisissez la formule qui correspond à vos objectifs. Toutes nos
            formations sont accessibles en illimité, avec certificats à la clé.
          </motion.p>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-24">
        <div className="container-site">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-auto mb-8 max-w-xl rounded-xl border border-signal-red/30 bg-signal-red/10 px-4 py-3 text-center text-sm text-signal-red"
            >
              {error}
            </motion.div>
          )}

          <div className="grid gap-8 md:grid-cols-2 lg:mx-auto lg:max-w-4xl">
            {PLANS.map((plan, i) => (
              <motion.div
                key={plan.key}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.12 }}
                className={`relative flex flex-col rounded-2xl border p-8 transition-all ${
                  plan.highlight
                    ? 'border-amber-400/40 bg-night-900/80 shadow-[0_0_40px_-12px_rgba(245,166,35,0.25)]'
                    : 'border-night-700 bg-night-900/40'
                }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-4 py-1 text-xs font-bold text-night-950">
                    {plan.savings}
                  </span>
                )}

                <div className="mb-6">
                  <h3 className="font-display text-xl font-bold text-ivory-50">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-sm text-ivory-300">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold text-ivory-50">
                      {plan.displayPrice}
                    </span>
                    <span className="text-ivory-500">{plan.period}</span>
                  </div>
                  {'monthlyEquiv' in plan && plan.monthlyEquiv && (
                    <p className="mt-1 text-sm text-amber-400">
                      soit {plan.monthlyEquiv}
                    </p>
                  )}
                </div>

                <ul className="mb-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-ivory-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  disabled={loading === plan.key}
                  onClick={() => handleSubscribe(plan.priceId, plan.key)}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all disabled:opacity-60 ${
                    plan.highlight
                      ? 'bg-amber-400 text-night-950 hover:-translate-y-0.5 hover:bg-amber-300'
                      : 'border border-night-700 text-ivory-50 hover:border-amber-400 hover:text-amber-400'
                  }`}
                >
                  {loading === plan.key ? (
                    'Redirection...'
                  ) : (
                    <>
                      {plan.cta}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </motion.div>
            ))}
          </div>

          {/* FAQ hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-12 text-center text-sm text-ivory-500"
          >
            Besoin d'un devis pour votre entreprise ?{' '}
            <a
              href="/contact"
              className="text-amber-400 underline underline-offset-4 hover:text-amber-300"
            >
              Contactez-nous
            </a>
          </motion.p>
        </div>
      </section>
    </main>
  );
}
