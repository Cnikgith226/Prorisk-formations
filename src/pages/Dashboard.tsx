import { useEffect, useState } from 'react'
import type { ComponentType, ReactNode } from 'react'
import { Link, useNavigate } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BookOpen,
  Award,
  Bookmark,
  Compass,
  Newspaper,
  LogOut,
  ArrowRight,
  GraduationCap,
  FileBadge,
  BookmarkPlus,
  Activity,
} from 'lucide-react'
import type { EnrolledFormation } from '@/lib/learning'
import { cn } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'
import { useAccess } from '@/context/AccessContext'
import {
  buildActivity,
  computeStats,
  useLearningSnapshot,
} from '@/pages/dashboard/learning-live'
import StatsGrid from '@/pages/dashboard/StatsGrid'
import FormationCard from '@/pages/dashboard/FormationCard'
import CertificatesGrid from '@/pages/dashboard/CertificatesGrid'
import ActivityList from '@/pages/dashboard/ActivityList'

/**
 * Espace apprenant — v2 : connecté à la progression réelle du parcours
 * (localStorage via src/lib/learning.ts). Compte démo « Deepseek » :
 * 12 formations accessibles, attestations réelles, signets conservés vides.
 * Les données sont relues à chaque montage et sur événement storage/focus.
 */

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

type SectionId = 'formations' | 'attestations' | 'signets' | 'activite'

const SPACE_ITEMS: { id: SectionId; label: string; icon: ComponentType<{ className?: string }> }[] = [
  { id: 'formations', label: 'Mes formations', icon: BookOpen },
  { id: 'attestations', label: 'Mes attestations', icon: Award },
  { id: 'signets', label: 'Mes signets', icon: Bookmark },
]

type FilterId = 'toutes' | 'en-cours' | 'terminees' | 'non-commencees'

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'toutes', label: 'Toutes' },
  { id: 'en-cours', label: 'En cours' },
  { id: 'terminees', label: 'Terminées' },
  { id: 'non-commencees', label: 'Non commencées' },
]

function matchesFilter(enrolled: EnrolledFormation, filter: FilterId): boolean {
  const percent = enrolled.progress.percent
  switch (filter) {
    case 'en-cours':
      return percent > 0 && percent < 100
    case 'terminees':
      return percent >= 100
    case 'non-commencees':
      return percent === 0
    default:
      return true
  }
}

