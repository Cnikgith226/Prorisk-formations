/**
 * Page admin Formations — Éditeur de slides
 * Permet de gérer les slides de chaque formation (modifier, réinitialiser)
 */
import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Loader2, Pencil, RotateCcw, Eye, ChevronRight, BookOpen, AlertTriangle } from 'lucide-react'
import { toast } from 'sonner'
import {
  getFormations,
  getFormationSlides,
  updateSlide,
  resetFormationSlides,
  type AdminFormation,
  type FormationSlide,
} from '@/lib/admin-api'

// Structure des thématiques pour l'affichage groupé
const THEMATIQUES = [
  { id: 'sst', label: 'SST — Sauveteur Secouriste du Travail' },
  { id: 'plomb', label: 'Plomb — Risque plomb' },
  { id: 'amiante', label: 'Amiante — Risque amiante' },
  { id: 'silice', label: 'Silice — Risque silice' },
  { id: 'curage', label: 'Curage — Opérations de curage' },
]

export default function AdminFormations() {
  // État principal
  const [formations, setFormations] = useState<AdminFormation[]>([])
  const [selectedKey, setSelectedKey] = useState<string | null>(null)
  const [slides, setSlides] = useState<FormationSlide[]>([])
  const [loadingFormations, setLoadingFormations] = useState(true)
  const [loadingSlides, setLoadingSlides] = useState(false)

  // État édition slide
  const [editingSlide, setEditingSlide] = useState<FormationSlide | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const [editImageUrl, setEditImageUrl] = useState('')
  const [saving, setSaving] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  // État reset
  const [resetTarget, setResetTarget] = useState<'all' | 'single' | null>(null)
  const [resetting, setResetting] = useState(false)

  // Charger les formations au montage
  useEffect(() => {
    loadFormations()
  }, [])

  // Charger les slides quand une formation est sélectionnée
  useEffect(() => {
    if (selectedKey) {
      loadSlides(selectedKey)
    }
  }, [selectedKey])

  const loadFormations = async () => {
    setLoadingFormations(true)
    try {
      const data = await getFormations()
      setFormations(data.formations)
    } catch (err) {
      toast.error('Erreur lors du chargement des formations')
      console.error(err)
    } finally {
      setLoadingFormations(false)
    }
  }

  const loadSlides = async (key: string) => {
    setLoadingSlides(true)
    try {
      const data = await getFormationSlides(key)
      setSlides(data.slides)
    } catch (err) {
      toast.error('Erreur lors du chargement des slides')
      console.error(err)
    } finally {
      setLoadingSlides(false)
    }
  }

  // Ouvrir le dialog d'édition
  const openEditDialog = (slide: FormationSlide) => {
    setEditingSlide(slide)
    setEditTitle(slide.title ?? '')
    setEditContent(slide.content ?? '')
    setEditImageUrl(slide.image_url ?? '')
    setShowPreview(false)
  }

  // Fermer le dialog d'édition
  const closeEditDialog = () => {
    setEditingSlide(null)
    setEditTitle('')
    setEditContent('')
    setEditImageUrl('')
    setShowPreview(false)
  }

  // Sauvegarder une slide
  const handleSaveSlide = async () => {
    if (!editingSlide || !selectedKey) return
    setSaving(true)
    try {
      await updateSlide(selectedKey, editingSlide.index, {
        title: editTitle,
        content: editContent,
        image_url: editImageUrl || undefined,
      })
      toast.success('Slide enregistrée')
      closeEditDialog()
      // Recharger les slides
      await loadSlides(selectedKey)
      await loadFormations() // Rafraîchir le compteur de slides custom
    } catch (err) {
      toast.error('Erreur lors de la sauvegarde')
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  // Réinitialiser les slides
  const handleReset = async () => {
    if (!selectedKey) return
    setResetting(true)
    try {
      await resetFormationSlides(selectedKey)
      toast.success('Slides réinitialisées à la version par défaut')
      setResetTarget(null)
      await loadSlides(selectedKey)
      await loadFormations()
    } catch (err) {
      toast.error('Erreur lors de la réinitialisation')
      console.error(err)
    } finally {
      setResetting(false)
    }
  }

  // Réinitialiser toutes les formations
  const handleResetAll = async () => {
    setResetting(true)
    try {
      // Réinitialiser chaque formation une par une
      for (const f of formations) {
        if (f.customSlidesCount > 0) {
          await resetFormationSlides(f.key)
        }
      }
      toast.success('Toutes les formations réinitialisées')
      setResetTarget(null)
      if (selectedKey) {
        await loadSlides(selectedKey)
      }
      await loadFormations()
    } catch (err) {
      toast.error('Erreur lors de la réinitialisation')
      console.error(err)
    } finally {
      setResetting(false)
    }
  }

  // Formation sélectionnée
  const selectedFormation = formations.find(f => f.key === selectedKey)
  const hasCustomSlides = selectedFormation ? selectedFormation.customSlidesCount > 0 : false

  // Grouper les formations par thématique
  const formationsByThematique = THEMATIQUES.map(t => ({
    ...t,
    formations: formations.filter(f => f.thematique === t.id),
  }))

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Gestion des formations</h1>
          <p className="text-muted-foreground mt-1">
            Modifier les slides des formations. Les modifications sont immédiatement visibles pour les apprenants.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => setResetTarget('all')}
          disabled={resetting || !formations.some(f => f.customSlidesCount > 0)}
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Rétablir toutes les versions par défaut
        </Button>
      </div>

      {/* Contenu en deux colonnes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Colonne gauche : Liste des formations */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Formations
            </CardTitle>
            <CardDescription>
              Sélectionnez une formation pour modifier ses slides
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loadingFormations ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <ScrollArea className="h-[600px] pr-3">
                <div className="space-y-4">
                  {formationsByThematique.map(thematique => (
                    <div key={thematique.id} className="space-y-2">
                      <h3 className="text-sm font-medium text-muted-foreground px-2">
                        {thematique.label}
                      </h3>
                      <div className="space-y-1">
                        {thematique.formations.map(formation => (
                          <button
                            key={formation.key}
                            onClick={() => setSelectedKey(formation.key)}
                            className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between group ${
                              selectedKey === formation.key
                                ? 'bg-primary text-primary-foreground'
                                : 'hover:bg-muted'
                            }`}
                          >
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium truncate">
                                {formation.title}
                              </div>
                              <div className={`text-xs ${
                                selectedKey === formation.key ? 'text-primary-foreground/70' : 'text-muted-foreground'
                              }`}>
                                {formation.niveau} • {formation.duree}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 ml-2">
                              {formation.customSlidesCount > 0 && (
                                <Badge
                                  variant="secondary"
                                  className={`text-xs ${
                                    selectedKey === formation.key ? 'bg-primary-foreground/20 text-primary-foreground' : ''
                                  }`}
                                >
                                  Modifié
                                </Badge>
                              )}
                              <ChevronRight className={`h-4 w-4 ${
                                selectedKey === formation.key ? 'text-primary-foreground' : 'text-muted-foreground opacity-0 group-hover:opacity-100'
                              }`} />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>

        {/* Colonne droite : Éditeur de slides */}
        <Card className="lg:col-span-2">
          {!selectedKey ? (
            <div className="flex flex-col items-center justify-center h-[600px] text-muted-foreground">
              <BookOpen className="h-12 w-12 mb-4 opacity-50" />
              <p className="text-lg">Sélectionnez une formation</p>
              <p className="text-sm">pour voir et modifier ses slides</p>
            </div>
          ) : (
            <>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {selectedFormation?.title}
                      {hasCustomSlides && (
                        <Badge variant="secondary">Modifié</Badge>
                      )}
                    </CardTitle>
                    <CardDescription>
                      {slides.length} slides • {selectedFormation?.niveau} • {selectedFormation?.duree}
                    </CardDescription>
                  </div>
                  {hasCustomSlides && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setResetTarget('single')}
                    >
                      <RotateCcw className="mr-2 h-4 w-4" />
                      Réinitialiser
                    </Button>
                  )}
                </div>
              </CardHeader>
              <Separator />
              <CardContent className="pt-4">
                {loadingSlides ? (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <ScrollArea className="h-[520px] pr-3">
                    <div className="space-y-3">
                      {slides.map((slide) => (
                        <Card key={slide.index} className={slide.is_custom ? 'border-primary/30 bg-primary/5' : ''}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-xs font-medium text-muted-foreground">
                                    Slide {slide.index + 1}
                                  </span>
                                  {slide.is_custom && (
                                    <Badge variant="secondary" className="text-xs">
                                      Modifié
                                    </Badge>
                                  )}
                                </div>
                                <h4 className="font-medium truncate">
                                  {slide.title || '(sans titre)'}
                                </h4>
                                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                                  {slide.content || '(sans contenu)'}
                                </p>
                                {slide.image_url && (
                                  <p className="text-xs text-muted-foreground mt-1 truncate">
                                    🖼️ {slide.image_url}
                                  </p>
                                )}
                              </div>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => openEditDialog(slide)}
                              >
                                <Pencil className="mr-2 h-4 w-4" />
                                Modifier
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </>
          )}
        </Card>
      </div>

      {/* Dialog d'édition de slide */}
      <Dialog open={!!editingSlide} onOpenChange={(open) => !open && closeEditDialog()}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              Modifier la slide {editingSlide ? editingSlide.index + 1 : ''}
            </DialogTitle>
            <DialogDescription>
              Modifiez le contenu de cette slide. Laissez les champs vides pour utiliser la version par défaut.
            </DialogDescription>
          </DialogHeader>

          {!showPreview ? (
            <>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Titre</label>
                  <Input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    placeholder="Titre de la slide"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Contenu</label>
                  <Textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    placeholder="Contenu de la slide"
                    rows={8}
                    className="resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">URL de l'image</label>
                  <Input
                    value={editImageUrl}
                    onChange={(e) => setEditImageUrl(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                  />
                  {editImageUrl && (
                    <div className="mt-2 rounded-md overflow-hidden border">
                      <img
                        src={editImageUrl}
                        alt="Aperçu"
                        className="w-full h-32 object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none'
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
              <DialogFooter className="gap-2">
                <Button variant="outline" onClick={() => setShowPreview(true)}>
                  <Eye className="mr-2 h-4 w-4" />
                  Prévisualiser
                </Button>
                <Button variant="outline" onClick={closeEditDialog}>
                  Annuler
                </Button>
                <Button onClick={handleSaveSlide} disabled={saving}>
                  {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Enregistrer
                </Button>
              </DialogFooter>
            </>
          ) : (
            <>
              {/* Mode prévisualisation */}
              <div className="py-4">
                <div className="rounded-lg border bg-muted/30 p-6 space-y-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Eye className="h-4 w-4" />
                    Aperçu de la slide
                  </div>
                  {editImageUrl && (
                    <div className="rounded-md overflow-hidden">
                      <img
                        src={editImageUrl}
                        alt="Slide"
                        className="w-full max-h-48 object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none'
                        }}
                      />
                    </div>
                  )}
                  <h3 className="text-xl font-bold">
                    {editTitle || '(sans titre)'}
                  </h3>
                  <div className="text-sm whitespace-pre-wrap text-muted-foreground">
                    {editContent || '(sans contenu)'}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowPreview(false)}>
                  Retour à l'édition
                </Button>
                <Button onClick={handleSaveSlide} disabled={saving}>
                  {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Enregistrer
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog de confirmation reset (une formation) */}
      <AlertDialog
        open={resetTarget === 'single'}
        onOpenChange={(open) => !open && setResetTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Réinitialiser les slides
            </AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir réinitialiser toutes les slides de{' '}
              <strong>{selectedFormation?.title}</strong> à leur version par défaut ?
              <br /><br />
              Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleReset}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {resetting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Réinitialisation...
                </>
              ) : (
                'Réinitialiser'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Dialog de confirmation reset (toutes les formations) */}
      <AlertDialog
        open={resetTarget === 'all'}
        onOpenChange={(open) => !open && setResetTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              Réinitialiser toutes les formations
            </AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir réinitialiser <strong>toutes les formations</strong> à leurs versions par défaut ?
              <br /><br />
              Cette action est irréversible et affectera toutes les formations ayant des slides modifiées.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleResetAll}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {resetting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Réinitialisation...
                </>
              ) : (
                'Tout réinitialiser'
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
