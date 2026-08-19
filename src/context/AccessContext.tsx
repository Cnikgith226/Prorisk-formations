import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

type AccessState = {
  subscription: 'monthly' | 'annual' | null
  purchasedFormations: string[]
}

type AccessContextType = {
  state: AccessState
  hasSubscription: () => boolean
  hasFormationAccess: (formationKey: string) => boolean
  grantFormationAccess: (formationKey: string) => void
  grantSubscription: (type: 'monthly' | 'annual') => void
  resetAccess: () => void
}

const STORAGE_KEY = 'prorisk_access'

const defaultState: AccessState = {
  subscription: null,
  purchasedFormations: [],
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
        grantFormationAccess,
        grantSubscription,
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