function scrollToSection(id: SectionId) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function SidebarContent({
  active,
  onSelect,
  onLogout,
}: {
  active: SectionId
  onSelect: (id: SectionId) => void
  onLogout: () => void
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-6 pb-6 pt-8">
        <img src="/logo.svg" alt="" className="h-8 w-8" />
        <span className="font-display text-base font-bold tracking-tight text-ivory-50">
          ProRisk <span className="text-amber-400">Formations</span>
        </span>
      </div>

      <nav className="flex-1 space-y-8 overflow-y-auto px-4" aria-label="Navigation de l'espace apprenant">
        <div>
          <p className="label-mono px-3 text-ivory-500">Mon espace</p>
          <ul className="mt-3 space-y-1">
            {SPACE_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(item.id)}
                    className={cn(
                      'relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive ? 'bg-night-800 text-ivory-50' : 'text-ivory-300 hover:bg-night-800/60 hover:text-ivory-50',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sidebar-active-dot"
                        className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-amber-400"
                      />
                    )}
                    <Icon className={cn('h-4 w-4', isActive ? 'text-amber-400' : 'text-ivory-500')} />
                    {item.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div>
          <p className="label-mono px-3 text-ivory-500">Explorer</p>
          <ul className="mt-3 space-y-1">
            <li>
              <Link
                to="/formations"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ivory-300 transition-colors hover:bg-night-800/60 hover:text-ivory-50"
              >
                <Compass className="h-4 w-4 text-ivory-500" />
                Catalogue
              </Link>
            </li>
            <li>
              <Link
                to="/ressources"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ivory-300 transition-colors hover:bg-night-800/60 hover:text-ivory-50"
              >
                <Newspaper className="h-4 w-4 text-ivory-500" />
                Ressources
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <div className="border-t border-night-700 p-4">
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ivory-300 transition-colors hover:bg-night-800/60 hover:text-signal-red"
        >
          <LogOut className="h-4 w-4" />
          Se déconnecter
        </button>
      </div>
    </div>
  )
}

function EmptyState({
  icon: Icon,
  title,
  description,
  cta,
}: {
  icon: ComponentType<{ className?: string }>
  title: string
  description: string
  cta?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-night-700 bg-night-900/40 px-6 py-12 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-night-700 bg-night-800">
        <Icon className="h-5 w-5 text-amber-400" />
      </span>
      <p className="mt-4 font-display text-base font-semibold text-ivory-50">{title}</p>
      <p className="mt-1.5 max-w-sm text-[15px] leading-relaxed text-ivory-300">{description}</p>
      {cta && <div className="mt-6">{cta}</div>}
    </div>
  )
}

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE, delay: 0.08 * i },
  }),
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const { resetAccess } = useAccess()
  const [active, setActive] = useState<SectionId>('formations')
  const [filter, setFilter] = useState<FilterId>('toutes')

  const firstName = user?.first_name || 'Apprenant'

  // Données réelles, relues à chaque montage + événements storage/focus.
  const snapshot = useLearningSnapshot()
  const stats = computeStats(snapshot)
  const activity = buildActivity(snapshot)
  const filtered = snapshot.enrolled.filter((e) => matchesFilter(e, filter))

  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  // Synchronise l'item actif de la sidebar avec la section visible au scroll.
  useEffect(() => {
    const onScroll = () => {
      const ids: SectionId[] = ['formations', 'attestations', 'signets', 'activite']
      let current: SectionId = 'formations'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 160) current = id
      }
      setActive(current === 'activite' ? 'signets' : current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSelect = (id: SectionId) => {
    setActive(id)
    scrollToSection(id)
  }

  const handleLogout = () => {
    logout()
    resetAccess()
    navigate('/login')
  }

  return (
    <div className="flex min-h-[calc(100dvh-72px)]">
      {/* Sidebar desktop */}
      <aside className="sticky top-[72px] hidden h-[calc(100dvh-72px)] w-[260px] shrink-0 border-r border-night-700 bg-night-900 lg:block">
        <SidebarContent active={active} onSelect={handleSelect} onLogout={handleLogout} />
      </aside>

      <div className="min-w-0 flex-1">
        {/* Barre d'onglets mobile */}
        <div className="sticky top-[72px] z-30 -mx-0 border-b border-night-700 bg-night-900/95 backdrop-blur-md lg:hidden">
          <div className="flex items-center gap-1 overflow-x-auto px-4 py-3">
            {SPACE_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = active === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={cn(
                    'flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors',
                    isActive
                      ? 'bg-amber-400 text-night-950'
                      : 'border border-night-700 text-ivory-300 hover:text-ivory-50',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              )
            })}
            <Link
              to="/formations"
              className="flex shrink-0 items-center gap-2 rounded-full border border-night-700 px-4 py-2 text-xs font-medium text-ivory-300 hover:text-ivory-50"
            >
              <Compass className="h-3.5 w-3.5" />
              Catalogue
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex shrink-0 items-center gap-2 rounded-full border border-night-700 px-4 py-2 text-xs font-medium text-ivory-300 hover:text-signal-red"
            >
              <LogOut className="h-3.5 w-3.5" />
              Déconnexion
            </button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1000px] px-6 py-10 md:px-10 md:py-14">
          {/* Header */}
          <motion.header
            custom={0}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="label-mono text-amber-400">{today}</p>
              <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-ivory-50">
                Bonjour, <em className="font-semibold italic text-amber-400">{firstName}</em> !
              </h1>
              <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ivory-300">
                Bienvenue dans votre espace apprenant. Retrouvez vos formations, attestations et signets.
              </p>
            </div>
            <Link
              to="/formations"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-night-700 px-5 py-2.5 text-sm font-medium text-ivory-50 transition-colors hover:border-amber-400 md:self-auto"
            >
              Parcourir le catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.header>

          {/* Cartes stats — valeurs réelles recalculées */}
          <motion.div
            custom={1}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
          >
            <StatsGrid stats={stats} />
          </motion.div>

          {/* Mes formations */}
          <motion.section
            id="formations"
            custom={2}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            className="mt-12 scroll-mt-[96px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-ivory-50">
                <GraduationCap className="h-5 w-5 shrink-0 text-amber-400" />
                Mes <em className="font-semibold italic text-amber-400">formations</em>
              </h2>
              <span className="label-mono text-ivory-500">
                {snapshot.enrolled.length} formations disponibles
              </span>
            </div>
            <p className="label-mono mt-3 text-ivory-500">
              Compte démo — accès intégral aux 12 formations
            </p>

            {/* Filtres par statut */}
            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filtrer les formations">
              {FILTERS.map((f) => {
                const isActive = filter === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilter(f.id)}
                    className={cn(
                      'relative rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors',
                      isActive
                        ? 'text-night-950'
                        : 'border border-night-700 text-ivory-300 hover:text-ivory-50',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="formations-filter-pill"
                        className="absolute inset-0 rounded-full bg-amber-400"
                        transition={{ duration: 0.3, ease: EASE }}
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                )
              })}
            </div>

            <motion.div layout className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filtered.map((enrolled, i) => (
                  <FormationCard key={enrolled.formation.id} enrolled={enrolled} index={i} />
                ))}
              </AnimatePresence>
            </motion.div>
          </motion.section>

          {/* Mes attestations */}
          <motion.section
            id="attestations"
            custom={3}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            className="mt-12 scroll-mt-[96px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-ivory-50">
                <FileBadge className="h-5 w-5 shrink-0 text-amber-400" />
                Mes <em className="font-semibold italic text-amber-400">attestations</em>
              </h2>
              <span className="label-mono text-ivory-500">
                {snapshot.certificates.length} obtenue{snapshot.certificates.length > 1 ? 's' : ''}
              </span>
            </div>
            <div className="mt-5">
              <CertificatesGrid certificates={snapshot.certificates} enrolled={snapshot.enrolled} />
            </div>
          </motion.section>

          {/* Mes signets — état vide conservé */}
          <motion.section
            id="signets"
            custom={4}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            className="mt-12 scroll-mt-[96px]"
          >
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-ivory-50">
                <BookmarkPlus className="h-5 w-5 shrink-0 text-amber-400" />
                Mes signets
              </h2>
              <span className="label-mono text-ivory-500">0 enregistré</span>
            </div>
            <div className="mt-5">
              <EmptyState
                icon={Bookmark}
                title="Aucun signet enregistré."
                description="Ajoutez des formations ou articles à vos signets pour les retrouver ici."
                cta={
                  <Link
                    to="/formations"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-night-700 px-6 py-3 text-sm font-medium text-ivory-50 transition-colors hover:border-amber-400"
                  >
                    Explorer les formations
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                }
              />
            </div>
          </motion.section>

          {/* Activité récente — événements réels */}
          <motion.section
            id="activite"
            custom={5}
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            className="mt-12 scroll-mt-[96px] pb-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-ivory-50">
                <Activity className="h-5 w-5 shrink-0 text-amber-400" />
                Activité récente
              </h2>
            </div>
            <div className="mt-5">
              <ActivityList items={activity} />
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}
