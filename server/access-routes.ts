import { Router, Response } from 'express'
import { query, queryOne } from './db'
import { AuthRequest, verifyToken } from './middleware/auth'

const router = Router()

// GET /api/access — retourne les droits d'accès de l'utilisateur connecté
router.get('/access', verifyToken, async (req: AuthRequest, res: Response) => {
  try {
    // Formations achetées à l'unité (pas d'expiration)
    const formations = await query<any>(
      "SELECT item_key FROM purchases WHERE user_id = ? AND type = 'formation' AND status = 'completed'",
      [req.userId]
    )

    // Abonnement (mensuel ou annuel) : le plus récent actif
    const subscription = await queryOne<any>(
      "SELECT * FROM purchases WHERE user_id = ? AND type = 'subscription' AND status = 'completed' ORDER BY created_at DESC LIMIT 1",
      [req.userId]
    )

    // Pass 24h : le plus récent
    const pass24h = await queryOne<any>(
      "SELECT * FROM purchases WHERE user_id = ? AND type = 'pass24h' AND status = 'completed' ORDER BY created_at DESC LIMIT 1",
      [req.userId]
    )

    const now = new Date()

    // Vérifier si l'abonnement est encore actif
    const subActive = subscription && new Date(subscription.expires_at) > now
    const subType = subscription?.item_key?.includes('annual') ? 'annual' : 'monthly'

    // Vérifier si le pass 24h est encore actif
    const pass24hActive = pass24h && new Date(pass24h.expires_at) > now

    res.json({
      purchasedFormations: formations.map((f: any) => f.item_key),
      subscription: {
        active: !!subActive,
        type: subActive ? subType : null,
        expiresAt: subscription?.expires_at || null,
      },
      pass24h: {
        active: !!pass24hActive,
        expiresAt: pass24h?.expires_at || null,
      },
    })
  } catch (err: any) {
    console.error('[access] error:', err.message)
    res.status(500).json({ error: 'Erreur serveur' })
  }
})

export default router
