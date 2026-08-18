import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowRight, XCircle } from 'lucide-react';
import { NAV_HEIGHT } from '@/components/Navbar';

export default function Cancel() {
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
            className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-signal-red/10"
          >
            <XCircle className="h-10 w-10 text-signal-red" />
          </motion.div>

          <h1 className="font-display text-3xl font-bold text-ivory-50 md:text-4xl">
            Paiement annulé
          </h1>

          <p className="mt-4 text-ivory-300">
            Votre paiement n'a pas été finalisé. Aucun montant n'a été débité.
            Si vous avez rencontré un problème, n'hésitez pas à nous contacter.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-night-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300"
            >
              Réessayer
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-night-700 px-6 py-3 text-sm font-medium text-ivory-50 transition-colors hover:border-amber-400"
            >
              Nous contacter
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
