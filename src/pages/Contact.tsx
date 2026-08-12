import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Building2,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  Send,
} from 'lucide-react'
import PageHero from '@/pages/info/PageHero'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { cn } from '@/lib/utils'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const SUBJECTS = [
  "Demande d'information",
  'Devis entreprise',
  'Support technique',
  'Question attestation',
  'Autre',
]

const FAQ = [
  {
    q: 'Quel est le délai de réponse ?',
    a: 'Nous répondons à toutes les demandes sous 24 à 48 h ouvrées. Pour les questions urgentes liées à une formation en cours, précisez « Support technique » dans le sujet de votre message : ces demandes sont traitées en priorité.',
  },
  {
    q: 'Comment obtenir un devis entreprise ?',
    a: 'Sélectionnez le sujet « Devis entreprise » dans le formulaire (ou cochez le bloc dédié) et indiquez le nombre de collaborateurs à former. Nous vous adressons un tarif de groupe détaillé sous 24 h, avec gestion des accès centralisée pour vos équipes.',
  },
  {
    q: 'Un problème technique pendant une formation ?',
    a: 'Notre support vous accompagne : difficulté de connexion, vidéo qui ne se lance pas, quiz bloqué ou attestation non reçue. Décrivez le problème et la formation concernée — nous revenons vers vous sous 24–48 h ouvrées avec une solution.',
  },
]

interface FormState {
  nom: string
  email: string
  telephone: string
  sujet: string
  message: string
  rgpd: boolean
}

