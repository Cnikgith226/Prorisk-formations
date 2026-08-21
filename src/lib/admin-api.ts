/**
 * Service API admin — fonctions d'appel aux routes /api/admin/*
 * Gère automatiquement le token JWT et les erreurs d'authentification.
 */

const API_BASE = '/api'

function getAuthHeaders(): Record<string, string> {
  const token = localStorage.getItem('prorisk_token')
  return token ? { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' }
}

async function apiFetch<T = any>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: { ...getAuthHeaders(), ...(options?.headers || {}) },
  })

  if (res.status === 401 || res.status === 403) {
    throw new Error('Session expirée ou accès non autorisé')
  }

  const data = await res.json()
  if (!res.ok) {
    throw new Error(data.error || 'Erreur serveur')
  }
  return data as T
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface AdminDashboardData {
  stats: {
    total_users: number
    total_purchases: number
    total_revenue: number
    newsletter_subscribers: number
    total_articles: number
    active_users: number
  }
  recent_purchases: {
    id: string
    user_email: string
    amount: number
    status: string
    type: string
    item_key: string
    created_at: string
  }[]
  recent_users: {
    id: string
    email: string
    first_name: string | null
    last_name: string | null
    role: string
    created_at: string
  }[]
  api_alerts: string[]
}

export interface AdminUser {
  id: string
  email: string
  first_name: string | null
  last_name: string | null
  role: string
  expires_at: string | null
  is_active?: boolean
  created_at: string
}

export interface UsersListResponse {
  users: AdminUser[]
  total: number
  page: number
  totalPages: number
}

export interface UsersListParams {
  page?: number
  limit?: number
  search?: string
  role?: string
  status?: string
}

export interface Purchase {
  id: string
  item_key: string
  type: string
  amount: number | null
  status: string
  stripe_session_id: string | null
  created_at: string
  completed_at: string | null
  expires_at: string | null
}

// ---------------------------------------------------------------------------
// Dashboard
// ---------------------------------------------------------------------------

export function getDashboard(): Promise<AdminDashboardData> {
  return apiFetch('/admin/dashboard')
}

// ---------------------------------------------------------------------------
// Utilisateurs
// ---------------------------------------------------------------------------

export function getUsers(params: UsersListParams = {}): Promise<UsersListResponse> {
  const searchParams = new URLSearchParams()
  if (params.page) searchParams.set('page', String(params.page))
  if (params.limit) searchParams.set('limit', String(params.limit))
  if (params.search) searchParams.set('search', params.search)
  if (params.role) searchParams.set('role', params.role)
  if (params.status) searchParams.set('status', params.status)

  const qs = searchParams.toString()
  return apiFetch(`/admin/users${qs ? `?${qs}` : ''}`)
}

