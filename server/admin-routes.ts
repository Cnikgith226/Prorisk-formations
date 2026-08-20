import { Router, Response } from 'express'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import { query, queryOne } from './db.js'
import { AuthRequest, verifyToken } from './middleware/auth.js'
import { requireAdmin } from './middleware/admin.js'

// ---------------------------------------------------------------------------
// Métadonnées des 12 formations (4 thématiques × 3 niveaux)
// ---------------------------------------------------------------------------

interface FormationMeta {
  key: string
  title: string
  description: string
  thematique: string
  niveau: string
  duree: string
  prix: number
  accesJours: number
}

const FORMATIONS: FormationMeta[] = [
  // Plomb
  { key: 'plomb-essentiel', title: 'Risques Plomb — Essentiel', description: 'Réglementation et protections de base', thematique: 'plomb', niveau: 'essentiel', duree: '2h', prix: 39, accesJours: 10 },
  { key: 'plomb-complet', title: 'Risques Plomb — Complet', description: 'Diagnostic et interventions terrain', thematique: 'plomb', niveau: 'complet', duree: '4h', prix: 69, accesJours: 20 },
  { key: 'plomb-premium', title: 'Risques Plomb — Premium', description: 'Expertise confinement et empoussièrement', thematique: 'plomb', niveau: 'premium', duree: '6h', prix: 99, accesJours: 30 },
  // Amiante
  { key: 'amiante-essentiel', title: 'Risques Amiante — Essentiel', description: 'Repérage et réglementation amiante', thematique: 'amiante', niveau: 'essentiel', duree: '2h', prix: 39, accesJours: 10 },
  { key: 'amiante-complet', title: 'Risques Amiante — Complet', description: 'Procédures SS3/SS4 et diagnostic', thematique: 'amiante', niveau: 'complet', duree: '4h', prix: 69, accesJours: 20 },
  { key: 'amiante-premium', title: 'Risques Amiante — Premium', description: 'Expertise retrait et confinement', thematique: 'amiante', niveau: 'premium', duree: '6h', prix: 99, accesJours: 30 },
  // Silice
  { key: 'silice-essentiel', title: 'Silice Cristalline — Essentiel', description: 'VLEP et protections de base', thematique: 'silice', niveau: 'essentiel', duree: '2h', prix: 39, accesJours: 10 },
  { key: 'silice-complet', title: 'Silice Cristalline — Complet', description: 'Techniques à faible émission', thematique: 'silice', niveau: 'complet', duree: '4h', prix: 69, accesJours: 20 },
  { key: 'silice-premium', title: 'Silice Cristalline — Premium', description: 'Captage à la source et expertise VLEP', thematique: 'silice', niveau: 'premium', duree: '6h', prix: 99, accesJours: 30 },
  // Curage
  { key: 'curage-essentiel', title: 'Curage & Démolition — Essentiel', description: 'Préparation et sécurité de base', thematique: 'curage', niveau: 'essentiel', duree: '2h', prix: 39, accesJours: 10 },
  { key: 'curage-complet', title: 'Curage & Démolition — Complet', description: 'Démolition et gestion des déchets', thematique: 'curage', niveau: 'complet', duree: '4h', prix: 69, accesJours: 20 },
  { key: 'curage-premium', title: 'Curage & Démolition — Premium', description: 'Économie circulaire et réemploi', thematique: 'curage', niveau: 'premium', duree: '6h', prix: 99, accesJours: 30 },
]

// ---------------------------------------------------------------------------
// Router admin (protégé par requireAdmin)
// ---------------------------------------------------------------------------

const adminRouter = Router()

// Toutes les routes admin nécessitent auth + rôle admin
adminRouter.use(verifyToken, requireAdmin)

// =========================================================================
// 2.1 Routes Utilisateurs
// =========================================================================

