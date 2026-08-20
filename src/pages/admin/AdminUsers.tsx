import { useEffect, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import {
  Loader2, Plus, Pencil, Calendar, ShoppingCart, Trash2,
  Search, ChevronLeft, ChevronRight, RefreshCw, AlertTriangle
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle
} from '@/components/ui/dialog'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select'
import { toast } from 'sonner'
import {
  getUsers, createUser, updateUser, deleteUser, extendUser, getUserPurchases,
  type AdminUser, type UsersListParams, type Purchase
} from '@/lib/admin-api'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]
const ADMIN_EMAIL = 'contact@prorisk-formations.com'

function formatDate(dateStr: string | null): string {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount)
}

export default function AdminUsers() {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)

  // Filtres
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  // Dialogs
  const [showCreate, setShowCreate] = useState(false)
  const [editUser, setEditUser] = useState<AdminUser | null>(null)
  const [extendUserData, setExtendUserData] = useState<AdminUser | null>(null)
  const [purchasesUser, setPurchasesUser] = useState<AdminUser | null>(null)
  const [deleteUser_, setDeleteUser] = useState<AdminUser | null>(null)

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    try {
      const params: UsersListParams = { page, limit: 20 }
      if (search) params.search = search
      if (roleFilter) params.role = roleFilter
      if (statusFilter) params.status = statusFilter
      const result = await getUsers(params)
      setUsers(result.users)
      setTotal(result.total)
      setTotalPages(result.totalPages)
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Erreur de chargement')
    } finally {
      setLoading(false)
    }
  }, [page, search, roleFilter, statusFilter])

  useEffect(() => { fetchUsers() }, [fetchUsers])

  // Debounce la recherche
  useEffect(() => {
    const t = setTimeout(() => { setPage(1) }, 300)
    return () => clearTimeout(t)
  }, [search])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-ivory-50">Utilisateurs</h1>
          <p className="mt-1 text-sm text-ivory-500">{total} utilisateur{total > 1 ? 's' : ''} au total</p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="bg-amber-400 text-night-950 hover:bg-amber-400/90">
          <Plus className="mr-2 h-4 w-4" />
          Ajouter un utilisateur
        </Button>
      </div>

      {/* Filtres */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <Card className="bg-night-900 border-night-700">
          <CardContent className="p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ivory-500" />
                <Input
                  placeholder="Rechercher par email ou nom..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="border-night-700 bg-night-800 pl-9 text-ivory-50 placeholder:text-ivory-600"
                />
              </div>
              <Select value={roleFilter} onValueChange={v => { setRoleFilter(v === 'all' ? '' : v); setPage(1) }}>
                <SelectTrigger className="w-[160px] border-night-700 bg-night-800 text-ivory-50">
                  <SelectValue placeholder="Tous les rôles" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les rôles</SelectItem>
                  <SelectItem value="user">Utilisateur</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={v => { setStatusFilter(v === 'all' ? '' : v); setPage(1) }}>
                <SelectTrigger className="w-[160px] border-night-700 bg-night-800 text-ivory-50">
                  <SelectValue placeholder="Tous les statuts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="actif">Actif</SelectItem>
                  <SelectItem value="expiré">Expiré</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" onClick={fetchUsers} className="border-night-700 bg-night-800 text-ivory-50">
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tableau */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: EASE }}
      >
        <Card className="bg-night-900 border-night-700">
          <CardHeader className="px-6">
            <CardTitle className="text-lg text-ivory-50">
              {loading ? 'Chargement...' : `${users.length} utilisateur${users.length > 1 ? 's' : ''} affiché${users.length > 1 ? 's' : ''}`}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-6 pb-6 pt-0">
            {loading ? (
              <div className="flex h-32 items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin text-amber-400" />
              </div>
            ) : users.length === 0 ? (
              <p className="py-8 text-center text-sm text-ivory-500">Aucun utilisateur trouvé</p>
            ) : (
              <>
                <Table>
                  <TableHeader>
                    <TableRow className="border-night-700 hover:bg-transparent">
                      <TableHead className="text-ivory-500">Email</TableHead>
                      <TableHead className="text-ivory-500">Nom</TableHead>
                      <TableHead className="text-ivory-500">Rôle</TableHead>
                      <TableHead className="text-ivory-500">Inscription</TableHead>
                      <TableHead className="text-ivory-500">Statut</TableHead>
                      <TableHead className="text-ivory-500">Expiration</TableHead>
                      <TableHead className="text-right text-ivory-500">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map(user => (
                      <TableRow key={user.id} className="border-night-700/50 hover:bg-night-800/50">
                        <TableCell className="text-ivory-50">{user.email}</TableCell>
                        <TableCell className="text-ivory-300">
                          {[user.first_name, user.last_name].filter(Boolean).join(' ') || '—'}
                        </TableCell>
                        <TableCell>
                          <Badge className={user.role === 'admin' ? 'bg-amber-400/10 text-amber-400 border-amber-400/20' : 'bg-night-800 text-ivory-300 border-night-700'}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-ivory-500">{formatDate(user.created_at)}</TableCell>
                        <TableCell>
                          <Badge className={user.is_active ? 'bg-teal-400/10 text-teal-400 border-teal-400/20' : 'bg-signal-red/10 text-signal-red border-signal-red/20'}>
                            {user.is_active ? 'Actif' : 'Expiré'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-ivory-500">{formatDate(user.expires_at)}</TableCell>
                        <TableCell>
                          <div className="flex items-center justify-end gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-ivory-500 hover:text-ivory-50" onClick={() => setEditUser(user)} title="Modifier">
                              <Pencil className="h-3.5 w-3.5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-ivory-500 hover:text-amber-400" onClick={() => setExtendUserData(user)} title="Prolonger">
                              <Calendar className="h-3.5 w-3.5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-ivory-500 hover:text-teal-400" onClick={() => setPurchasesUser(user)} title="Achats">
                              <ShoppingCart className="h-3.5 w-3.5" />
                            </Button>
                            <Button
                              variant="ghost" size="icon"
                              className="h-8 w-8 text-ivory-500 hover:text-signal-red"
                              onClick={() => setDeleteUser(user)}
                              disabled={user.email === ADMIN_EMAIL}
                              title={user.email === ADMIN_EMAIL ? 'Compte admin protégé' : 'Supprimer'}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-sm text-ivory-500">
                      Page {page} sur {totalPages}
                    </p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="border-night-700 bg-night-800 text-ivory-50">
                        <ChevronLeft className="mr-1 h-4 w-4" />
                        Précédent
                      </Button>
                      <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} className="border-night-700 bg-night-800 text-ivory-50">
                        Suivant
                        <ChevronRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* Dialogs */}
      <CreateUserDialog open={showCreate} onClose={() => setShowCreate(false)} onCreated={fetchUsers} />
      <EditUserDialog user={editUser} onClose={() => setEditUser(null)} onUpdated={fetchUsers} />
      <ExtendUserDialog user={extendUserData} onClose={() => setExtendUserData(null)} onExtended={fetchUsers} />
      <PurchasesDialog user={purchasesUser} onClose={() => setPurchasesUser(null)} />
      <DeleteUserDialog user={deleteUser_} onClose={() => setDeleteUser(null)} onDeleted={fetchUsers} />
    </div>
  )
}

// --- Dialog : Créer un utilisateur ---
function CreateUserDialog({ open, onClose, onCreated }: { open: boolean; onClose: () => void; onCreated: () => void }) {
  const [form, setForm] = useState({ email: '', password: '', first_name: '', last_name: '', role: 'user', expires_at: '' })
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.email.trim()) errs.email = 'Email requis'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Email invalide'
    if (!form.password || form.password.length < 6) errs.password = 'Minimum 6 caractères'
    if (!form.first_name.trim()) errs.first_name = 'Prénom requis'
    if (!form.last_name.trim()) errs.last_name = 'Nom requis'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setSaving(true)
    try {
      await createUser({
        email: form.email.trim(),
        password: form.password,
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        role: form.role as 'user' | 'admin',
        expires_at: form.expires_at || undefined
      })
      toast.success('Utilisateur créé')
      onCreated()
      onClose()
      setForm({ email: '', password: '', first_name: '', last_name: '', role: 'user', expires_at: '' })
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Erreur lors de la création')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={v => { if (!v) onClose() }}>
      <DialogContent className="border-night-700 bg-night-900 text-ivory-50 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-ivory-50">Ajouter un utilisateur</DialogTitle>
          <DialogDescription className="text-ivory-500">Créer un nouveau compte utilisateur</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label className="text-ivory-300">Email *</Label>
            <Input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="mt-1 border-night-700 bg-night-800 text-ivory-50" placeholder="email@exemple.com" />
            {errors.email && <p className="mt-1 text-xs text-signal-red">{errors.email}</p>}
          </div>
          <div>
            <Label className="text-ivory-300">Mot de passe *</Label>
            <Input type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} className="mt-1 border-night-700 bg-night-800 text-ivory-50" placeholder="Min. 6 caractères" />
            {errors.password && <p className="mt-1 text-xs text-signal-red">{errors.password}</p>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-ivory-300">Prénom *</Label>
              <Input value={form.first_name} onChange={e => setForm(f => ({ ...f, first_name: e.target.value }))} className="mt-1 border-night-700 bg-night-800 text-ivory-50" />
              {errors.first_name && <p className="mt-1 text-xs text-signal-red">{errors.first_name}</p>}
            </div>
            <div>
              <Label className="text-ivory-300">Nom *</Label>
              <Input value={form.last_name} onChange={e => setForm(f => ({ ...f, last_name: e.target.value }))} className="mt-1 border-night-700 bg-night-800 text-ivory-50" />
              {errors.last_name && <p className="mt-1 text-xs text-signal-red">{errors.last_name}</p>}
            </div>
          </div>
          <div>
            <Label className="text-ivory-300">Rôle</Label>
            <Select value={form.role} onValueChange={v => setForm(f => ({ ...f, role: v }))}>
              <SelectTrigger className="mt-1 border-night-700 bg-night-800 text-ivory-50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user">Utilisateur</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-ivory-300">Date d'expiration (optionnel)</Label>
            <Input type="date" value={form.expires_at} onChange={e => setForm(f => ({ ...f, expires_at: e.target.value }))} className="mt-1 border-night-700 bg-night-800 text-ivory-50" />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="border-night-700 bg-night-800 text-ivory-50">Annuler</Button>
          <Button onClick={handleSubmit} disabled={saving} className="bg-amber-400 text-night-950 hover:bg-amber-400/90">
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Créer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// --- Dialog : Modifier un utilisateur ---
function EditUserDialog({ user, onClose, onUpdated }: { user: AdminUser | null; onClose: () => void; onUpdated: () => void }) {
  const [form, setForm] = useState({ first_name: '', last_name: '', role: 'user', expires_at: '', is_active: true })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (user) {
      setForm({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        role: user.role,
        expires_at: user.expires_at ? user.expires_at.split('T')[0] : '',
        is_active: user.is_active ?? true
      })
    }
  }, [user])

  if (!user) return null

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await updateUser(user.id, {
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        role: form.role as 'user' | 'admin',
        expires_at: form.expires_at || null,
        is_active: form.is_active
      })
      toast.success('Utilisateur mis à jour')
      onUpdated()
      onClose()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Erreur lors de la mise à jour')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={!!user} onOpenChange={v => { if (!v) onClose() }}>
      <DialogContent className="border-night-700 bg-night-900 text-ivory-50 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-ivory-50">Modifier l'utilisateur</DialogTitle>
          <DialogDescription className="text-ivory-500">{user.email}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-ivory-300">Prénom</Label>
              <Input value={form.first_name} onChange={e => setForm(f => ({ ...f, first_name: e.target.value }))} className="mt-1 border-night-700 bg-night-800 text-ivory-50" />
            </div>
            <div>
              <Label className="text-ivory-300">Nom</Label>
              <Input value={form.last_name} onChange={e => setForm(f => ({ ...f, last_name: e.target.value }))} className="mt-1 border-night-700 bg-night-800 text-ivory-50" />
            </div>
          </div>
          <div>
            <Label className="text-ivory-300">Rôle</Label>
            <Select value={form.role} onValueChange={v => setForm(f => ({ ...f, role: v }))}>
              <SelectTrigger className="mt-1 border-night-700 bg-night-800 text-ivory-50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user">Utilisateur</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-ivory-300">Date d'expiration</Label>
            <Input type="date" value={form.expires_at} onChange={e => setForm(f => ({ ...f, expires_at: e.target.value }))} className="mt-1 border-night-700 bg-night-800 text-ivory-50" />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-night-700 bg-night-800 p-3">
            <div>
              <Label className="text-ivory-300">Compte actif</Label>
              <p className="text-xs text-ivory-500">Désactiver empêche la connexion</p>
            </div>
            <Switch checked={form.is_active} onCheckedChange={v => setForm(f => ({ ...f, is_active: v }))} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="border-night-700 bg-night-800 text-ivory-50">Annuler</Button>
          <Button onClick={handleSubmit} disabled={saving} className="bg-amber-400 text-night-950 hover:bg-amber-400/90">
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Enregistrer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// --- Dialog : Prolonger l'accès ---
function ExtendUserDialog({ user, onClose, onExtended }: { user: AdminUser | null; onClose: () => void; onExtended: () => void }) {
  const [customDate, setCustomDate] = useState('')
  const [saving, setSaving] = useState(false)

  if (!user) return null

  const handleExtend = async (days: number) => {
    setSaving(true)
    try {
      await extendUser(user.id, { days })
      toast.success(`Accès prolongé de ${days} jours`)
      onExtended()
      onClose()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Erreur')
    } finally {
      setSaving(false)
    }
  }

  const handleCustomDate = async () => {
    if (!customDate) return
    setSaving(true)
    try {
      await extendUser(user.id, { expires_at: customDate })
      toast.success(`Accès prolongé jusqu'au ${formatDate(customDate)}`)
      onExtended()
      onClose()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Erreur')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={!!user} onOpenChange={v => { if (!v) onClose() }}>
      <DialogContent className="border-night-700 bg-night-900 text-ivory-50 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-ivory-50">Prolonger l'accès</DialogTitle>
          <DialogDescription className="text-ivory-500">
            {user.email} — Expiration actuelle : {formatDate(user.expires_at)}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-sm text-ivory-300">Prolongation rapide :</p>
          <div className="grid grid-cols-3 gap-2">
            {[30, 90, 365].map(days => (
              <Button
                key={days}
                variant="outline"
                onClick={() => handleExtend(days)}
                disabled={saving}
                className="border-night-700 bg-night-800 text-ivory-50 hover:bg-night-700"
              >
                +{days}j
              </Button>
            ))}
          </div>
          <div className="relative">
            <div className="my-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-night-700" />
              <span className="text-xs text-ivory-500">ou</span>
              <div className="h-px flex-1 bg-night-700" />
            </div>
          </div>
          <div>
            <Label className="text-ivory-300">Date personnalisée</Label>
            <div className="mt-1 flex gap-2">
              <Input type="date" value={customDate} onChange={e => setCustomDate(e.target.value)} className="border-night-700 bg-night-800 text-ivory-50" />
              <Button onClick={handleCustomDate} disabled={!customDate || saving} className="bg-amber-400 text-night-950 hover:bg-amber-400/90">
                Appliquer
              </Button>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="border-night-700 bg-night-800 text-ivory-50">Fermer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// --- Dialog : Achats de l'utilisateur ---
function PurchasesDialog({ user, onClose }: { user: AdminUser | null; onClose: () => void }) {
  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!user) return
    setLoading(true)
    getUserPurchases(user.id)
      .then(data => setPurchases(data.purchases))
      .catch(() => toast.error('Erreur de chargement des achats'))
      .finally(() => setLoading(false))
  }, [user])

  return (
    <Dialog open={!!user} onOpenChange={v => { if (!v) onClose() }}>
      <DialogContent className="border-night-700 bg-night-900 text-ivory-50 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-ivory-50">Achats de l'utilisateur</DialogTitle>
          <DialogDescription className="text-ivory-500">{user?.email}</DialogDescription>
        </DialogHeader>
        {loading ? (
          <div className="flex h-24 items-center justify-center">
            <Loader2 className="h-5 w-5 animate-spin text-amber-400" />
          </div>
        ) : purchases.length === 0 ? (
          <p className="py-4 text-center text-sm text-ivory-500">Aucun achat enregistré</p>
        ) : (
          <div className="max-h-64 overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-night-700 hover:bg-transparent">
                  <TableHead className="text-ivory-500">Type</TableHead>
                  <TableHead className="text-ivory-500">Montant</TableHead>
                  <TableHead className="text-ivory-500">Statut</TableHead>
                  <TableHead className="text-ivory-500">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchases.map(p => (
                  <TableRow key={p.id} className="border-night-700/50 hover:bg-night-800/50">
                    <TableCell className="text-ivory-300 capitalize">{p.type}</TableCell>
                    <TableCell className="text-ivory-50">{p.amount ? formatCurrency(p.amount) : '—'}</TableCell>
                    <TableCell>
                      <Badge className={p.status === 'completed' || p.status === 'succeeded' ? 'bg-teal-400/10 text-teal-400 border-teal-400/20' : 'bg-night-800 text-ivory-300 border-night-700'}>
                        {p.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-ivory-500">{formatDate(p.created_at)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="border-night-700 bg-night-800 text-ivory-50">Fermer</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// --- Dialog : Supprimer un utilisateur ---
function DeleteUserDialog({ user, onClose, onDeleted }: { user: AdminUser | null; onClose: () => void; onDeleted: () => void }) {
  const [deleting, setDeleting] = useState(false)

  if (!user) return null

  const isProtected = user.email === ADMIN_EMAIL

  const handleDelete = async () => {
    setDeleting(true)
    try {
      await deleteUser(user.id)
      toast.success('Utilisateur supprimé')
      onDeleted()
      onClose()
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Erreur lors de la suppression')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Dialog open={!!user} onOpenChange={v => { if (!v) onClose() }}>
      <DialogContent className="border-night-700 bg-night-900 text-ivory-50 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-ivory-50">
            <AlertTriangle className="h-5 w-5 text-signal-red" />
            Supprimer l'utilisateur
          </DialogTitle>
          <DialogDescription className="text-ivory-500">
            Cette action est irréversible. Toutes les données de l'utilisateur seront supprimées.
          </DialogDescription>
        </DialogHeader>
        <div className="rounded-lg border border-night-700 bg-night-800 p-3">
          <p className="text-sm text-ivory-300">
            <span className="font-medium text-ivory-50">{user.email}</span>
            {user.first_name && user.last_name && (
              <span className="text-ivory-500"> — {[user.first_name, user.last_name].join(' ')}</span>
            )}
          </p>
        </div>
        {isProtected && (
          <p className="text-sm text-signal-red">Ce compte admin principal ne peut pas être supprimé.</p>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={onClose} className="border-night-700 bg-night-800 text-ivory-50">Annuler</Button>
          <Button variant="destructive" onClick={handleDelete} disabled={isProtected || deleting} className="bg-signal-red hover:bg-signal-red/90">
            {deleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Supprimer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
