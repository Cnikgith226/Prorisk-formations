/**
 * Page Système — Contrôle des APIs, scraping et avis Google
 */
import { useState, useEffect, useCallback, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Loader2, RefreshCw, Play, Clock, CheckCircle2, XCircle, AlertCircle, Database, CreditCard, Mail } from 'lucide-react'
import { toast } from 'sonner'
import {
  getSystemStatus,
  runScrape,
  scheduleScrape,
  getScrapeLogs,
  refreshReviews,
  getScheduledTasks,
  type SystemStatus,
  type ScrapeLog,
  type ScheduledTask,
} from '@/lib/admin-api'

export default function AdminSystem() {
  // État du statut des APIs
  const [status, setStatus] = useState<SystemStatus | null>(null)
  const [statusLoading, setStatusLoading] = useState(true)

  // État du scraping
  const [scrapeRunning, setScrapeRunning] = useState(false)
  const [scrapeLogs, setScrapeLogs] = useState<ScrapeLog[]>([])
  const [logsLoading, setLogsLoading] = useState(true)

  // État des avis Google
  const [reviewsRefreshing, setReviewsRefreshing] = useState(false)
  const [lastReviewsCount, setLastReviewsCount] = useState<number | null>(null)

  // État de la planification
  const [scheduledTasks, setScheduledTasks] = useState<ScheduledTask[]>([])
  const [scheduleTaskType, setScheduleTaskType] = useState('scraping')
  const [scheduleFrequency, setScheduleFrequency] = useState<'daily' | 'weekly' | 'disabled'>('daily')
  const [scheduleEnabled, setScheduleEnabled] = useState(false)
  const [scheduleHour, setScheduleHour] = useState('03:00')
  const [scheduleSaving, setScheduleSaving] = useState(false)

  // Ref pour le polling du scraping
  const scrapePollRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Chargement initial du statut
  const loadStatus = useCallback(async () => {
    try {
      const data = await getSystemStatus()
      setStatus(data)
    } catch {
      // Silencieux pour le refresh auto
    } finally {
      setStatusLoading(false)
    }
  }, [])

  // Chargement des logs
  const loadLogs = useCallback(async () => {
    try {
      const data = await getScrapeLogs()
      setScrapeLogs(data)
      // Trouver le dernier log d'avis Google pour afficher le count
      const lastReviewLog = data.find(l => l.task_type === 'google_reviews' && l.status === 'success')
      if (lastReviewLog?.items_count) {
        setLastReviewsCount(lastReviewLog.items_count)
      }
    } catch {
      // Silencieux
    } finally {
      setLogsLoading(false)
    }
  }, [])

  // Chargement des tâches planifiées
  const loadScheduledTasks = useCallback(async () => {
    try {
      const data = await getScheduledTasks()
      setScheduledTasks(data)
      // Pré-remplir le formulaire avec la première tâche si elle existe
      if (data.length > 0) {
        const task = data[0]
        setScheduleTaskType(task.task_type)
        setScheduleFrequency(task.frequency as 'daily' | 'weekly' | 'disabled')
        setScheduleEnabled(task.enabled)
        if (task.config && typeof task.config === 'object' && 'hour' in task.config) {
          setScheduleHour(task.config.hour as string)
        }
      }
    } catch {
      // Silencieux
    }
  }, [])

  // Effet initial + refresh auto du statut (30s)
  useEffect(() => {
    loadStatus()
    loadLogs()
    loadScheduledTasks()

    const interval = setInterval(loadStatus, 30000)
    return () => clearInterval(interval)
  }, [loadStatus, loadLogs, loadScheduledTasks])

  // Nettoyage du polling au démontage
  useEffect(() => {
    return () => {
      if (scrapePollRef.current) {
        clearInterval(scrapePollRef.current)
      }
    }
  }, [])

  // Rafraîchir les avis Google
  const handleRefreshReviews = async () => {
    setReviewsRefreshing(true)
    try {
      const result = await refreshReviews()
      setLastReviewsCount(result.reviews_count)
      toast.success(`Avis Google rafraîchis : ${result.reviews_count} avis`)
      loadLogs()
    } catch {
      toast.error('Erreur lors du rafraîchissement des avis')
    } finally {
      setReviewsRefreshing(false)
    }
  }

  // Lancer le scraping
  const handleRunScrape = async () => {
    setScrapeRunning(true)
    try {
      const result = await runScrape()
      toast.info('Scraping lancé, en attente du résultat...')

      // Polling pour attendre la fin du scraping (max 60s)
      let elapsed = 0
      const maxTime = 60000
      const pollInterval = 3000

      scrapePollRef.current = setInterval(async () => {
        elapsed += pollInterval
        if (elapsed >= maxTime) {
          if (scrapePollRef.current) clearInterval(scrapePollRef.current)
          setScrapeRunning(false)
          toast.error('Timeout : le scraping prend trop de temps')
          loadLogs()
          return
        }

        try {
          const logs = await getScrapeLogs()
          setScrapeLogs(logs)

          // Chercher le log qu'on vient de créer
          const currentLog = logs.find(l => l.id === result.log_id)
          if (currentLog && currentLog.status !== 'running') {
            if (scrapePollRef.current) clearInterval(scrapePollRef.current)
            setScrapeRunning(false)

            if (currentLog.status === 'success') {
              toast.success(`Scraping terminé : ${currentLog.items_count} items récupérés`)
            } else {
              toast.error(`Erreur scraping : ${currentLog.error || 'Erreur inconnue'}`)
            }
          }
        } catch {
          // Continuer le polling
        }
      }, pollInterval)
    } catch {
      setScrapeRunning(false)
      toast.error('Erreur lors du lancement du scraping')
    }
  }

  // Enregistrer la planification
  const handleSaveSchedule = async () => {
    setScheduleSaving(true)
    try {
      await scheduleScrape({
        task_type: scheduleTaskType,
        frequency: scheduleFrequency,
        enabled: scheduleEnabled,
        config: { hour: scheduleHour },
      })
      toast.success('Planification enregistrée')
      loadScheduledTasks()
    } catch {
      toast.error('Erreur lors de la sauvegarde')
    } finally {
      setScheduleSaving(false)
    }
  }

  // Formater la date en français
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '-'
    return new Date(dateStr).toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  // Formater l'uptime
  const formatUptime = (seconds: number) => {
    const days = Math.floor(seconds / 86400)
    const hours = Math.floor((seconds % 86400) / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    if (days > 0) return `${days}j ${hours}h ${mins}m`
    if (hours > 0) return `${hours}h ${mins}m`
    return `${mins}m`
  }

  // Badge de statut pour les logs
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success':
        return <Badge className="bg-green-500">Succès</Badge>
      case 'error':
        return <Badge className="bg-red-500">Erreur</Badge>
      case 'running':
        return <Badge className="bg-yellow-500">En cours</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  // Indicateur de statut API
  const getApiIndicator = (apiStatus: { status: string; message?: string; latency_ms?: number }) => {
    const isOk = apiStatus.status === 'ok'
    return (
      <div className="flex items-center gap-2">
        {isOk ? (
          <CheckCircle2 className="h-5 w-5 text-green-500" />
        ) : (
          <XCircle className="h-5 w-5 text-red-500" />
        )}
        <span className={isOk ? 'text-green-700' : 'text-red-700'}>
          {isOk ? 'Opérationnel' : 'Erreur'}
        </span>
        {apiStatus.latency_ms !== undefined && (
          <span className="text-sm text-muted-foreground">({apiStatus.latency_ms}ms)</span>
        )}
        {!isOk && apiStatus.message && (
          <span className="text-sm text-red-600">— {apiStatus.message}</span>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Système</h1>
          <p className="text-muted-foreground">Contrôle des APIs, scraping et avis Google</p>
        </div>
        <Button variant="outline" onClick={() => { loadStatus(); loadLogs() }}>
          <RefreshCw className="mr-2 h-4 w-4" />
          Tout rafraîchir
        </Button>
      </div>

      {/* Section 1 : Statut des APIs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            Statut des APIs
          </CardTitle>
          <CardDescription>
            État des services externes connectés
            {status && (
              <span className="ml-2">
                • Uptime : {formatUptime(status.server_uptime)}
                • Dernière vérification : {formatDate(status.timestamp)}
              </span>
            )}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {statusLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : status ? (
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Database className="h-8 w-8 text-blue-500" />
                    <span className="font-semibold">TiDB Database</span>
                  </div>
                  {getApiIndicator(status.apis.tidb)}
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-2">
                    <CreditCard className="h-8 w-8 text-purple-500" />
                    <span className="font-semibold">Stripe</span>
                  </div>
                  {getApiIndicator(status.apis.stripe)}
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Mail className="h-8 w-8 text-orange-500" />
                    <span className="font-semibold">Zoho SMTP</span>
                  </div>
                  {getApiIndicator(status.apis.zoho_smtp)}
                </CardContent>
              </Card>
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">Impossible de charger le statut</p>
          )}
        </CardContent>
      </Card>

      {/* Section 2 : Avis Google */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <RefreshCw className="h-5 w-5" />
            Avis Google
          </CardTitle>
          <CardDescription>
            Rafraîchir manuellement les avis Google Places
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Dernier comptage</p>
              <p className="text-2xl font-bold">
                {lastReviewsCount !== null ? `${lastReviewsCount} avis` : 'Aucun'}
              </p>
            </div>
            <Button
              onClick={handleRefreshReviews}
              disabled={reviewsRefreshing}
            >
              {reviewsRefreshing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Rafraîchissement...
                </>
              ) : (
                <>
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Rafraîchir les avis
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Section 3 : Scraping */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* 3a : Lancement manuel */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="h-5 w-5" />
              Lancement manuel
            </CardTitle>
            <CardDescription>
              Lancer le scraping immédiatement
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleRunScrape}
              disabled={scrapeRunning}
              className="w-full"
            >
              {scrapeRunning ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Scraping en cours...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Lancer le scraping maintenant
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* 3b : Planification */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Planification
            </CardTitle>
            <CardDescription>
              Configurer l'exécution automatique
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Type de tâche</Label>
                  <Select value={scheduleTaskType} onValueChange={setScheduleTaskType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="scraping">Scraping</SelectItem>
                      <SelectItem value="google_reviews">Avis Google</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Fréquence</Label>
                  <Select
                    value={scheduleFrequency}
                    onValueChange={(v) => setScheduleFrequency(v as 'daily' | 'weekly' | 'disabled')}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="disabled">Désactivé</SelectItem>
                      <SelectItem value="daily">Quotidien</SelectItem>
                      <SelectItem value="weekly">Hebdomadaire</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Heure d'exécution</Label>
                <Input
                  type="time"
                  value={scheduleHour}
                  onChange={(e) => setScheduleHour(e.target.value)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="schedule-enabled">Activer la planification</Label>
                <Switch
                  id="schedule-enabled"
                  checked={scheduleEnabled}
                  onCheckedChange={setScheduleEnabled}
                />
              </div>
              <Button
                onClick={handleSaveSchedule}
                disabled={scheduleSaving}
                className="w-full"
              >
                {scheduleSaving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Enregistrement...
                  </>
                ) : (
                  'Enregistrer la planification'
                )}
              </Button>
              {scheduledTasks.length > 0 && scheduledTasks[0].next_run && (
                <p className="text-sm text-muted-foreground text-center">
                  Prochaine exécution : {formatDate(scheduledTasks[0].next_run)}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 3c : Logs des lancements */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Logs des lancements</CardTitle>
              <CardDescription>20 derniers logs de scraping et rafraîchissements</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={loadLogs} disabled={logsLoading}>
              {logsLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {logsLoading && scrapeLogs.length === 0 ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : scrapeLogs.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">Aucun log disponible</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date début</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Items</TableHead>
                  <TableHead>Erreur</TableHead>
                  <TableHead>Date fin</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scrapeLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>{formatDate(log.started_at)}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{log.task_type}</Badge>
                    </TableCell>
                    <TableCell>{getStatusBadge(log.status)}</TableCell>
                    <TableCell className="text-right">
                      {log.items_count ?? '-'}
                    </TableCell>
                    <TableCell>
                      {log.error && (
                        <span className="text-red-600 text-sm">{log.error}</span>
                      )}
                    </TableCell>
                    <TableCell>{formatDate(log.completed_at)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
