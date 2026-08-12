import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, RotateCcw, Search } from 'lucide-react'
import PageHero from '@/pages/info/PageHero'
import { NAV_HEIGHT } from '@/components/Navbar'
import { cn } from '@/lib/utils'

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

type Category = 'prevention' | 'actualite' | 'reglementation'

interface Article {
  title: string
  category: Category
  date: string
  excerpt: string
  image: string
}

const ARTICLES: Article[] = [
  {
    title: 'VLEP plomb : ce que change le décret 2026-253',
    category: 'reglementation',
    date: '12 janv. 2026',
    excerpt:
      'Les valeurs limites d’exposition professionnelle au plomb sont abaissées : nouvelles obligations de mesurage, de suivi médical renforcé et de formation pour les entreprises de rénovation.',
    image: '/ressources-peinture.png',
  },
  {
    title: 'PAIA 2026-2030 : le nouveau plan national amiante décrypté',
    category: 'actualite',
    date: '28 févr. 2026',
    excerpt:
      'Le troisième plan national amiante prolonge et renforce les actions de repérage, de retrait et de protection des travailleurs. Ce qui change concrètement pour les chantiers.',
    image: '/ressources-fibre.png',
  },
  {
    title: 'Déchets de chantier 2026 : tri sélectif et traçabilité renforcés',
    category: 'prevention',
    date: '9 mars 2026',
    excerpt:
      'Bordereaux de suivi, filières agréées, flux dangereux : comment organiser le tri des gravats et des déchets de curage sans risque de non-conformité.',
    image: '/ressources-gravats.png',
  },
  {
    title: 'Silice cristalline : les techniques de captage à la source qui font la différence',
    category: 'prevention',
    date: '21 mars 2026',
    excerpt:
      'Arrosage, aspiration intégrée, outillage adapté : les bonnes pratiques qui réduisent drastiquement l’exposition aux poussières de silice lors de la découpe du béton.',
    image: '/ressources-beton.png',
  },
  {
    title: 'Contrôles renforcés sur les chantiers de démolition : ce qui vous attend',
    category: 'actualite',
    date: '2 avr. 2026',
    excerpt:
      'L’inspection du travail intensifie ses contrôles sur les opérations de démolition et de curage. Documents, habilitations et plans de retrait : préparez vos visites.',
    image: '/ressources-plan.png',
  },
  {
    title: 'EPI respiratoires : bien choisir son masque selon le risque',
    category: 'prevention',
    date: '18 avr. 2026',
    excerpt:
      'FFP2, FFP3, demi-masque ou ventilation assistée : guide pratique pour adapter la protection respiratoire à chaque exposition — plomb, amiante ou silice.',
    image: '/ressources-epi.png',
  },
]

const CATEGORY_META: Record<Category, { label: string; classes: string }> = {
  prevention: {
    label: 'Prévention',
    classes: 'bg-[#2DD4A8]/15 text-[#0E7A5E]',
  },
  actualite: {
    label: 'Actualité',
    classes: 'bg-[#F5A623]/20 text-[#8A5A00]',
  },
  reglementation: {
    label: 'Réglementation',
    classes: 'bg-[#E4573D]/12 text-[#B23A26]',
  },
}

const FILTERS: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: 'Toutes' },
  { id: 'prevention', label: 'Prévention' },
  { id: 'actualite', label: 'Actualité' },
  { id: 'reglementation', label: 'Réglementation' },
]

