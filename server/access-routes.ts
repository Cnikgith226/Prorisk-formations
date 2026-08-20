import { Router, Response } from 'express'
import { query, queryOne } from './db'
import { AuthRequest, verifyToken } from './middleware/auth'

const router = Router()

// GET /api/access — returns user's access rights
router.get('/access', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    // Formations: completed purchases of type 'formation'
    const formations = await query<any>(
      "SELECT item_key FROM purchases WHERE user_id = ? AND type = 'formation' AND status = 'completed'",
      [req.userId]
    )

    // Subscription: latest completed subscription
    const subscription = await queryOne<any>(
      "SELECT * FROM purchases WHERE user_id = ? AND type = 'subscription' AND status = 'completed' ORDER BY created_at DESC LIMIT 1",
      [req.userId]
    )

    // Pass 24h: latest completed pass24h
    const pass24h = await queryOne<any>(
      "SELECT * FROM purchases WHERE user_id = ? AND type = 'pass24h' AND status = 'completed' ORDER BY created_at DESC LIMIT 1",
      [req.userId]
    )

    const now = new Date()

    res.json({
      formations: formations.map((f: any) => f.item_key),
      subscription: {
        active: subscription ? new Date(subscription.expires_at) > now : false,
        expires_at: subscription?.expires_at || null,
        plan: subscription?.item_key || null,
      },
      pass24h: {
        active: pass24h ? new Date(pass24h.expires_at) > now : false,
        expires_at: pass24h?.expires_at || null,
      },
    })
  } catch (err: any) {
    console.error('[access] error:', err.message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

export default router
