import { Link } from 'react-router'
import { ShieldCheck } from 'lucide-react'

const COLUMNS = [
  {
    title: 'Formations',
    links: [
      { to: '/thematique/risques-plomb', label: 'Risques Plomb' },
      { to: '/thematique/risques-amiante', label: 'Risques Amiante' },
      { to: '/thematique/silice-cristalline', label: 'Silice Cristalline' },
      { to: '/thematique/curage-demolition', label: 'Curage & Démolition' },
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