export function createUser(data: {
  email: string
  password: string
  first_name?: string
  last_name?: string
  role?: string
  expires_at?: string
}): Promise<AdminUser> {
  return apiFetch('/admin/users', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function updateUser(id: string, data: {
  first_name?: string
  last_name?: string
  role?: string
  expires_at?: string | null
  is_active?: boolean
}): Promise<AdminUser> {
  return apiFetch(`/admin/users/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function deleteUser(id: string): Promise<{ success: boolean }> {
  return apiFetch(`/admin/users/${id}`, { method: 'DELETE' })
}

export function extendUser(id: string, data: { days?: number; expires_at?: string }): Promise<AdminUser> {
  return apiFetch(`/admin/users/${id}/extend`, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function getUserPurchases(id: string): Promise<{ purchases: Purchase[] }> {
  return apiFetch(`/admin/users/${id}/purchases`)
}

// ---------------------------------------------------------------------------
// Statut système
// ---------------------------------------------------------------------------

export interface SystemStatus {
  apis: {
    tidb: { status: string; latency_ms?: number; message?: string }
    stripe: { status: string; message?: string }
    zoho_smtp: { status: string; message?: string }
  }
  server_uptime: number
  timestamp: string
}

export function getSystemStatus(): Promise<SystemStatus> {
  return apiFetch('/admin/status')
}

// ---------------------------------------------------------------------------
// Formations & Slides
// ---------------------------------------------------------------------------

export interface AdminFormation {
  key: string
  title: string
  description: string
  thematique: string
  niveau: string
  duree: string
  prix: number
  accesJours: number
  customSlidesCount: number
}

export interface FormationSlide {
  index: number
  title: string
  content: string
  image_url: string | null
  is_custom: boolean
}

export interface FormationSlidesResponse {
  formation_key: string
  slides: FormationSlide[]
}

/** Liste des 12 formations (4 thématiques × 3 niveaux) */
export function getFormations(): Promise<{ formations: AdminFormation[] }> {
  return apiFetch('/admin/formations')
}

/** Récupère les slides d'une formation (merge BDD + défaut) */
export function getFormationSlides(key: string): Promise<FormationSlidesResponse> {
  return apiFetch(`/admin/formations/${key}/slides`)
}

/** Met à jour une slide spécifique */
export function updateSlide(key: string, index: number, data: { title?: string; content?: string; image_url?: string }): Promise<FormationSlide> {
  return apiFetch(`/admin/formations/${key}/slides/${index}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

/** Réinitialise toutes les slides d'une formation à leur version par défaut */
export function resetFormationSlides(key: string): Promise<{ success: boolean; message: string }> {
  return apiFetch(`/admin/formations/${key}/slides/reset`, {
    method: 'POST',
  })
}

// ---------------------------------------------------------------------------
// Articles
// ---------------------------------------------------------------------------

export interface AdminArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  image_url: string | null
  category: string | null
  tags: string[] | null
  is_premium: boolean
  reading_time: number
  published: boolean
  created_at: string
  updated_at: string
}

/** Récupère tous les articles (admin) — le backend retourne { articles: [...] } */
export async function getArticles(): Promise<AdminArticle[]> {
  const data = await apiFetch<{ articles: AdminArticle[] }>('/admin/articles')
  return data.articles || []
}

/** Crée un nouvel article */
export function createArticle(data: {
  slug: string
  title: string
  excerpt?: string
  content?: string
  image_url?: string
  category?: string
  tags?: string[]
  is_premium?: boolean
  reading_time?: number
  published?: boolean
}): Promise<AdminArticle> {
  return apiFetch('/admin/articles', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

/** Met à jour un article */
export function updateArticle(id: string, data: Partial<Omit<AdminArticle, 'id' | 'created_at'>>): Promise<AdminArticle> {
  return apiFetch(`/admin/articles/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

/** Supprime un article */
export function deleteArticle(id: string): Promise<{ success: boolean }> {
  return apiFetch(`/admin/articles/${id}`, { method: 'DELETE' })
}

// ---------------------------------------------------------------------------
// Articles publics (site)
// ---------------------------------------------------------------------------

export interface PublicArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  image_url: string | null
  category: string | null
  thematic: string | null
  tags: string[] | null
  is_premium: boolean
  reading_time: number
  created_at: string
}

export interface PublicArticleDetail extends PublicArticle {
  content: string
}

export interface PublicArticlesResponse {
  articles: PublicArticle[]
  total: number
  page: number
  totalPages: number
}

/** Récupère les articles publics (paginé, filtrable) */
export function getPublicArticles(params?: {
  page?: number
  limit?: number
  category?: string
  search?: string
  premium?: 'true' | 'false'
}): Promise<PublicArticlesResponse> {
  const query = new URLSearchParams()
  if (params?.page) query.set('page', String(params.page))
  if (params?.limit) query.set('limit', String(params.limit))
  if (params?.category) query.set('category', params.category)
  if (params?.search) query.set('search', params.search)
  if (params?.premium) query.set('premium', params.premium)
  const qs = query.toString()
  return apiFetch(`/articles${qs ? `?${qs}` : ''}`)
}

/** Récupère un article public par son slug */
export function getPublicArticle(slug: string): Promise<PublicArticleDetail> {
  return apiFetch(`/articles/${slug}`)
}

// ---------------------------------------------------------------------------
// Système (suite)
// ---------------------------------------------------------------------------

export interface ScrapeLog {
  id: string
  task_type: string
  status: 'running' | 'success' | 'error'
  items_count: number | null
  error: string | null
  started_at: string
  completed_at: string | null
}

export interface ScheduledTask {
  id: string
  task_type: string
  frequency: 'daily' | 'weekly' | 'disabled'
  enabled: boolean
  config: Record<string, unknown> | null
  next_run: string | null
  created_at: string
  updated_at: string
}

/** Lance le scraping manuellement */
export function runScrape(): Promise<{ success: boolean; log_id: string }> {
  return apiFetch('/admin/scrape/run', { method: 'POST' })
}

/** Planifie une tâche de scraping */
export function scheduleScrape(data: {
  task_type: string
  frequency: 'daily' | 'weekly' | 'disabled'
  enabled: boolean
  config?: Record<string, unknown>
}): Promise<ScheduledTask> {
  return apiFetch('/admin/scrape/schedule', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

/** Récupère les logs de scraping */
export async function getScrapeLogs(): Promise<ScrapeLog[]> {
  const data = await apiFetch<{ logs: ScrapeLog[] }>('/admin/scrape/logs')
  return data.logs ?? []
}

/** Rafraîchit les avis Google */
export function refreshReviews(): Promise<{ success: boolean; message: string; reviews_count: number }> {
  return apiFetch('/admin/refresh-reviews', { method: 'POST' })
}

/** Récupère les tâches planifiées */
export async function getScheduledTasks(): Promise<ScheduledTask[]> {
  const data = await apiFetch<{ tasks: ScheduledTask[] }>('/admin/scheduled-tasks')
  return data.tasks ?? []
}
