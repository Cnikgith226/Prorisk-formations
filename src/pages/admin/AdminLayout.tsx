import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  Settings,
  ArrowLeft,
  Menu,
  X,
  Shield,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { path: '/admin', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
  { path: '/admin/utilisateurs', label: 'Utilisateurs', icon: Users },
  { path: '/admin/formations', label: 'Formations', icon: BookOpen },
  { path: '/admin/articles', label: 'Articles', icon: FileText },
  { path: '/admin/systeme', label: 'Système', icon: Settings },
]

/** Breadcrumbs selon la route active. */
function useBreadcrumbs() {
  const { pathname } = useLocation()
  const segments = pathname.replace('/admin', '').split('/').filter(Boolean)
  const crumbs = [{ label: 'Admin', path: '/admin' }]
  if (segments[0]) {
    const item = NAV_ITEMS.find(n => n.path === `/admin/${segments[0]}`)
    crumbs.push({ label: item?.label || segments[0], path: `/admin/${segments[0]}` })
  }
  return crumbs
}

export default function AdminLayout() {
  const location = useLocation()
  const breadcrumbs = useBreadcrumbs()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-night-950">
      {/* Sidebar desktop */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-night-800 lg:bg-night-900">
        <SidebarContent currentPath={location.pathname} />
      </aside>

      {/* Sidebar mobile (overlay) */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-night-950/80 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-night-900 lg:hidden"
            >
              <SidebarContent currentPath={location.pathname} onNav={() => setSidebarOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Contenu principal */}
      <div className="flex flex-1 flex-col">
        {/* Barre du haut */}
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-night-800 bg-night-900/95 px-4 backdrop-blur lg:px-8">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden"
          >
            <Menu className="h-5 w-5 text-ivory-300" />
          </button>

          {/* Breadcrumbs */}
          <nav className="flex items-center gap-1.5 text-sm">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.path} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-ivory-500">/</span>}
                {i < breadcrumbs.length - 1 ? (
                  <Link to={crumb.path} className="text-ivory-500 transition-colors hover:text-ivory-300">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-ivory-50">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>

          <div className="ml-auto">
            <Link
              to="/"
              className="flex items-center gap-1.5 rounded-lg border border-night-700 px-3 py-1.5 text-xs font-medium text-ivory-300 transition-colors hover:border-amber-400/40 hover:text-amber-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
          </div>
        </header>

        {/* Contenu de la page */}
        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function SidebarContent({ currentPath, onNav }: { currentPath: string; onNav?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      {/* Logo + titre */}
      <div className="flex h-14 items-center gap-3 border-b border-night-800 px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400">
          <Shield className="h-4 w-4 text-night-950" />
        </div>
        <div>
          <span className="font-display text-sm font-bold text-ivory-50">ProRisk</span>
          <span className="ml-1 font-mono text-[10px] uppercase tracking-wider text-amber-400">Admin</span>
        </div>
        <button type="button" onClick={onNav} className="ml-auto lg:hidden">
          <X className="h-5 w-5 text-ivory-500" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {NAV_ITEMS.map(item => {
          const Icon = item.icon
          const isActive = item.end
            ? currentPath === item.path
            : currentPath.startsWith(item.path)

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onNav}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-night-800 text-ivory-50'
                  : 'text-ivory-300 hover:bg-night-800/60 hover:text-ivory-50',
              )}
            >
              <Icon className={cn('h-4 w-4', isActive ? 'text-amber-400' : 'text-ivory-500')} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Footer sidebar */}
      <div className="border-t border-night-800 p-4">
        <p className="font-mono text-[10px] uppercase tracking-wider text-ivory-500">
          ProRisk Formations
        </p>
        <p className="mt-0.5 text-xs text-ivory-500">
          Panneau d'administration
        </p>
      </div>
    </div>
  )
}