// GET /api/admin/users — Liste paginée des utilisateurs
adminRouter.get('/users', async (req: AuthRequest, res: Response) => {
  try {
    const page = Math.max(1, parseInt(req.query.page as string) || 1)
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || 20))
    const offset = (page - 1) * limit
    const search = (req.query.search as string) || ''
    const role = (req.query.role as string) || ''
    const status = (req.query.status as string) || ''

    // Construction du WHERE dynamique
    const conditions: string[] = []
    const params: any[] = []

    if (search) {
      conditions.push('(email LIKE ? OR first_name LIKE ? OR last_name LIKE ?)')
      const s = `%${search}%`
      params.push(s, s, s)
    }
    if (role) {
      conditions.push('role = ?')
      params.push(role)
    }
    if (status === 'actif') {
      conditions.push('(expires_at IS NULL OR expires_at > NOW())')
    } else if (status === 'expiré') {
      conditions.push('expires_at IS NOT NULL AND expires_at <= NOW()')
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

    // Compter le total
    const countResult = await queryOne<{ total: number }>(
      `SELECT COUNT(*) as total FROM users ${whereClause}`,
      params
    )
    const total = countResult?.total ?? 0

    // Récupérer les utilisateurs avec pagination
    // TiDB requiert des entiers pour LIMIT/OFFSET (pas de paramètres préparés)
    const users = await query<any>(
      `SELECT id, email, first_name, last_name, role, created_at, expires_at,
              CASE WHEN expires_at IS NULL OR expires_at > NOW() THEN true ELSE false END as is_active
       FROM users ${whereClause}
       ORDER BY created_at DESC
       LIMIT ${limit} OFFSET ${offset}`,
      params
    )

    res.json({
      users,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[admin] users list error:', message)
    res.status(500).json({ error: 'Erreur serveur', details: message })
  }
})

// POST /api/admin/users — Créer un utilisateur
adminRouter.post('/users', async (req: AuthRequest, res: Response) => {
  try {
    const { email, password, first_name, last_name, role, expires_at } = req.body as {
      email?: string; password?: string; first_name?: string; last_name?: string;
      role?: string; expires_at?: string
    }

    // Validations
    if (!email || !email.includes('@')) {
      return res.status(400).json({ error: 'Email valide requis' })
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ error: 'Mot de passe requis (min 6 caractères)' })
    }
    if (role && !['user', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Rôle invalide (user ou admin)' })
    }

    // Vérifier unicité email
    const existing = await queryOne('SELECT id FROM users WHERE email = ?', [email])
    if (existing) {
      return res.status(409).json({ error: 'Email déjà utilisé' })
    }

    const id = uuidv4()
    const password_hash = await bcrypt.hash(password, 10)
    const userRole = role || 'user'

    await query(
      'INSERT INTO users (id, email, password_hash, first_name, last_name, role, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, email, password_hash, first_name || null, last_name || null, userRole, expires_at || null]
    )

    // Retourner l'utilisateur sans le mot de passe
    const user = await queryOne<any>(
      'SELECT id, email, first_name, last_name, role, expires_at, created_at FROM users WHERE id = ?',
      [id]
    )

    res.status(201).json(user)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] create user error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// PUT /api/admin/users/:id — Modifier un utilisateur
adminRouter.put('/users/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const { first_name, last_name, role, expires_at, is_active } = req.body as {
      first_name?: string; last_name?: string; role?: string;
      expires_at?: string | null; is_active?: boolean
    }

    // Vérifier que l'utilisateur existe
    const existing = await queryOne<any>('SELECT id FROM users WHERE id = ?', [id])
    if (!existing) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' })
    }

    // Construire la mise à jour dynamique
    const updates: string[] = []
    const params: any[] = []

    if (first_name !== undefined) { updates.push('first_name = ?'); params.push(first_name) }
    if (last_name !== undefined) { updates.push('last_name = ?'); params.push(last_name) }
    if (role !== undefined) {
      if (!['user', 'admin'].includes(role)) {
        return res.status(400).json({ error: 'Rôle invalide' })
      }
      updates.push('role = ?')
      params.push(role)
    }
    if (expires_at !== undefined) {
      updates.push('expires_at = ?')
      params.push(expires_at)
    }
    // is_active = false → mettre expires_at dans le passé
    if (is_active === false) {
      updates.push('expires_at = ?')
      params.push(new Date('2000-01-01'))
    } else if (is_active === true) {
      updates.push('expires_at = NULL')
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'Aucun champ à modifier' })
    }

    params.push(id)
    await query(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, params)

    const user = await queryOne<any>(
      'SELECT id, email, first_name, last_name, role, expires_at, created_at FROM users WHERE id = ?',
      [id]
    )

    res.json(user)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] update user error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// DELETE /api/admin/users/:id — Supprimer un utilisateur
adminRouter.delete('/users/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params

    // Empêcher la suppression du compte admin par défaut
    const user = await queryOne<any>('SELECT email FROM users WHERE id = ?', [id])
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' })
    }
    if (user.email === 'contact@prorisk-formations.com') {
      return res.status(403).json({ error: 'Impossible de supprimer le compte administrateur principal' })
    }

    // Supprimer les achats associés d'abord
    await query('DELETE FROM purchases WHERE user_id = ?', [id])
    await query('DELETE FROM users WHERE id = ?', [id])

    res.json({ success: true })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] delete user error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// POST /api/admin/users/:id/extend — Prolonger l'accès d'un utilisateur
adminRouter.post('/users/:id/extend', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params
    const { days, expires_at } = req.body as { days?: number; expires_at?: string }

    const user = await queryOne<any>('SELECT id, expires_at FROM users WHERE id = ?', [id])
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' })
    }

    let newExpiry: Date

    if (expires_at) {
      // Date explicite
      newExpiry = new Date(expires_at)
    } else if (days && days > 0) {
      // Ajouter X jours à partir de la date d'expiration actuelle (ou maintenant si expiré)
      const base = user.expires_at && new Date(user.expires_at) > new Date()
        ? new Date(user.expires_at)
        : new Date()
      newExpiry = new Date(base.getTime() + days * 24 * 60 * 60 * 1000)
    } else {
      return res.status(400).json({ error: 'Fournir days (nombre) ou expires_at (date ISO)' })
    }

    await query('UPDATE users SET expires_at = ? WHERE id = ?', [newExpiry, id])

    const updated = await queryOne<any>(
      'SELECT id, email, first_name, last_name, role, expires_at, created_at FROM users WHERE id = ?',
      [id]
    )

    res.json(updated)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] extend user error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// GET /api/admin/users/:id/purchases — Achats d'un utilisateur
