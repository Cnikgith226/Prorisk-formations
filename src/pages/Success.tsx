import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, ExternalLink, BookOpen, Clock } from 'lucide-react';
import { NAV_HEIGHT } from '@/components/Navbar';
import { useAccess } from '@/context/AccessContext';
import { LEVELS } from '@/pages/formations/data';

export default function Success() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const formationId = searchParams.get('formation');
  const pass24h = searchParams.get('pass24h') === 'true';
  const { grantFormationAccess, grantAllAccess, grantPass24h, syncFromApi } = useAccess();
  const [info, setInfo] = useState<{
    customerId: string;
    subscription: {
      status: string;
      currentPeriodEnd: number;
      interval: string;
    } | null;
    paymentType: 'subscription' | 'payment';
    priceId?: string;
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
        const result = {
          customerId: data.customerId || '',
          subscription: data.subscription || null,
          paymentType: data.subscription ? 'subscription' as const : 'payment' as const,
          priceId: data.priceId || '',
        };
        setInfo(result);

        if (data.customerId) {
          localStorage.setItem('prorisk_stripe_customer_id', data.customerId);
        }

        // Grant access based on payment type
        if (data.subscription) {
          // Subscription = access to all formations
          grantAllAccess();
        } else if (pass24h) {
          // Pass 24h = grant 24h access
          grantPass24h();
        } else if (formationId) {
          // One-time payment = access to specific formation
          grantFormationAccess(formationId);
        } else if (data.priceId) {
          // Try to determine formation from price ID
          const level = LEVELS.find(l => l.priceId === data.priceId);
          if (level) {
            // Grant access to all formations of this level
            // For now, we'll grant access to all formations (simplified)
            grantAllAccess();
          }
        }
        // Sync access from API if authenticated
        syncFromApi();
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [sessionId, formationId, grantFormationAccess, grantAllAccess, grantPass24h, syncFromApi]);

  const handleManageSubscription = async () => {
    const customerId =
      info?.customerId || localStorage.getItem('prorisk_stripe_customer_id');

    if (!customerId) return;

    try {
      const token = localStorage.getItem('prorisk_token');
      const res = await fetch('/api/create-portal-session', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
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

  const isSubscription = info?.paymentType === 'subscription';
  const isPass24h = pass24h;
  const purchasedFormation = formationId;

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
            {isSubscription ? 'Merci pour votre souscription !' : isPass24h ? 'Pass 24h activé !' : 'Paiement confirmé !'}
          </h1>

          <p className="mt-4 text-ivory-300">
            {isSubscription
              ? "Votre paiement a été confirmé. Vous avez maintenant accès à l'ensemble de nos formations."
              : isPass24h
                ? "Votre Pass 24h est activé. Vous avez accès à tous les articles premium pendant 24 heures."
                : purchasedFormation
                  ? "Votre achat est confirmé. Vous avez maintenant accès à cette formation."
                  : "Votre paiement a été confirmé."}
          </p>

          {isPass24h && (
            <div className="mt-8 rounded-xl border border-amber-400/20 bg-amber-400/5 p-6 text-left">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-amber-400" />
                <h2 className="label-mono text-amber-400">Pass 24h</h2>
              </div>
              <p className="mt-3 text-sm text-ivory-300">
                Accès complet à tous les articles premium pendant 24 heures.
              </p>
              <Link
                to="/ressources"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-amber-400 hover:text-amber-300"
              >
                Accéder aux articles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}

          {!loading && isSubscription && info?.subscription && (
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

          {!loading && !isSubscription && purchasedFormation && (
            <div className="mt-8 rounded-xl border border-night-700 bg-night-900/60 p-6 text-left">
              <h2 className="label-mono text-ivory-500">Votre achat</h2>
              <div className="mt-3 flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-amber-400" />
                <span className="text-ivory-50 font-medium">
                  Formation débloquée
                </span>
              </div>
            </div>
          )}

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            {purchasedFormation ? (
              <Link
                to={`/parcours/${purchasedFormation}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-night-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300"
              >
                Accéder à ma formation
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <Link
                to="/formations"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-night-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300"
              >
                Explorer les formations
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}

            {isSubscription && info?.customerId && (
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
