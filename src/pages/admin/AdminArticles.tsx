/**
 * Page admin — Gestion des articles
 * CRUD complet : liste, création, édition, suppression
 * Filtres par catégorie, statut (gratuit/premium), recherche par titre
 */

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Plus, Pencil, Trash2, Search, Eye, EyeOff, Loader2, Image as ImageIcon } from 'lucide-react'
import { toast } from 'sonner'
import {
  type AdminArticle,
  getArticles,
  createArticle,
  updateArticle,
  deleteArticle,
} from '@/lib/admin-api'

// Catégories disponibles
const CATEGORIES = [
  { value: 'reglementation', label: 'Réglementation' },
  { value: 'prevention', label: 'Prévention' },
  { value: 'actualite', label: 'Actualité' },
  { value: 'financement', label: 'Financement' },
]

// Génère un slug kebab-case depuis un titre
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

// Formulaire vide pour un nouvel article
function emptyArticle(): Partial<AdminArticle> {
  return {
    slug: '',
    title: '',
    excerpt: '',
    content: '',
    image_url: '',
    category: 'reglementation',
    tags: [],
    is_premium: true,
    reading_time: 5,
    published: false,
  }
}

export default function AdminArticles() {
  const [articles, setArticles] = useState<AdminArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [filterPremium, setFilterPremium] = useState<string>('all')

  // Dialog édition
  const [editOpen, setEditOpen] = useState(false)
  const [editData, setEditData] = useState<Partial<AdminArticle>>(emptyArticle())
  const [editIsNew, setEditIsNew] = useState(false)
  const [editSaving, setEditSaving] = useState(false)
  const [tagsInput, setTagsInput] = useState('')

  // Dialog suppression
  const [deleteTarget, setDeleteTarget] = useState<AdminArticle | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  // Chargement des articles
  const loadArticles = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getArticles()
      setArticles(data)
    } catch (err) {
      toast.error('Erreur lors du chargement des articles')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadArticles() }, [loadArticles])

  // Filtrage côté client
  const filtered = useMemo(() => {
    return articles.filter(a => {
      if (search && !a.title.toLowerCase().includes(search.toLowerCase())) return false
      if (filterCategory !== 'all' && a.category !== filterCategory) return false
      if (filterPremium === 'free' && a.is_premium) return false
      if (filterPremium === 'premium' && !a.is_premium) return false
      return true
    })
  }, [articles, search, filterCategory, filterPremium])

  // Ouvrir le dialog pour un nouvel article
  function handleNew() {
    setEditData(emptyArticle())
    setTagsInput('')
    setEditIsNew(true)
    setEditOpen(true)
  }

  // Ouvrir le dialog pour éditer un article existant
  function handleEdit(article: AdminArticle) {
    setEditData({ ...article })
    setTagsInput(Array.isArray(article.tags) ? article.tags.join(', ') : '')
    setEditIsNew(false)
    setEditOpen(true)
  }

  // Générer le slug depuis le titre
  function handleGenerateSlug() {
    if (editData.title) {
      setEditData(prev => ({ ...prev, slug: generateSlug(prev.title || '') }))
    }
  }

  // Enregistrer l'article
  async function handleSave() {
    if (!editData.title?.trim()) {
      toast.error('Le titre est requis')
      return
    }
    if (!editData.slug?.trim()) {
      toast.error('Le slug est requis')
      return
    }

    setEditSaving(true)
    try {
      // Convertir les tags
      const tags = tagsInput
        .split(',')
        .map(t => t.trim())
        .filter(Boolean)

      const payload = {
        slug: editData.slug!,
        title: editData.title!,
        excerpt: editData.excerpt || '',
        content: editData.content || '',
        image_url: editData.image_url || '',
        category: editData.category || 'reglementation',
        tags,
        is_premium: editData.is_premium ?? true,
        reading_time: editData.reading_time ?? 5,
        published: editData.published ?? false,
      }

      if (editIsNew) {
        await createArticle(payload)
        toast.success('Article créé')
      } else {
        await updateArticle(editData.id!, payload)
        toast.success('Article mis à jour')
      }
      setEditOpen(false)
      loadArticles()
    } catch (err: any) {
      toast.error(err?.message || 'Erreur lors de la sauvegarde')
    } finally {
      setEditSaving(false)
    }
  }

  // Supprimer l'article
  async function handleDelete() {
    if (!deleteTarget) return
    setDeleteLoading(true)
    try {
      await deleteArticle(deleteTarget.id)
      toast.success('Article supprimé')
      setDeleteTarget(null)
      loadArticles()
    } catch (err) {
      toast.error('Erreur lors de la suppression')
    } finally {
      setDeleteLoading(false)
    }
  }

  // Label de catégorie
  function categoryLabel(cat: string | null) {
    return CATEGORIES.find(c => c.value === cat)?.label || cat || '—'
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestion des articles</h1>
          <p className="text-sm text-slate-500 mt-1">
            {filtered.length} article{filtered.length > 1 ? 's' : ''} {filterCategory !== 'all' || filterPremium !== 'all' || search ? '(filtrés)' : 'au total'}
          </p>
        </div>
        <Button onClick={handleNew}>
          <Plus className="w-4 h-4 mr-2" />
          Nouvel article
        </Button>
      </div>

      {/* Filtres */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-3">
            {/* Recherche */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Rechercher par titre..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            {/* Catégorie */}
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes catégories</SelectItem>
                {CATEGORIES.map(c => (
                  <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {/* Statut premium */}
            <Select value={filterPremium} onValueChange={setFilterPremium}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous</SelectItem>
                <SelectItem value="free">Gratuit</SelectItem>
                <SelectItem value="premium">Premium</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Liste des articles */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
        </div>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent className="pt-6 text-center text-slate-500 py-12">
            Aucun article trouvé
          </CardContent>
        </Card>
      ) : (
        <Card>
          <ScrollArea className="h-[600px]">
            <table className="w-full">
              <thead className="sticky top-0 bg-slate-50 border-b">
                <tr className="text-left text-xs font-medium text-slate-500 uppercase">
                  <th className="px-4 py-3">Image</th>
                  <th className="px-4 py-3">Titre</th>
                  <th className="px-4 py-3">Catégorie</th>
                  <th className="px-4 py-3">Statut</th>
                  <th className="px-4 py-3">Lecture</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map(article => (
                  <tr key={article.id} className="hover:bg-slate-50/50">
                    {/* Image */}
                    <td className="px-4 py-3">
                      {article.image_url ? (
                        <img
                          src={article.image_url}
                          alt=""
                          className="w-12 h-12 rounded object-cover"
                          onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                        />
                      ) : (
                        <div className="w-12 h-12 rounded bg-slate-100 flex items-center justify-center">
                          <ImageIcon className="w-5 h-5 text-slate-300" />
                        </div>
                      )}
                    </td>
                    {/* Titre */}
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900 text-sm line-clamp-1">{article.title}</div>
                      <div className="text-xs text-slate-400 line-clamp-1">{article.slug}</div>
                    </td>
                    {/* Catégorie */}
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="text-xs">
                        {categoryLabel(article.category)}
                      </Badge>
                    </td>
                    {/* Statut */}
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        {article.is_premium ? (
                          <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-xs">Premium</Badge>
                        ) : (
                          <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 text-xs">Gratuit</Badge>
                        )}
                        {article.published ? (
                          <Badge className="bg-blue-100 text-blue-700 border-blue-200 text-xs">
                            <Eye className="w-3 h-3 mr-1" />Publié
                          </Badge>
                        ) : (
                          <Badge className="bg-slate-100 text-slate-500 border-slate-200 text-xs">
                            <EyeOff className="w-3 h-3 mr-1" />Brouillon
                          </Badge>
                        )}
                      </div>
                    </td>
                    {/* Temps de lecture */}
                    <td className="px-4 py-3 text-sm text-slate-500">{article.reading_time} min</td>
                    {/* Date */}
                    <td className="px-4 py-3 text-sm text-slate-500">
                      {new Date(article.created_at).toLocaleDateString('fr-FR')}
                    </td>
                    {/* Actions */}
                    <td className="px-4 py-3 text-right">
                      <div className="flex gap-1 justify-end">
                        <Button variant="ghost" size="icon" onClick={() => handleEdit(article)}>
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-700"
                          onClick={() => setDeleteTarget(article)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollArea>
        </Card>
      )}

      {/* Dialog édition */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editIsNew ? 'Nouvel article' : 'Modifier l\'article'}</DialogTitle>
            <DialogDescription>
              {editIsNew ? 'Créer un nouvel article dans la base de données.' : 'Modifier les informations de l\'article.'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            {/* Titre */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Titre *</label>
              <Input
                value={editData.title || ''}
                onChange={e => setEditData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Titre de l'article"
              />
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Slug *</label>
              <div className="flex gap-2">
                <Input
                  value={editData.slug || ''}
                  onChange={e => setEditData(prev => ({ ...prev, slug: e.target.value }))}
                  placeholder="slug-de-l-article"
                  className="flex-1"
                />
                <Button variant="outline" size="sm" onClick={handleGenerateSlug} type="button">
                  Générer
                </Button>
              </div>
            </div>

            {/* Extrait */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Extrait</label>
              <Textarea
                value={editData.excerpt || ''}
                onChange={e => setEditData(prev => ({ ...prev, excerpt: e.target.value }))}
                placeholder="Résumé court de l'article"
                rows={2}
              />
            </div>

            {/* Contenu */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Contenu (HTML)</label>
              <Textarea
                value={editData.content || ''}
                onChange={e => setEditData(prev => ({ ...prev, content: e.target.value }))}
                placeholder="Contenu complet de l'article en HTML..."
                rows={12}
                className="font-mono text-xs"
              />
            </div>

            {/* Image URL */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium">URL de l'image</label>
              <Input
                value={editData.image_url || ''}
                onChange={e => setEditData(prev => ({ ...prev, image_url: e.target.value }))}
                placeholder="https://..."
              />
              {editData.image_url && (
                <img
                  src={editData.image_url}
                  alt="Aperçu"
                  className="mt-2 h-24 rounded object-cover"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                />
              )}
            </div>

            {/* Catégorie + Temps de lecture */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Catégorie</label>
                <Select
                  value={editData.category || 'reglementation'}
                  onValueChange={v => setEditData(prev => ({ ...prev, category: v }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map(c => (
                      <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Temps de lecture (min)</label>
                <Input
                  type="number"
                  min={1}
                  value={editData.reading_time || 5}
                  onChange={e => setEditData(prev => ({ ...prev, reading_time: parseInt(e.target.value) || 5 }))}
                />
              </div>
            </div>

            {/* Tags */}
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Tags (séparés par des virgules)</label>
              <Input
                value={tagsInput}
                onChange={e => setTagsInput(e.target.value)}
                placeholder="amiante, réglementation, BTP"
              />
            </div>

            {/* Switches */}
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <Switch
                  id="is_premium"
                  checked={editData.is_premium ?? true}
                  onCheckedChange={v => setEditData(prev => ({ ...prev, is_premium: v }))}
                />
                <label htmlFor="is_premium" className="text-sm font-medium">Premium</label>
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  id="published"
                  checked={editData.published ?? false}
                  onCheckedChange={v => setEditData(prev => ({ ...prev, published: v }))}
                />
                <label htmlFor="published" className="text-sm font-medium">Publié</label>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>Annuler</Button>
            <Button onClick={handleSave} disabled={editSaving}>
              {editSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              {editIsNew ? 'Créer' : 'Enregistrer'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Dialog confirmation suppression */}
      <AlertDialog open={!!deleteTarget} onOpenChange={open => !open && setDeleteTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer cet article ?</AlertDialogTitle>
            <AlertDialogDescription>
              Vous allez supprimer l'article « {deleteTarget?.title} ». Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
              disabled={deleteLoading}
            >
              {deleteLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
