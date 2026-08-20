import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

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

  useEffect(() => {
    saveState(state)
  }, [state])

  const hasSubscription = () => state.subscription !== null

  const hasFormationAccess = (formationKey: string) => {
    if (state.subscription !== null) return true
    return state.purchasedFormations.includes(formationKey)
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