export default function Ressources() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [query, setQuery] = useState('')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ARTICLES.filter((a) => {
      const matchCat = filter === 'all' || a.category === filter
      const matchQuery =
        q === '' || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
      return matchCat && matchQuery
    })
  }, [filter, query])

  const reset = () => {
    setFilter('all')
    setQuery('')
  }

  return (
    <>
      {/* Section 1 — Hero */}
      <PageHero
        crumb="Ressources"
        minH="min-h-[40dvh]"
        title={
          <>
            Veille &{' '}
            <em className="font-semibold italic text-amber-400">actualités</em>
          </>
        }
        subtitle="Réglementation, prévention, retours d'expérience : restez à jour sur les risques du BTP."
      />

      {/* Sections 2 & 3 — Filtres + grille (fond clair) */}
      <section className="bg-paper text-night-950">
        {/* Barre de filtres sticky */}
        <div
          className="sticky z-30 border-b border-night-700/15 bg-paper/95 backdrop-blur-md"
          style={{ top: NAV_HEIGHT }}
        >
          <div className="container-site flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filtrer par catégorie">
              {FILTERS.map((f) => {
                const active = filter === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(f.id)}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                      active ? 'text-ivory-50' : 'text-night-950/70 hover:text-night-950',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="category-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-night-950"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-4">
              <span className="label-mono shrink-0 text-night-950/50">
                {filtered.length} article{filtered.length > 1 ? 's' : ''}
              </span>
              <div className="relative w-full md:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-night-950/40"
                  aria-hidden
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Rechercher un article…"
                  aria-label="Rechercher un article"
                  className="w-full rounded-xl border border-night-700/30 bg-white py-2.5 pl-10 pr-4 text-sm text-night-950 placeholder:text-night-950/40 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Grille d'articles */}
        <div className="container-site py-16 md:py-24">
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center py-20 text-center"
            >
              <p className="font-display text-xl font-semibold text-night-950">
                Aucun article ne correspond à votre recherche
              </p>
              <p className="mt-2 text-sm text-night-950/60">
                Essayez d'autres mots-clés ou réinitialisez les filtres.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 flex items-center gap-2 rounded-full bg-night-950 px-6 py-3 text-sm font-semibold text-ivory-50 transition-colors hover:bg-night-800"
              >
                <RotateCcw className="h-4 w-4" />
                Réinitialiser
              </button>
            </motion.div>
          ) : (
            <motion.div layout className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((a, i) => {
                  const meta = CATEGORY_META[a.category]
                  return (
                    <motion.article
                      key={a.title}
                      layout="position"
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.45, delay: i * 0.06, ease: EASE }}
                      whileHover={{ y: -6 }}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-night-700/10 bg-white shadow-sm transition-shadow hover:shadow-[0_20px_60px_rgba(245,166,35,0.12)]"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={a.image}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        />
                        <span
                          className={cn(
                            'label-mono absolute left-4 top-4 rounded-lg px-3 py-1.5 backdrop-blur-sm',
                            meta.classes,
                          )}
                        >
                          {meta.label}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <time className="font-mono text-[11px] uppercase tracking-[0.14em] text-night-950/45">
                          {a.date}
                        </time>
                        <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-night-950">
                          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">
                            {a.title}
                          </span>
                        </h3>
                        <p className="mt-3 text-[15px] leading-[1.65] text-[#3A4557]">
                          {a.excerpt}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-night-950">
                          Lire
                          <ArrowRight className="h-4 w-4 text-amber-400 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </motion.article>
                  )
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Section 4 — Newsletter / extrait (dark) */}
      <section className="relative overflow-hidden border-t border-night-700 bg-night-950 py-20">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-56 w-[560px] max-w-full -translate-x-1/2 rounded-full bg-amber-400/10 blur-[100px]"
          aria-hidden
        />
        <div className="container-site relative flex flex-col items-center text-center">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.9, ease: EASE }}
            className="w-full max-w-xl"
          >
            <p className="label-mono text-amber-400">[ Extrait gratuit ]</p>
            <h3 className="mt-4 font-display text-[clamp(1.5rem,3vw,2rem)] font-bold tracking-[-0.02em] text-ivory-50">
              Recevez un extrait gratuit de formation
            </h3>
            <p className="mt-3 text-sm leading-[1.65] text-ivory-300">
              Un aperçu concret de nos modules, directement dans votre boîte mail.
            </p>

            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.p
                  key="confirm"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="mt-8 flex items-center justify-center gap-3 rounded-2xl border border-teal-400/30 bg-teal-400/10 px-6 py-4 text-sm font-medium text-teal-400"
                >
                  <CheckCircle2 className="h-5 w-5" />
                  Merci ! L'extrait arrive dans votre boîte mail.
                </motion.p>
              ) : (
                <motion.form
                  key="form"
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-8 flex flex-col gap-3 sm:flex-row"
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (email.trim()) setSubscribed(true)
                  }}
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="votre@email.fr"
                    aria-label="Votre adresse email"
                    className="flex-1 rounded-full border border-night-700 bg-night-800 px-6 py-4 text-sm text-ivory-50 placeholder:text-ivory-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-amber-400 px-8 py-4 text-sm font-semibold text-night-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                  >
                    Recevoir
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  )
}
