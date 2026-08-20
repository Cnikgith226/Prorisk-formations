import { Response, NextFunction } from 'express'
import { AuthRequest } from './auth'

// Middleware qui vérifie que l'utilisateur est un administrateur
export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ error: 'Accès réservé aux administrateurs' })
  }
  next()
}