adminRouter.get('/users/:id/purchases', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params

    const purchases = await query<any>(
      `SELECT id, item_key, type, amount, status, stripe_session_id, created_at, completed_at, expires_at
       FROM purchases WHERE user_id = ?
       ORDER BY created_at DESC`,
      [id]
    )

    res.json({ purchases })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] user purchases error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// =========================================================================
// 2.2 Routes Formations / Slides
// =========================================================================

// GET /api/admin/formations — Liste des 12 formations
adminRouter.get('/formations', async (_req: AuthRequest, res: Response) => {
  try {
    // Compter les slides personnalisées par formation
    const customSlides = await query<any>(
      'SELECT formation_key, COUNT(*) as count FROM formation_slides GROUP BY formation_key'
    )
    const slideCountMap: Record<string, number> = {}
    for (const row of customSlides) {
      slideCountMap[row.formation_key] = row.count
    }

    const formations = FORMATIONS.map(f => ({
      key: f.key,
      title: f.title,
      description: f.description,
      thematique: f.thematique,
      niveau: f.niveau,
      duree: f.duree,
      prix: f.prix,
      accesJours: f.accesJours,
      customSlidesCount: slideCountMap[f.key] || 0,
    }))

    res.json({ formations })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] formations list error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// GET /api/admin/formations/:key/slides — Slides d'une formation (merge BDD + défaut)
adminRouter.get('/formations/:key/slides', async (req: AuthRequest, res: Response) => {
  try {
    const { key } = req.params
    const formation = FORMATIONS.find(f => f.key === key)
    if (!formation) {
      return res.status(404).json({ error: 'Formation non trouvée' })
    }

    // Récupérer les slides personnalisées depuis la BDD
    const dbSlides = await query<any>(
      'SELECT slide_index, title, content, image_url FROM formation_slides WHERE formation_key = ? ORDER BY slide_index',
      [key]
    )

    const dbSlideMap: Record<number, any> = {}
    for (const s of dbSlides) {
      dbSlideMap[s.slide_index] = s
    }

    // Si des slides personnalisées existent en BDD, les utiliser
    if (dbSlides.length > 0) {
      const slides = dbSlides.map((s: any) => ({
        index: s.slide_index,
        title: s.title ?? '',
        content: s.content ?? '',
        image_url: s.image_url ?? null,
        is_custom: true,
      }))
      return res.json({ formation_key: key, slides })
    }

    // Sinon, utiliser les slides par défaut
    const defaultSlides = DEFAULT_SLIDES[key] || []
    const slides = defaultSlides.map((s, index) => ({
      index,
      title: s.title ?? '',
      content: s.content ?? '',
      image_url: s.image_url ?? null,
      is_custom: false,
    }))

    res.json({ formation_key: key, slides })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] formation slides error:', message)
    res.status(500).json({ error: 'Erreur serveur', details: message })
  }
})

// PUT /api/admin/formations/:key/slides/:index — Upsert d'une slide
adminRouter.put('/formations/:key/slides/:index', async (req: AuthRequest, res: Response) => {
  try {
    const { key, index } = req.params
    const slideIndex = parseInt(index)
    if (isNaN(slideIndex) || slideIndex < 0) {
      return res.status(400).json({ error: 'Index de slide invalide' })
    }

    const formation = FORMATIONS.find(f => f.key === key)
    if (!formation) {
      return res.status(404).json({ error: 'Formation non trouvée' })
    }

    const { title, content, image_url } = req.body as {
      title?: string; content?: string; image_url?: string
    }

    const id = uuidv4()

    // Upsert : INSERT ... ON DUPLICATE KEY UPDATE
    await query(
      `INSERT INTO formation_slides (id, formation_key, slide_index, title, content, image_url)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title = VALUES(title), content = VALUES(content), image_url = VALUES(image_url)`,
      [id, key, slideIndex, title || null, content || null, image_url || null]
    )

    const slide = await queryOne<any>(
      'SELECT slide_index, title, content, image_url, updated_at FROM formation_slides WHERE formation_key = ? AND slide_index = ?',
      [key, slideIndex]
    )

    res.json({
      index: slide.slide_index,
      title: slide.title ?? '',
      content: slide.content ?? '',
      image_url: slide.image_url ?? null,
      is_custom: true,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] upsert slide error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// POST /api/admin/formations/:key/slides/reset — Réinitialiser les slides
adminRouter.post('/formations/:key/slides/reset', async (req: AuthRequest, res: Response) => {
  try {
    const { key } = req.params

    const formation = FORMATIONS.find(f => f.key === key)
    if (!formation) {
      return res.status(404).json({ error: 'Formation non trouvée' })
    }

    await query('DELETE FROM formation_slides WHERE formation_key = ?', [key])

    res.json({ success: true, message: 'Slides réinitialisés' })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] reset slides error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// =========================================================================
// 2.3 Routes Articles (admin)
// =========================================================================

// GET /api/admin/articles — Tous les articles (pas de pagination)
adminRouter.get('/articles', async (_req: AuthRequest, res: Response) => {
  try {
    const articles = await query<any>(
      'SELECT id, slug, title, excerpt, content, image_url, category, tags, is_premium, reading_time, published, created_at, updated_at FROM articles ORDER BY created_at DESC'
    )

    // Parser les tags JSON
    const parsed = articles.map((a: any) => ({
      ...a,
      tags: typeof a.tags === 'string' ? JSON.parse(a.tags) : a.tags,
    }))

    res.json({ articles: parsed })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] articles list error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// POST /api/admin/articles — Créer un article
adminRouter.post('/articles', async (req: AuthRequest, res: Response) => {
  try {
    const { slug, title, excerpt, content, image_url, category, tags, is_premium, reading_time, published } = req.body as {
      slug?: string; title?: string; excerpt?: string; content?: string;
      image_url?: string; category?: string; tags?: string[];
      is_premium?: boolean; reading_time?: number; published?: boolean
    }

    // Validations
    if (!slug || !slug.trim()) {
      return res.status(400).json({ error: 'Slug requis' })
    }
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Titre requis' })
    }
    if (!content || !content.trim()) {
      return res.status(400).json({ error: 'Contenu requis' })
    }

    // Vérifier unicité du slug
    const existing = await queryOne('SELECT id FROM articles WHERE slug = ?', [slug])
    if (existing) {
      return res.status(409).json({ error: 'Slug déjà utilisé' })
    }

    const id = uuidv4()
    const tagsJson = tags ? JSON.stringify(tags) : null

    await query(
      `INSERT INTO articles (id, slug, title, excerpt, content, image_url, category, tags, is_premium, reading_time, published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, slug, title, excerpt || null, content, image_url || null, category || null, tagsJson, is_premium ?? true, reading_time || 5, published ?? true]
    )

    const article = await queryOne<any>('SELECT * FROM articles WHERE id = ?', [id])

    res.status(201).json({
      ...article,
      tags: typeof article.tags === 'string' ? JSON.parse(article.tags) : article.tags,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] create article error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// PUT /api/admin/articles/:id — Modifier un article
adminRouter.put('/articles/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params

    const existing = await queryOne<any>('SELECT id FROM articles WHERE id = ?', [id])
    if (!existing) {
      return res.status(404).json({ error: 'Article non trouvé' })
    }

    const { slug, title, excerpt, content, image_url, category, tags, is_premium, reading_time, published } = req.body as {
      slug?: string; title?: string; excerpt?: string; content?: string;
      image_url?: string; category?: string; tags?: string[];
      is_premium?: boolean; reading_time?: number; published?: boolean
    }

    const updates: string[] = []
    const params: any[] = []

    if (slug !== undefined) { updates.push('slug = ?'); params.push(slug) }
    if (title !== undefined) { updates.push('title = ?'); params.push(title) }
    if (excerpt !== undefined) { updates.push('excerpt = ?'); params.push(excerpt) }
    if (content !== undefined) { updates.push('content = ?'); params.push(content) }
    if (image_url !== undefined) { updates.push('image_url = ?'); params.push(image_url) }
    if (category !== undefined) { updates.push('category = ?'); params.push(category) }
    if (tags !== undefined) { updates.push('tags = ?'); params.push(JSON.stringify(tags)) }
    if (is_premium !== undefined) { updates.push('is_premium = ?'); params.push(is_premium) }
    if (reading_time !== undefined) { updates.push('reading_time = ?'); params.push(reading_time) }
    if (published !== undefined) { updates.push('published = ?'); params.push(published) }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'Aucun champ à modifier' })
    }

    params.push(id)
    await query(`UPDATE articles SET ${updates.join(', ')} WHERE id = ?`, params)

    const article = await queryOne<any>('SELECT * FROM articles WHERE id = ?', [id])

    res.json({
      ...article,
      tags: typeof article.tags === 'string' ? JSON.parse(article.tags) : article.tags,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] update article error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// DELETE /api/admin/articles/:id — Supprimer un article
adminRouter.delete('/articles/:id', async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params

    const existing = await queryOne('SELECT id FROM articles WHERE id = ?', [id])
    if (!existing) {
      return res.status(404).json({ error: 'Article non trouvé' })
    }

    await query('DELETE FROM articles WHERE id = ?', [id])

    res.json({ success: true })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] delete article error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// =========================================================================
// 2.4 Routes Système
// =========================================================================

// POST /api/admin/scrape/run — Lancer un scraping (mock)
adminRouter.post('/scrape/run', async (_req: AuthRequest, res: Response) => {
  try {
    const logId = uuidv4()

    // Créer une entrée de log
    await query(
      'INSERT INTO scrape_logs (id, task_type, status, items_count) VALUES (?, ?, ?, ?)',
      [logId, 'general', 'running', 0]
    )

    // Traitement asynchrone en arrière-plan
    setTimeout(async () => {
      try {
        const itemsCount = Math.floor(Math.random() * 16) + 5 // 5-20
        await query(
          'UPDATE scrape_logs SET status = ?, items_count = ?, completed_at = NOW() WHERE id = ?',
          ['success', itemsCount, logId]
        )
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Erreur'
        await query(
          'UPDATE scrape_logs SET status = ?, error = ?, completed_at = NOW() WHERE id = ?',
          ['error', message, logId]
        )
      }
    }, 2000 + Math.random() * 1000)

    res.json({ success: true, log_id: logId })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] scrape run error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// POST /api/admin/scrape/schedule — Planifier une tâche
adminRouter.post('/scrape/schedule', async (req: AuthRequest, res: Response) => {
  try {
    const { task_type, frequency, enabled, config } = req.body as {
      task_type?: string; frequency?: string; enabled?: boolean; config?: any
    }

    if (!task_type || !frequency) {
      return res.status(400).json({ error: 'task_type et frequency requis' })
    }

    // Normalize frequency: accept both FR and EN, store as EN
    const freqMap: Record<string, string> = {
      'quotidien': 'daily',
      'hebdomadaire': 'weekly',
      'mensuel': 'monthly',
      'daily': 'daily',
      'weekly': 'weekly',
      'monthly': 'monthly',
    }
    const normalizedFreq = freqMap[frequency.toLowerCase()]
    if (!normalizedFreq) {
      return res.status(400).json({ error: 'Fréquence invalide (daily/weekly/monthly ou quotidien/hebdomadaire/mensuel)' })
    }

    // Calculer next_run
    const now = new Date()
    let nextRun: Date

    if (normalizedFreq === 'daily') {
      nextRun = new Date(now)
      nextRun.setDate(nextRun.getDate() + 1)
      nextRun.setHours(3, 0, 0, 0)
    } else if (normalizedFreq === 'weekly') {
      nextRun = new Date(now)
      const daysUntilMonday = (8 - nextRun.getDay()) % 7 || 7
      nextRun.setDate(nextRun.getDate() + daysUntilMonday)
      nextRun.setHours(3, 0, 0, 0)
    } else {
      // monthly : 1er du mois prochain à 3h
      nextRun = new Date(now.getFullYear(), now.getMonth() + 1, 1, 3, 0, 0)
    }

    const id = uuidv4()
    const configJson = config ? JSON.stringify(config) : null

    // Upsert : vérifier si une tâche du même type existe
    const existing = await queryOne<any>('SELECT id FROM scheduled_tasks WHERE task_type = ?', [task_type])

    if (existing) {
      await query(
        'UPDATE scheduled_tasks SET frequency = ?, config = ?, enabled = ?, next_run = ? WHERE task_type = ?',
        [normalizedFreq, configJson, enabled ?? false, nextRun, task_type]
      )
      const task = await queryOne<any>('SELECT * FROM scheduled_tasks WHERE task_type = ?', [task_type])
      res.json(task)
    } else {
      await query(
        'INSERT INTO scheduled_tasks (id, task_type, frequency, config, enabled, next_run) VALUES (?, ?, ?, ?, ?, ?)',
        [id, task_type, normalizedFreq, configJson, enabled ?? false, nextRun]
      )
      const task = await queryOne<any>('SELECT * FROM scheduled_tasks WHERE id = ?', [id])
      res.status(201).json(task)
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] scrape schedule error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// GET /api/admin/scrape/logs — 20 derniers logs
adminRouter.get('/scrape/logs', async (_req: AuthRequest, res: Response) => {
  try {
    const logs = await query<any>(
      'SELECT id, task_type, status, items_count, error, started_at, completed_at FROM scrape_logs ORDER BY started_at DESC LIMIT 20'
    )
    res.json({ logs })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] scrape logs error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// POST /api/admin/refresh-reviews — Rafraîchir les avis Google (mock)
adminRouter.post('/refresh-reviews', async (_req: AuthRequest, res: Response) => {
  try {
    const reviewsCount = Math.floor(Math.random() * 41) + 10 // 10-50
    const logId = uuidv4()

    await query(
      'INSERT INTO scrape_logs (id, task_type, status, items_count, completed_at) VALUES (?, ?, ?, ?, NOW())',
      [logId, 'google_reviews', 'success', reviewsCount]
    )

    res.json({ success: true, message: 'Avis Google rafraîchis (mock)', reviews_count: reviewsCount })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] refresh reviews error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// GET /api/admin/scheduled-tasks — Liste des tâches planifiées
adminRouter.get('/scheduled-tasks', async (_req: AuthRequest, res: Response) => {
  try {
    const tasks = await query<any>(
      'SELECT id, task_type, frequency, enabled, config, next_run, created_at, updated_at FROM scheduled_tasks ORDER BY task_type'
    )
    res.json({ tasks })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] scheduled tasks error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// GET /api/admin/status — Statut des APIs
adminRouter.get('/status', async (_req: AuthRequest, res: Response) => {
  const startTime = Date.now()

  // Vérifier TiDB
  let tidbStatus: { status: string; latency_ms?: number; message?: string }
  try {
    await query('SELECT 1')
    tidbStatus = { status: 'ok', latency_ms: Date.now() - startTime }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur'
    tidbStatus = { status: 'error', message }
  }

  // Vérifier Stripe
  const stripeStatus = process.env.STRIPE_SECRET_KEY
    ? { status: 'ok', message: 'Clé secrète configurée' }
    : { status: 'error', message: 'STRIPE_SECRET_KEY non configurée' }

  // Vérifier Zoho SMTP
  const zohoStatus = (process.env.ZOHO_SMTP_USER && process.env.ZOHO_SMTP_PASS)
    ? { status: 'ok', message: 'Credentials SMTP configurés' }
    : { status: 'error', message: 'Variables SMTP Zoho manquantes' }

  res.json({
    apis: {
      tidb: tidbStatus,
      stripe: stripeStatus,
      zoho_smtp: zohoStatus,
    },
    server_uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  })
})

// =========================================================================
// 2.5 Dashboard admin
// =========================================================================

// GET /api/admin/dashboard — Statistiques globales
adminRouter.get('/dashboard', async (_req: AuthRequest, res: Response) => {
  try {
    // Statistiques de base
    const totalUsers = await queryOne<{ count: number }>('SELECT COUNT(*) as count FROM users')
    const totalPurchases = await queryOne<{ count: number }>('SELECT COUNT(*) as count FROM purchases')
    const totalRevenue = await queryOne<{ total: number }>(
      "SELECT COALESCE(SUM(amount), 0) as total FROM purchases WHERE status IN ('completed', 'succeeded')"
    )
    const newsletterCount = await queryOne<{ count: number }>('SELECT COUNT(*) as count FROM newsletter')
    const totalArticles = await queryOne<{ count: number }>('SELECT COUNT(*) as count FROM articles')
    const activeUsers = await queryOne<{ count: number }>(
      'SELECT COUNT(*) as count FROM users WHERE expires_at IS NULL OR expires_at > NOW()'
    )

    // Derniers achats (5)
    const recentPurchases = await query<any>(
      `SELECT p.id, u.email as user_email, p.amount, p.status, p.type, p.item_key, p.created_at
       FROM purchases p
       LEFT JOIN users u ON p.user_id = u.id
       ORDER BY p.created_at DESC
       LIMIT 5`
    )

    // Derniers inscrits (5)
    const recentUsers = await query<any>(
      `SELECT id, email, first_name, last_name, role, created_at
       FROM users
       ORDER BY created_at DESC
       LIMIT 5`
    )

    // Vérification rapide du statut APIs
    const apiAlerts: string[] = []
    if (!process.env.STRIPE_SECRET_KEY) apiAlerts.push('Stripe non configuré')
    if (!process.env.ZOHO_SMTP_USER) apiAlerts.push('Zoho SMTP non configuré')

    try {
      await query('SELECT 1')
    } catch {
      apiAlerts.push('TiDB inaccessible')
    }

    res.json({
      stats: {
        total_users: totalUsers?.count ?? 0,
        total_purchases: totalPurchases?.count ?? 0,
        total_revenue: totalRevenue?.total ?? 0,
        newsletter_subscribers: newsletterCount?.count ?? 0,
        total_articles: totalArticles?.count ?? 0,
        active_users: activeUsers?.count ?? 0,
      },
      recent_purchases: recentPurchases,
      recent_users: recentUsers,
      api_alerts: apiAlerts,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] dashboard error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// GET /api/admin/stats — Alias de /dashboard pour compatibilité
adminRouter.get('/stats', async (_req: AuthRequest, res: Response) => {
  try {
    const totalUsers = await queryOne<{ count: number }>('SELECT COUNT(*) as count FROM users')
    const totalPurchases = await queryOne<{ count: number }>('SELECT COUNT(*) as count FROM purchases')
    const totalRevenue = await queryOne<{ total: number }>(
      "SELECT COALESCE(SUM(amount), 0) as total FROM purchases WHERE status IN ('completed', 'succeeded')"
    )
    const newsletterCount = await queryOne<{ count: number }>('SELECT COUNT(*) as count FROM newsletter')
    const totalArticles = await queryOne<{ count: number }>('SELECT COUNT(*) as count FROM articles')
    const activeUsers = await queryOne<{ count: number }>(
      'SELECT COUNT(*) as count FROM users WHERE expires_at IS NULL OR expires_at > NOW()'
    )

    res.json({
      total_users: totalUsers?.count ?? 0,
      total_purchases: totalPurchases?.count ?? 0,
      total_revenue: totalRevenue?.total ?? 0,
      newsletter_subscribers: newsletterCount?.count ?? 0,
      total_articles: totalArticles?.count ?? 0,
      active_users: activeUsers?.count ?? 0,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[admin] stats error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// ---------------------------------------------------------------------------
// Router public (sans auth admin)
// ---------------------------------------------------------------------------

const publicRouter = Router()

// GET /api/articles — Liste publique paginée des articles publiés
publicRouter.get('/articles', async (req: any, res: Response) => {
  try {
    const page = Math.max(1, parseInt(req.query.page as string) || 1)
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || 12))
    const offset = (page - 1) * limit
    const category = (req.query.category as string) || ''
    const search = (req.query.search as string) || ''
    const premium = (req.query.premium as string) || ''

    const conditions: string[] = ['published = true']
    const params: any[] = []

    if (category) {
      conditions.push('category = ?')
      params.push(category)
    }
    if (search) {
      conditions.push('(title LIKE ? OR excerpt LIKE ?)')
      const s = `%${search}%`
      params.push(s, s)
    }
    if (premium === 'true') {
      conditions.push('is_premium = true')
    } else if (premium === 'false') {
      conditions.push('is_premium = false')
    }

    const whereClause = `WHERE ${conditions.join(' AND ')}`

    const countResult = await queryOne<{ total: number }>(
      `SELECT COUNT(*) as total FROM articles ${whereClause}`,
      params
    )
    const total = countResult?.total ?? 0

    // Ne pas retourner le champ content dans la liste
    // TiDB requiert des entiers pour LIMIT/OFFSET (pas de paramètres préparés)
    const articles = await query<any>(
      `SELECT id, slug, title, excerpt, image_url, category, tags, is_premium, reading_time, published, created_at, updated_at
       FROM articles ${whereClause}
       ORDER BY created_at DESC
       LIMIT ${limit} OFFSET ${offset}`,
      params
    )

    const parsed = articles.map((a: any) => ({
      ...a,
      tags: typeof a.tags === 'string' ? JSON.parse(a.tags) : a.tags,
    }))

    res.json({ articles: parsed, total, page, totalPages: Math.ceil(total / limit) })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[public] articles list error:', message)
    res.status(500).json({ error: 'Erreur serveur', details: message })
  }
})

// GET /api/articles/categories — Liste des catégories distinctes
publicRouter.get('/articles/categories', async (_req: any, res: Response) => {
  try {
    const rows = await query<any>(
      'SELECT DISTINCT category FROM articles WHERE category IS NOT NULL AND published = 1 ORDER BY category'
    )
    const categories = rows.map((r: any) => r.category).filter(Boolean)
    res.json(categories)
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[public] articles categories error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// GET /api/articles/:slug — Article public par slug
publicRouter.get('/articles/:slug', async (req: any, res: Response) => {
  try {
    const { slug } = req.params

    const article = await queryOne<any>(
      'SELECT * FROM articles WHERE slug = ? AND published = true',
      [slug]
    )

    if (!article) {
      return res.status(404).json({ error: 'Article non trouvé' })
    }

    res.json({
      ...article,
      tags: typeof article.tags === 'string' ? JSON.parse(article.tags) : article.tags,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erreur serveur'
    console.error('[public] article detail error:', message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// Données de slides par défaut pour chaque formation (fallback si BDD vide)
const DEFAULT_SLIDES: Record<string, Array<{ title: string; content: string; image_url?: string }>> = {
  'plomb-essentiel': [
    { title: 'Introduction à la prévention du risque plomb', content: 'Découvrez les bases de la prévention du risque plomb dans le bâtiment.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Réglementation et obligations', content: 'Comprenez la réglementation en vigueur et vos obligations légales.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
    { title: 'Identification des matériaux contenant du plomb', content: 'Apprenez à identifier les matériaux contenant du plomb sur un chantier.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
  ],
  'plomb-complet': [
    { title: 'Formation complète risque plomb', content: 'Formation approfondie sur la prévention du risque plomb.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Techniques de retrait et confinement', content: 'Maîtrisez les techniques de retrait et de confinement du plomb.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
    { title: 'Protection individuelle et collective', content: 'Mettez en place les protections individuelles et collectives.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
  ],
  'plomb-premium': [
    { title: 'Expertise risque plomb avancée', content: 'Devenez expert en prévention du risque plomb.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Gestion de chantier complexe', content: 'Gérez des chantiers complexes avec risque plomb.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
    { title: 'Certification et audit', content: 'Préparez-vous à la certification et aux audits.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
  ],
  'amiante-essentiel': [
    { title: 'Introduction à la prévention du risque amiante', content: 'Découvrez les bases de la prévention du risque amiante.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Réglementation amiante', content: 'Comprenez la réglementation amiante en vigueur.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
    { title: 'Identification des matériaux amiantés', content: 'Apprenez à identifier les matériaux contenant de l\'amiante.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
  ],
  'amiante-complet': [
    { title: 'Formation complète risque amiante', content: 'Formation approfondie sur la prévention du risque amiante.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Techniques de désamiantage', content: 'Maîtrisez les techniques de désamiantage.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
    { title: 'Protection et confinement', content: 'Mettez en place les protections et le confinement.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
  ],
  'amiante-premium': [
    { title: 'Expertise amiante avancée', content: 'Devenez expert en prévention du risque amiante.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Gestion de chantier amiante', content: 'Gérez des chantiers complexes avec risque amiante.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
    { title: 'Certification amiante', content: 'Préparez-vous à la certification amiante.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
  ],
  'silice-essentiel': [
    { title: 'Introduction au risque silice', content: 'Découvrez les bases de la prévention du risque silice.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Réglementation silice', content: 'Comprenez la réglementation silice en vigueur.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
    { title: 'Identification des risques', content: 'Apprenez à identifier les risques liés à la silice.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
  ],
  'silice-complet': [
    { title: 'Formation complète risque silice', content: 'Formation approfondie sur la prévention du risque silice.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Techniques de prévention', content: 'Maîtrisez les techniques de prévention du risque silice.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
    { title: 'Protection respiratoire', content: 'Mettez en place les protections respiratoires.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
  ],
  'silice-premium': [
    { title: 'Expertise silice avancée', content: 'Devenez expert en prévention du risque silice.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Gestion de chantier silice', content: 'Gérez des chantiers complexes avec risque silice.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
    { title: 'Certification silice', content: 'Préparez-vous à la certification silice.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
  ],
  'curage-essentiel': [
    { title: 'Introduction au curage', content: 'Découvrez les bases du curage de bâtiments.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Sécurité en curage', content: 'Comprenez les règles de sécurité en curage.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
    { title: 'Techniques de base', content: 'Apprenez les techniques de base du curage.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
  ],
  'curage-complet': [
    { title: 'Formation complète curage', content: 'Formation approfondie sur le curage de bâtiments.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Techniques avancées de curage', content: 'Maîtrisez les techniques avancées de curage.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
    { title: 'Gestion des déchets', content: 'Gérez les déchets de curage correctement.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
  ],
  'curage-premium': [
    { title: 'Expertise curage avancée', content: 'Devenez expert en curage de bâtiments.', image_url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800' },
    { title: 'Gestion de projet curage', content: 'Gérez des projets de curage complexes.', image_url: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800' },
    { title: 'Certification curage', content: 'Préparez-vous à la certification curage.', image_url: 'https://images.unsplash.com/photo-1589829545856-d10d55e87e67?w=800' },
  ],
}

// GET /api/formations/:key — Métadonnées publiques d'une formation (sans slides)
publicRouter.get('/formations/:key', async (req: any, res: Response) => {
  try {
    const { key } = req.params
    const formation = FORMATIONS.find(f => f.key === key)
    if (!formation) {
      return res.status(404).json({ error: 'Formation non trouvée' })
    }

    res.json({
      key: formation.key,
      title: formation.title,
      description: formation.description,
      thematique: formation.thematique,
      niveau: formation.niveau,
      duree: formation.duree,
      prix: formation.prix,
      accesJours: formation.accesJours,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[public] formation metadata error:', message)
    res.status(500).json({ error: 'Erreur serveur', details: message })
  }
})

// GET /api/formations/:key/slides — Slides protégées d'une formation (auth + accès requis)
publicRouter.get('/formations/:key/slides', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const { key } = req.params
    const userId = req.userId

    if (!userId) {
      return res.status(401).json({ error: 'Authentification requise' })
    }

    const formation = FORMATIONS.find(f => f.key === key)
    if (!formation) {
      return res.status(404).json({ error: 'Formation non trouvée' })
    }

    // Check if user is admin
    const user = await queryOne<any>('SELECT role FROM users WHERE id = ?', [userId])
    const isAdmin = user?.role === 'admin'

    if (!isAdmin) {
      // Check access: subscription active, formation purchased, or pass24h active
      const now = new Date()

      const subscription = await queryOne<any>(
        "SELECT expires_at FROM purchases WHERE user_id = ? AND type = 'subscription' AND status = 'completed' AND expires_at > ? ORDER BY created_at DESC LIMIT 1",
        [userId, now]
      )

      const formationPurchase = await queryOne<any>(
        "SELECT expires_at FROM purchases WHERE user_id = ? AND type = 'formation' AND item_key = ? AND status = 'completed' AND expires_at > ?",
        [userId, key, now]
      )

      const pass24h = await queryOne<any>(
        "SELECT expires_at FROM purchases WHERE user_id = ? AND type = 'pass24h' AND status = 'completed' AND expires_at > ? ORDER BY created_at DESC LIMIT 1",
        [userId, now]
      )

      if (!subscription && !formationPurchase && !pass24h) {
        return res.status(403).json({ error: 'Accès payant requis', formation_key: key })
      }
    }

    const dbSlides = await query<any>(
      'SELECT slide_index, title, content, image_url FROM formation_slides WHERE formation_key = ? ORDER BY slide_index',
      [key]
    )

    // Si des slides personnalisées existent en BDD, les utiliser
    if (dbSlides.length > 0) {
      const slides = dbSlides.map((s: any) => ({
        index: s.slide_index,
        title: s.title ?? '',
        content: s.content ?? '',
        image_url: s.image_url ?? null,
        is_custom: true,
      }))
      return res.json({ formation_key: key, formation: formation, slides })
    }

    // Sinon, utiliser les slides par défaut
    const defaultSlides = DEFAULT_SLIDES[key] || []
    const slides = defaultSlides.map((s, index) => ({
      index,
      title: s.title ?? '',
      content: s.content ?? '',
      image_url: s.image_url ?? null,
      is_custom: false,
    }))

    res.json({ formation_key: key, formation: formation, slides })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error('[public] formation slides error:', message)
    res.status(500).json({ error: 'Erreur serveur', details: message })
  }
})

export { adminRouter, publicRouter }
