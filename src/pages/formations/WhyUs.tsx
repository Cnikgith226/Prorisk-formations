import { motion } from 'framer-motion'
import { BookOpenCheck, FileBadge, MonitorSmartphone, ShieldCheck } from 'lucide-react'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const REASONS = [
  {
    icon: BookOpenCheck,
    title: 'Contenu expert',
    text: 'Programmes conçus par des professionnels HSE du BTP, à jour de la réglementation 2026.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Accès flexible',
    text: '10 à 30 jours d\'accès 24h/24, sur ordinateur, tablette ou mobile.',
  },
  {
    icon: FileBadge,
    title: 'Attestation incluse',
    text: 'Quiz validé = attestation PDF téléchargeable immédiatement.',
  },
  {
    icon: ShieldCheck,
    title: 'Paiement sécurisé',
    text: 'Transactions chiffrées via Stripe. Facture disponible dans votre espace.',
  },
]

export default function WhyUs() {
  return (
    <section className="bg-paper py-20 text-night-900 md:py-28">
      <div className="container-site">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 0.9, ease: EASE }}
          className="max-w-2xl"
        >
          <p className="label-mono text-amber-400">[ Réassurance ]</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-[-0.02em]">
            Pourquoi nous <em className="font-semibold italic text-amber-400">choisir</em>
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl bg-white p-8 shadow-[0_8px_30px_rgba(11,21,36,0.08)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-400/15 transition-transform duration-300 group-hover:rotate-[5deg]">
                <r.icon className="h-6 w-6 text-amber-400" />
              </div>
              <h3 className="mt-6 font-display text-xl font-bold tracking-tight">
                {r.title}
              </h3>
              <p className="mt-3 leading-[1.65] text-night-900/70">{r.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
