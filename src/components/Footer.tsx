import { Link } from 'react-router'
import { ShieldCheck, Mail } from 'lucide-react'
import { useState } from 'react'

const COLUMNS = [
  {
    title: 'Formations',
    links: [
      { to: '/thematiques/plomb', label: 'Risques Plomb' },
      { to: '/thematiques/amiante', label: 'Risques Amiante' },
      { to: '/thematiques/silice', label: 'Silice Cristalline' },
      { to: '/thematiques/curage', label: 'Curage & Démolition' },
    ],
  },
  {
    title: 'Entreprise',
    links: [
      { to: '/a-propos', label: 'À propos' },
      { to: '/ressources', label: 'Ressources' },
      { to: '/contact', label: 'Contact' },
      { to: '/register', label: 'Extrait gratuit' },
    ],
  },
  {
    title: 'Légal',
    links: [
      { to: '/mentions-legales', label: 'Mentions légales' },
      { to: '/cgv', label: 'CGV' },
      { to: '/confidentialite', label: 'Confidentialité' },
    ],
  },
]

export default function Footer() {
  const [nlEmail, setNlEmail] = useState('')
  const [nlStatus, setNlStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!nlEmail.trim()) return
    setNlStatus('loading')
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: nlEmail.trim() }),
      })
      const data = await res.json()
      setNlStatus(data.ok ? 'success' : 'error')
    } catch {
      setNlStatus('error')
    }
  }

  return (
    <footer className="border-t border-night-700 bg-night-950">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.svg" alt="" className="h-9 w-9" />
            <span className="font-display text-lg font-bold tracking-tight text-ivory-50">
              ProRisk <span className="text-amber-400">Formations</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-ivory-300">
            La prévention des risques BTP, en ligne.
          </p>
          <a
            href="mailto:contact@prorisk-formations.com"
            className="mt-4 inline-block font-mono text-xs tracking-[0.08em] text-amber-400 hover:text-amber-300"
          >
            contact@prorisk-formations.com
          </a>

          <form onSubmit={handleNewsletter} className="mt-6 flex flex-col gap-2">
            <label className="label-mono text-[11px] uppercase tracking-[0.1em] text-ivory-400">
              <Mail className="mr-1.5 inline h-3.5 w-3.5 text-amber-400" />
              Recevez nos articles gratuits
            </label>
            <div className="flex gap-2">
              <input
                type="email"
                required
                placeholder="votre@email.fr"
                value={nlEmail}
                onChange={(e) => setNlEmail(e.target.value)}
                className="flex-1 rounded-lg border border-night-600 bg-night-900 px-3 py-2 text-sm text-ivory-100 placeholder:text-ivory-600 focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={nlStatus === 'loading'}
                className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300 disabled:opacity-50"
              >
                {nlStatus === 'loading' ? '...' : 'OK'}
              </button>
            </div>
            {nlStatus === 'success' && (
              <p className="text-xs text-teal-400">Merci ! Vérifiez votre boîte mail.</p>
            )}
            {nlStatus === 'error' && (
              <p className="text-xs text-signal-red">Erreur. Réessayez.</p>
            )}
          </form>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="label-mono text-ivory-500">{col.title}</h3>
            <ul className="mt-5 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-ivory-300 transition-colors hover:text-amber-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-night-700">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-500">
            © 2023–2026 ProRisk Formations
          </p>
          <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-500">
            <ShieldCheck className="h-4 w-4 text-teal-400" />
            Paiement sécurisé Stripe
          </p>
        </div>
      </div>
    </footer>
  )
}