const EMPTY_FORM: FormState = {
  nom: '',
  email: '',
  telephone: '',
  sujet: '',
  message: '',
  rgpd: false,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClasses =
  'w-full rounded-xl border border-night-700/25 bg-white px-4 py-3 text-sm text-night-950 placeholder:text-night-950/40 transition-colors focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30'

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {}
    if (!form.nom.trim()) next.nom = 'Veuillez indiquer votre nom complet.'
    if (!form.email.trim()) next.email = 'Veuillez indiquer votre email professionnel.'
    else if (!EMAIL_RE.test(form.email.trim()))
      next.email = 'Le format de cet email semble incorrect.'
    if (!form.sujet) next.sujet = 'Veuillez choisir un sujet.'
    if (form.message.trim().length < 10)
      next.message = 'Votre message doit contenir au moins 10 caractères.'
    if (!form.rgpd) next.rgpd = 'Votre consentement est nécessaire pour traiter la demande.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate() || loading) return
    setLoading(true)
    // Envoi simulé (frontend-only)
    window.setTimeout(() => {
      setLoading(false)
      setSent(true)
    }, 900)
  }

  return (
    <>
      {/* Section 1 — Hero */}
      <PageHero
        crumb="Contact"
        minH="min-h-[35dvh]"
        title={
          <>
            Parlons de votre{' '}
            <em className="font-semibold italic text-amber-400">projet</em> de
            formation
          </>
        }
        subtitle="Une question, un devis entreprise, un besoin spécifique ? Réponse sous 24–48 h ouvrées."
      />

      {/* Section 2 — Formulaire (fond clair) */}
      <section className="bg-paper py-24 text-night-950 md:py-32">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          {/* Colonne infos (carte sombre inversée) */}
          <motion.aside
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col gap-8 self-start rounded-2xl bg-night-950 p-8 text-ivory-50 md:p-10"
          >
            <div>
              <p className="label-mono text-amber-400">[ Contact direct ]</p>
              <a
                href="mailto:contact@prorisk-formations.com"
                className="group relative mt-4 inline-block font-medium text-ivory-50 transition-colors hover:text-amber-300"
              >
                contact@prorisk-formations.com
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-amber-400 transition-all duration-300 group-hover:w-full" />
              </a>
              <p className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-300">
                <Clock className="h-4 w-4 text-amber-400" />
                Réponse sous 24–48 h ouvrées
              </p>
            </div>

            <div className="h-px bg-night-700" aria-hidden />

            <div>
              <p className="flex items-center gap-2 label-mono text-amber-400">
                <Building2 className="h-4 w-4" />
                [ Devis entreprise ]
              </p>
              <p className="mt-4 text-[15px] leading-[1.65] text-ivory-300">
                Former 5 collaborateurs ou plus ? Demandez un tarif de groupe.
                Sélectionnez « Devis entreprise » dans le formulaire et nous vous
                répondons avec une offre dédiée sous 24 h.
              </p>
              <ul className="mt-4 space-y-2 text-[15px] text-ivory-300">
                {['Tarifs dégressifs par volume', 'Accès centralisés pour vos équipes', 'Suivi des attestations simplifié'].map(
                  (item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </motion.aside>

          {/* Colonne formulaire */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl bg-white p-10 text-center shadow-[0_24px_80px_rgba(11,21,36,0.08)]"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 16, delay: 0.15 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-400/15"
                  >
                    <CheckCircle2 className="h-8 w-8 text-teal-400" />
                  </motion.div>
                  <h2 className="mt-6 font-display text-2xl font-bold text-night-950">
                    Message envoyé
                  </h2>
                  <p className="mt-3 max-w-sm text-[15px] leading-[1.65] text-[#3A4557]">
                    Merci {form.nom.split(' ')[0] || ''} ! Votre demande «{' '}
                    {form.sujet} » est bien reçue. Nous revenons vers vous sous
                    24–48 h ouvrées.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(EMPTY_FORM)
                      setSent(false)
                    }}
                    className="mt-8 rounded-full border border-night-700/25 px-6 py-3 text-sm font-medium text-night-950 transition-colors hover:border-amber-400"
                  >
                    Envoyer un autre message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl bg-white p-8 shadow-[0_24px_80px_rgba(11,21,36,0.08)] md:p-10"
                >
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-nom" className="label-mono text-night-950/60">
                        Nom complet *
                      </label>
                      <input
                        id="contact-nom"
                        type="text"
                        autoComplete="name"
                        value={form.nom}
                        onChange={(e) => set('nom', e.target.value)}
                        placeholder="Jean Dupont"
                        className={cn(inputClasses, 'mt-2', errors.nom && 'border-signal-red')}
                      />
                      {errors.nom && (
                        <p className="mt-2 text-xs text-signal-red">{errors.nom}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="label-mono text-night-950/60">
                        Email professionnel *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => set('email', e.target.value)}
                        placeholder="jean@entreprise.fr"
                        className={cn(inputClasses, 'mt-2', errors.email && 'border-signal-red')}
                      />
                      {errors.email && (
                        <p className="mt-2 text-xs text-signal-red">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-tel" className="label-mono text-night-950/60">
                        Téléphone <span className="normal-case text-night-950/40">(optionnel)</span>
                      </label>
                      <input
                        id="contact-tel"
                        type="tel"
                        autoComplete="tel"
                        value={form.telephone}
                        onChange={(e) => set('telephone', e.target.value)}
                        placeholder="06 12 34 56 78"
                        className={cn(inputClasses, 'mt-2')}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-sujet" className="label-mono text-night-950/60">
                        Sujet *
                      </label>
                      <select
                        id="contact-sujet"
                        value={form.sujet}
                        onChange={(e) => set('sujet', e.target.value)}
                        className={cn(
                          inputClasses,
                          'mt-2 appearance-none',
                          !form.sujet && 'text-night-950/40',
                          errors.sujet && 'border-signal-red',
                        )}
                      >
                        <option value="" disabled>
                          Choisissez un sujet…
                        </option>
                        {SUBJECTS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.sujet && (
                        <p className="mt-2 text-xs text-signal-red">{errors.sujet}</p>
                      )}
                    </div>
                  </div>

                  {/* Devis entreprise — sélecteur radio stylisé */}
                  <fieldset className="mt-6">
                    <legend className="label-mono text-night-950/60">
                      Vous nous contactez en tant que
                    </legend>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {[
                        {
                          id: 'individuel',
                          label: 'Particulier / demande individuelle',
                          checked: form.sujet !== 'Devis entreprise',
                        },
                        {
                          id: 'entreprise',
                          label: 'Entreprise — devis groupe (5+ collaborateurs)',
                          checked: form.sujet === 'Devis entreprise',
                        },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={opt.checked}
                          onClick={() =>
                            set(
                              'sujet',
                              opt.id === 'entreprise' ? 'Devis entreprise' : "Demande d'information",
                            )
                          }
                          className={cn(
                            'flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors',
                            opt.checked
                              ? 'border-amber-400 bg-amber-400/10 text-night-950'
                              : 'border-night-700/25 text-night-950/70 hover:border-night-700/50',
                          )}
                        >
                          <span
                            className={cn(
                              'flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2',
                              opt.checked ? 'border-amber-400' : 'border-night-700/40',
                            )}
                          >
                            {opt.checked && (
                              <span className="h-2 w-2 rounded-full bg-amber-400" />
                            )}
                          </span>
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-6">
                    <label htmlFor="contact-message" className="label-mono text-night-950/60">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={6}
                      value={form.message}
                      onChange={(e) => set('message', e.target.value)}
                      placeholder="Décrivez votre besoin : formation visée, nombre de personnes, échéances…"
                      className={cn(inputClasses, 'mt-2 resize-y', errors.message && 'border-signal-red')}
                    />
                    {errors.message && (
                      <p className="mt-2 text-xs text-signal-red">{errors.message}</p>
                    )}
                  </div>

                  <div className="mt-6">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={form.rgpd}
                        onChange={(e) => set('rgpd', e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#F5A623]"
                      />
                      <span className="text-[15px] leading-relaxed text-night-950/70">
                        J'accepte que mes données soient utilisées pour traiter ma
                        demande. *
                      </span>
                    </label>
                    {errors.rgpd && (
                      <p className="mt-2 text-xs text-signal-red">{errors.rgpd}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-8 py-4 font-semibold text-night-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Envoi en cours…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Envoyer le message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Section 3 — FAQ express (dark) */}
      <section className="border-t border-night-700 bg-night-950 py-24 md:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <p className="label-mono text-amber-400">[ FAQ express ]</p>
            <h2 className="mt-4 font-display text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight tracking-[-0.02em] text-ivory-50">
              Les réponses avant même de{' '}
              <em className="font-semibold italic text-amber-400">nous écrire</em>
            </h2>
            <p className="mt-4 flex items-center gap-2 text-sm text-ivory-300">
              <Mail className="h-4 w-4 text-amber-400" />
              Une autre question ? Le formulaire ci-dessus reste le moyen le plus rapide.
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          >
            <Accordion type="single" collapsible className="w-full">
              {FAQ.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-night-700"
                >
                  <AccordionTrigger className="py-6 font-display text-base font-semibold text-ivory-50 hover:text-amber-300 hover:no-underline [&>svg]:text-amber-400">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-[15px] leading-[1.65] text-ivory-300">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>
    </>
  )
}
