import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Users, ShoppingCart, Banknote, Mail, FileText, AlertTriangle, Loader2, RefreshCw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { getDashboard, type AdminDashboardData } from '@/lib/admin-api'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount)
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
}

function statusBadge(status: string) {
  const map: Record<string, string> = {
    completed: 'bg-teal-400/10 text-teal-400 border-teal-400/20',
    succeeded: 'bg-teal-400/10 text-teal-400 border-teal-400/20',
    pending: 'bg-amber-400/10 text-amber-400 border-amber-400/20',
    failed: 'bg-signal-red/10 text-signal-red border-signal-red/20',
  }
  const cls = map[status] || 'bg-night-800 text-ivory-300 border-night-700'
  return <Badge className={cls}>{status}</Badge>
}

const STAT_CARDS: { key: string; label: string; icon: typeof Users; color: string; format?: (v: number) => string }[] = [
  { key: 'total_users', label: 'Utilisateurs', icon: Users, color: 'text-blue-400' },
  { key: 'total_purchases', label: 'Achats', icon: ShoppingCart, color: 'text-teal-400' },
  { key: 'total_revenue', label: 'Revenus', icon: Banknote, color: 'text-amber-400', format: formatCurrency },
  { key: 'newsletter_subscribers', label: 'Newsletter', icon: Mail, color: 'text-purple-400' },
  { key: 'total_articles', label: 'Articles', icon: FileText, color: 'text-ivory-300' },
]

export default function AdminDashboard() {
  const [data, setData] = useState<AdminDashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchData = async () => {
    setLoading(true)
    setError('')
    try {
      const result = await getDashboard()
      setData(result)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erreur de chargement')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4">
        <AlertTriangle className="h-8 w-8 text-signal-red" />
        <p className="text-ivory-300">{error}</p>
        <Button variant="outline" onClick={fetchData}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Réessayer
        </Button>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-ivory-50">Tableau de bord</h1>
        <p className="mt-1 text-sm text-ivory-500">Vue d'ensemble de la plateforme ProRisk Formations</p>
      </div>

      {/* Alertes API */}
      {data.api_alerts.length > 0 && (
        <div className="rounded-xl border border-signal-red/30 bg-signal-red/10 p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-signal-red" />
            <span className="text-sm font-semibold text-signal-red">Alertes système</span>
          </div>
          <ul className="space-y-1">
            {data.api_alerts.map((alert, i) => (
              <li key={i} className="text-sm text-ivory-300">{alert}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {STAT_CARDS.map((card, i) => {
          const Icon = card.icon
          const value = (data.stats as Record<string, number>)[card.key] ?? 0
          const display = card.format ? card.format(value) : String(value)

          return (
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
            >
              <Card className="bg-night-900 border-night-700 h-full">
                <CardHeader className="pb-2 px-4 py-4">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${card.color}`} />
                    <CardTitle className="text-xs font-medium text-ivory-500">{card.label}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="px-4 pb-4 pt-0">
                  <p className="font-display text-2xl font-bold text-ivory-50">{display}</p>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Derniers achats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4, ease: EASE }}
      >
        <Card className="bg-night-900 border-night-700">
          <CardHeader className="px-6">
            <CardTitle className="text-lg text-ivory-50">Derniers achats</CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-6 pt-0">
            {data.recent_purchases.length === 0 ? (
              <p className="text-sm text-ivory-500">Aucun achat pour le moment</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="border-night-700 hover:bg-transparent">
                    <TableHead className="text-ivory-500">Utilisateur</TableHead>
                    <TableHead className="text-ivory-500">Type</TableHead>
                    <TableHead className="text-ivory-500">Montant</TableHead>
                    <TableHead className="text-ivory-500">Statut</TableHead>
                    <TableHead className="text-ivory-500">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.recent_purchases.map(p => (
                    <TableRow key={p.id} className="border-night-700/50 hover:bg-night-800/50">
                      <TableCell className="text-ivory-50">{p.user_email || '—'}</TableCell>
                      <TableCell className="text-ivory-300 capitalize">{p.type}</TableCell>
                      <TableCell className="text-ivory-50">{p.amount ? formatCurrency(p.amount) : '—'}</TableCell>
                      <TableCell>{statusBadge(p.status)}</TableCell>
                      <TableCell className="text-ivory-500">{formatDate(p.created_at)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Derniers inscrits */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
      >
        <Card className="bg-night-900 border-night-700">
          <CardHeader className="px-6">
            <CardTitle className="text-lg text-ivory-50">Derniers inscrits</CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-6 pt-0">
            {data.recent_users.length === 0 ? (
              <p className="text-sm text-ivory-500">Aucun utilisateur inscrit</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="border-night-700 hover:bg-transparent">
                    <TableHead className="text-ivory-500">Email</TableHead>
                    <TableHead className="text-ivory-500">Nom</TableHead>
                    <TableHead className="text-ivory-500">Rôle</TableHead>
                    <TableHead className="text-ivory-500">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.recent_users.map(u => (
                    <TableRow key={u.id} className="border-night-700/50 hover:bg-night-800/50">
                      <TableCell className="text-ivory-50">{u.email}</TableCell>
                      <TableCell className="text-ivory-300">
                        {[u.first_name, u.last_name].filter(Boolean).join(' ') || '—'}
                      </TableCell>
                      <TableCell>
                        <Badge className={u.role === 'admin' ? 'bg-amber-400/10 text-amber-400 border-amber-400/20' : 'bg-night-800 text-ivory-300 border-night-700'}>
                          {u.role}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-ivory-500">{formatDate(u.created_at)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
