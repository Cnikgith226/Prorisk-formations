import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import { useAuth } from './AuthContext'

type AccessState = {
  subscription: 'monthly' | 'annual' | null
  purchasedFormations: string[]
  pass24hExpiry: number | null // timestamp in ms
  unlockedArticles: string[] // article slugs unlocked via pass 24h
}

type AccessContextType = {
  state: AccessState
  hasSubscription: () => boolean
  hasFormationAccess: (formationKey: string) => boolean
  hasArticleAccess: (article: { thematic: string; isPremium: boolean }) => boolean
  grantFormationAccess: (formationKey: string) => void
  grantSubscription: (type: 'monthly' | 'annual') => void
  grantAllAccess: () => void
  grantPass24h: () => void
  hasActivePass24h: () => boolean
  resetAccess: () => void
  syncFromApi: () => Promise<void>
}

const STORAGE_KEY = 'prorisk_access'

const defaultState: AccessState = {
  subscription: null,
  purchasedFormations: [],
  pass24hExpiry: null,
  unlockedArticles: [],
}

const AccessContext = createContext<AccessContextType | null>(null)

function loadState(): AccessState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState
    const parsed = JSON.parse(raw)
    return {
      subscription: parsed.subscription ?? null,
      purchasedFormations: parsed.purchasedFormations ?? [],
      pass24hExpiry: parsed.pass24hExpiry ?? null,
      unlockedArticles: parsed.unlockedArticles ?? [],
    }
  } catch {
    return defaultState
  }
}

function saveState(state: AccessState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // localStorage unavailable
  }
}

export function AccessProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AccessState>(loadState)
  const { token } = useAuth()

  useEffect(() => {
    saveState(state)
  }, [state])

  // Sync access from API when authenticated, reset on logout
  useEffect(() => {
    if (!token) {
      // User logged out — reset local access state
      setState(defaultState)
      return
    }
    fetch('/api/access', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return
        const formations: string[] = data.purchasedFormations || data.formations || []
        const subActive = data.subscription?.active === true
        const sub = subActive
          ? (data.subscription.type === 'annual' || data.subscription.plan === 'annual' ? 'annual' as const : 'monthly' as const)
          : null
        const pass24h = data.pass24h?.active && data.pass24h?.expiresAt
          ? new Date(data.pass24h.expiresAt).getTime()
          : data.pass24h?.active && data.pass24h?.expires_at
            ? new Date(data.pass24h.expires_at).getTime()
            : null
        setState({
          subscription: sub,
          purchasedFormations: formations,
          pass24hExpiry: pass24h,
          unlockedArticles: [],
        })
      })
      .catch(() => {})
  }, [token])

  const hasSubscription = () => state.subscription !== null

  const hasFormationAccess = (formationKey: string) => {
    // Abonnement actif → accès à tout
    if (state.subscription !== null) return true
    // Formation achetée à l'unité
    if (state.purchasedFormations.includes(formationKey)) return true
    // Pass 24h actif → accès à tout
    if (hasActivePass24h()) return true
    return false
  }

  const hasActivePass24h = () => {
    if (!state.pass24hExpiry) return false
    return Date.now() < state.pass24hExpiry
  }

  const hasArticleAccess = (article: { thematic: string; isPremium: boolean }) => {
    // Free articles are always accessible
    if (!article.isPremium) return true
    
    // Check subscription
    if (state.subscription !== null) return true
    
    // Check formation purchase (same thematic)
    const formationKeys = [
      `${article.thematic}-essentiel`,
      `${article.thematic}-complet`,
      `${article.thematic}-premium`,
    ]
    if (formationKeys.some(key => state.purchasedFormations.includes(key))) return true
    
    // Check active pass 24h
    if (hasActivePass24h()) return true
    
    return false
  }

  const grantFormationAccess = (formationKey: string) => {
    setState((prev) => ({
      ...prev,
      purchasedFormations: prev.purchasedFormations.includes(formationKey)
        ? prev.purchasedFormations
        : [...prev.purchasedFormations, formationKey],
    }))
  }

  const grantSubscription = (type: 'monthly' | 'annual') => {
    setState((prev) => ({ ...prev, subscription: type }))
  }

  const grantAllAccess = () => {
    setState((prev) => ({ ...prev, subscription: 'annual' }))
  }

  const grantPass24h = () => {
    const expiry = Date.now() + 24 * 60 * 60 * 1000 // 24 hours from now
    setState((prev) => ({ ...prev, pass24hExpiry: expiry }))
  }

  const resetAccess = () => {
    setState(defaultState)
    localStorage.removeItem(STORAGE_KEY)
  }

  const syncFromApi = async () => {
    if (!token) return
    try {
      const res = await fetch('/api/access', {
        headers: { Authorization: `Bearer ${token}` },
      })
      if (!res.ok) return
      const data = await res.json()
      const formations: string[] = data.purchasedFormations || data.formations || []
      const subActive = data.subscription?.active === true
      const sub = subActive
        ? (data.subscription.type === 'annual' || data.subscription.plan === 'annual' ? 'annual' as const : 'monthly' as const)
        : null
      const pass24h = data.pass24h?.active && data.pass24h?.expiresAt
        ? new Date(data.pass24h.expiresAt).getTime()
        : data.pass24h?.active && data.pass24h?.expires_at
          ? new Date(data.pass24h.expires_at).getTime()
          : null
      setState({
        subscription: sub,
        purchasedFormations: formations,
        pass24hExpiry: pass24h,
        unlockedArticles: [],
      })
    } catch {
      // silent
    }
  }

  return (
    <AccessContext.Provider
      value={{
        state,
        hasSubscription,
        hasFormationAccess,
        hasArticleAccess,
        grantFormationAccess,
        grantSubscription,
        grantAllAccess,
        grantPass24h,
        hasActivePass24h,
        resetAccess,
        syncFromApi,
      }}
    >
      {children}
    </AccessContext.Provider>
  )
}

export function useAccess() {
  const ctx = useContext(AccessContext)
  if (!ctx) throw new Error('useAccess must be used within AccessProvider')
  return ctx
}
