import { Navigate } from 'react-router'
import { useAuth } from '@/context/AuthContext'
import type { ReactNode } from 'react'

/**
 * Composant de protection des routes admin.
 * - Si non connecté → redirige vers /login
 * - Si connecté mais pas admin → redirige vers /
 * - Si admin → affiche les routes enfants
 */
export default function AdminRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()

  // Pendant le chargement de l'auth, afficher un spinner
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0B1524]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#F5A623] border-t-transparent" />
      </div>
    )
  }

  // Si pas connecté, rediriger vers login
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Si connecté mais pas admin, rediriger vers l'accueil
  if (user.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  // Admin authentifié : afficher les routes enfants
  return <>{children}</>
}
