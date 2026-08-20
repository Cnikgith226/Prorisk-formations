import { Router, Response } from 'express'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import { query, queryOne } from './db'
import { AuthRequest, verifyToken, generateToken } from './middleware/auth'

const router = Router()

// POST /api/auth/register
router.post('/register', async (req: AuthRequest, res: Response) => {
  try {
    const { email, password, first_name, last_name } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis' })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Email invalide' })
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Mot de passe trop court (min 6 caractères)' })
    }

    const existing = await queryOne('SELECT id FROM users WHERE email = ?', [email])
    if (existing) {
      return res.status(409).json({ error: 'Email déjà utilisé' })
    }

    const password_hash = await bcrypt.hash(password, 10)
    const id = uuidv4()

    await query(
      'INSERT INTO users (id, email, password_hash, first_name, last_name) VALUES (?, ?, ?, ?, ?)',
      [id, email, password_hash, first_name || null, last_name || null]
    )

    const user = await queryOne<any>(
      'SELECT id, email, first_name, last_name, role FROM users WHERE email = ?',
      [email]
    )

    const token = generateToken(user.id, user.email, user.role)

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role,
      },
    })
  } catch (err: any) {
    console.error('[auth] register error:', err.message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// POST /api/auth/login
router.post('/login', async (req: AuthRequest, res: Response) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis' })
    }

    const user = await queryOne<any>('SELECT * FROM users WHERE email = ?', [email])
    console.log('[auth] login attempt:', email, 'user found:', !!user)
    if (!user) {
      return res.status(401).json({ error: 'Identifiants incorrects' })
    }

    const valid = await bcrypt.compare(password, user.password_hash)
    console.log('[auth] password valid:', valid)
    if (!valid) {
      return res.status(401).json({ error: 'Identifiants incorrects' })
    }

    const token = generateToken(user.id, user.email, user.role)

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role,
        stripe_customer_id: user.stripe_customer_id,
      },
    })
  } catch (err: any) {
    console.error('[auth] login error:', err.message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

// GET /api/auth/me
router.get('/me', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    const user = await queryOne<any>(
      'SELECT id, email, first_name, last_name, role, stripe_customer_id, created_at FROM users WHERE id = ?',
      [req.userId]
    )

    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' })
    }

    const purchases = await query<any>(
      'SELECT * FROM purchases WHERE user_id = ? ORDER BY created_at DESC',
      [req.userId]
    )

    res.json({ user, purchases })
  } catch (err: any) {
    console.error('[auth] me error:', err.message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

export default router
