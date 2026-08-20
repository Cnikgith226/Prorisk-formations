import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowRight, LogIn } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/context/AuthContext'

const NAV_LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/formations', label: 'Nos Formations' },
  { to: '/pricing', label: 'Tarifs' },
  { to: '/a-propos', label: 'À Propos' },
  { to: '/ressources', label: 'Ressources' },
  { to: '/contact', label: 'Contact' },
]

export const NAV_HEIGHT = 72

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { user } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Pages à fond clair : la navbar reste dans son état « scrollé » (lisibilité des liens ivory)
  const LIGHT_ROUTES = ['/mentions-legales', '/cgv', '/confidentialite']
  const solid = scrolled || LIGHT_ROUTES.some((r) => location.pathname.startsWith(r))

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 h-[72px] transition-all duration-300',
          solid
            ? 'border-b border-night-700 bg-night-950/85 backdrop-blur-[16px]'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <div className="container-site flex h-full items-center justify-between gap-6">
          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="ProRisk Formations — Accueil">
            <img src="/logo.svg" alt="" className="h-9 w-9" />
            <span className="font-display text-lg font-bold tracking-tight text-ivory-50">
              ProRisk <span className="text-amber-400">Formations</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'group relative py-2 text-sm font-medium transition-colors',
                    isActive ? 'text-ivory-50' : 'text-ivory-300 hover:text-ivory-50',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute -left-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-amber-400" />
                    )}
                    {link.label}
                    <span
                      className={cn(
                        'absolute bottom-0 left-0 h-px bg-amber-400 transition-all duration-300',
                        isActive ? 'w-full' : 'w-0 group-hover:w-full',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
              className="rounded-xl border border-night-700 px-5 py-2.5 text-sm font-medium text-ivory-50 transition-colors hover:border-amber-400"
            >
              Se connecter
            </Link>
            <Link
              to="/formations"
              className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-night-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300"
            >
              Nos formations
            </Link>
          </div>

          {/* Mobile login button + burger */}
          <div className="flex items-center gap-2 lg:hidden">
            {!user ? (
              <Link
                to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
                className="flex h-11 items-center gap-2 rounded-xl border border-night-700 px-4 text-sm font-medium text-ivory-50 transition-colors hover:border-amber-400"
                aria-label="Se connecter"
              >
                <LogIn className="h-4 w-4" />
                <span className="hidden sm:inline">Connexion</span>
              </Link>
            ) : (
              <Link
                to="/dashboard"
                className="flex h-11 items-center gap-2 rounded-xl border border-night-700 px-4 text-sm font-medium text-ivory-50 transition-colors hover:border-amber-400"
                aria-label="Mon compte"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-night-950">
                  {user.email?.charAt(0).toUpperCase() || 'U'}
                </span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-night-700 text-ivory-50"
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-night-950 lg:hidden"
          >
            <div className="hatch-bg pointer-events-none absolute inset-x-0 top-0 h-16 opacity-60" />
            <nav
              className="flex flex-1 flex-col justify-center gap-2 px-8 pt-[72px]"
              aria-label="Navigation mobile"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-4 py-3 font-display text-[32px] font-bold tracking-tight',
                        isActive ? 'text-amber-400' : 'text-ivory-50',
                      )
                    }
                  >
                    <span className="label-mono text-ivory-500">0{i + 1}</span>
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.45 }}
              className="flex flex-col gap-3 border-t border-night-700 p-8"
            >
              <Link
                to="/formations"
                className="flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-4 font-semibold text-night-950"
              >
                Découvrir nos formations <ArrowRight className="h-4 w-4" />
              </Link>
              {!user ? (
                <Link
                  to={`/login?redirect=${encodeURIComponent(location.pathname)}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-night-700 px-6 py-4 font-medium text-ivory-50"
                >
                  <LogIn className="h-4 w-4" />
                  Se connecter
                </Link>
              ) : (
                <Link
                  to="/dashboard"
                  className="flex items-center justify-center gap-2 rounded-xl border border-night-700 px-6 py-4 font-medium text-ivory-50"
                >
                  Mon tableau de bord
                </Link>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
