import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, ExternalLink } from 'lucide-react';
import { NAV_HEIGHT } from '@/components/Navbar';

export default function Success() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [info, setInfo] = useState<{
    customerId: string;
    subscription: {
      status: string;
      currentPeriodEnd: number;
      interval: string;
    } | null;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sessionId) {
      setLoading(false);
      return;
    }

    fetch(`/api/subscription?session_id=${encodeURIComponent(sessionId)}`)
      .then((res) => res.json())
      .then((data) => {
        setInfo({
          customerId: data.customerId || '',
          subscription: data.subscription || null,
        });
        if (data.customerId) {
          localStorage.setItem('prorisk_stripe_customer_id', data.customerId);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [sessionId]);

  const handleManageSubscription = async () => {
    const customerId =
      info?.customerId || localStorage.getItem('prorisk_stripe_customer_id');

    if (!customerId) return;

    try {
      const res = await fetch('/api/create-portal-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      // silently fail — user can retry
    }
  };

  return (
    <main style={{ paddingTop: NAV_HEIGHT }}>
      <section className="flex min-h-[calc(100vh-72px)] items-center justify-center px-6 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-lg text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-teal-400/10"
          >
            <CheckCircle className="h-10 w-10 text-teal-400" />
          </motion.div>

          <h1 className="font-display text-3xl font-bold text-ivory-50 md:text-4xl">
            Merci pour votre souscription !
          </h1>

          <p className="mt-4 text-ivory-300">
            Votre paiement a été confirmé. Vous avez maintenant accès à
            l'ensemble de nos formations.
          </p>

          {!loading && info?.subscription && (
            <div className="mt-8 rounded-xl border border-night-700 bg-night-900/60 p-6 text-left">
              <h2 className="label-mono text-ivory-500">Votre abonnement</h2>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-ivory-300">Statut</span>
                  <span className="font-medium capitalize text-teal-400">
                    {info.subscription.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ivory-300">Facturation</span>
                  <span className="font-medium text-ivory-50">
                    {info.subscription.interval === 'month'
                      ? 'Mensuelle'
                      : 'Annuelle'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ivory-300">Prochaine échéance</span>
                  <span className="font-medium text-ivory-50">
                    {new Date(
                      info.subscription.currentPeriodEnd * 1000,
                    ).toLocaleDateString('fr-FR')}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              to="/formations"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-night-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300"
            >
              Explorer les formations
              <ArrowRight className="h-4 w-4" />
            </Link>

            {info?.customerId && (
              <button
                type="button"
                onClick={handleManageSubscription}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-night-700 px-6 py-3 text-sm font-medium text-ivory-50 transition-colors hover:border-amber-400"
              >
                Gérer mon abonnement
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
