/**
 * learning-live.ts — Colle entre le dashboard et `src/lib/learning.ts`.
 *
 *  - `ensureDemoProgress()` : progression initiale du compte démo
 *    (1 formation terminée avec attestation, 2 en cours, 9 non commencées),
 *    semée une seule fois via l'API publique de learning.ts.
 *  - `useLearningSnapshot()` : relit les données réelles à chaque montage
 *    et sur événement `storage` / `focus` (retour d'onglet).
 *  - Helpers de formatage (durées, dates mono) et d'activité récente.
 */

import { useEffect, useState } from 'react'
import {
  getCertificates,
  getEnrolledFormations,
  getFlatLessons,
  getFormation,
  markLessonComplete,
  saveQcmResult,
} from '@/lib/learning'
import type { Certificate, EnrolledFormation } from '@/lib/learning'

/* ------------------------------------------------------------------ */
/* Graine de démonstration                                             */
/* ------------------------------------------------------------------ */

const SEED_FLAG = 'prorisk.learning.demo-seeded'

/** Marque les `count` premières leçons d'une formation comme terminées. */
function seedLessons(formationId: string, count: number): void {
  const formation = getFormation(formationId)
  if (!formation) return
  const flat = getFlatLessons(formation)
  for (const lesson of flat.slice(0, count)) {
    markLessonComplete(formationId, lesson.id)
  }
}

function seedFraction(formationId: string, fraction: number): void {
  const formation = getFormation(formationId)
  if (!formation) return
  const total = getFlatLessons(formation).length
  seedLessons(formationId, Math.max(1, Math.round(total * fraction)))
}

/**
 * Seme la progression de démonstration si le compte est vierge :
 *  - Risques Plomb — Essentiel : terminée, QCM validé 16/20 (attestation) ;
 *  - Risques Amiante — Complet : ~45 % ;
 *  - Silice Cristalline — Essentiel : ~20 %.
 * N'écrase jamais une progression existante ; après un reset volontaire
 * (drapeau posé), la graine n'est pas rejouée.
 */
export function ensureDemoProgress(): void {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') return
  try {
    if (window.localStorage.getItem(SEED_FLAG)) return
    const hasAnyProgress = getEnrolledFormations().some(
      (e) => e.progress.completedCount > 0 || e.progress.attempts > 0,
    )
    if (!hasAnyProgress) {
      const plomb = getFormation('plomb-essentiel')
      if (plomb) seedLessons('plomb-essentiel', getFlatLessons(plomb).length)
      saveQcmResult('plomb-essentiel', 16)
      seedFraction('amiante-complet', 0.45)
      seedFraction('silice-essentiel', 0.2)
    }
    window.localStorage.setItem(SEED_FLAG, '1')
  } catch {
    // Stockage indisponible (mode privé, quota) : on ignore silencieusement.
  }
}

/* ------------------------------------------------------------------ */
/* Snapshot temps réel                                                 */
/* ------------------------------------------------------------------ */

export interface LearningSnapshot {
  enrolled: EnrolledFormation[]
  certificates: Certificate[]
}

function readSnapshot(): LearningSnapshot {
  return { enrolled: getEnrolledFormations(), certificates: getCertificates() }
}

/**
 * Données réelles du parcours, relues à chaque montage et sur
 * événement `storage` (autre onglet) / `focus` (retour sur la page).
 */
export function useLearningSnapshot(): LearningSnapshot {
  const [snapshot, setSnapshot] = useState<LearningSnapshot>(() => {
    ensureDemoProgress()
    return readSnapshot()
  })

  useEffect(() => {
    const refresh = () => setSnapshot(readSnapshot())
    refresh()
    window.addEventListener('storage', refresh)
    window.addEventListener('focus', refresh)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener('focus', refresh)
    }
  }, [])

  return snapshot
}

/* ------------------------------------------------------------------ */
/* Stats dérivées                                                      */
/* ------------------------------------------------------------------ */

export interface DashboardStats {
  /** Formations avec 0 < progression < 100 %. */
  actives: number
  /** Formations dont toutes les leçons sont terminées (100 %). */
  terminees: number
  /** Attestations obtenues (QCM validés). */
  attestations: number
  /** Somme des durées des leçons terminées, en minutes. */
  minutesFormation: number
}

export function computeStats(snapshot: LearningSnapshot): DashboardStats {
  let actives = 0
  let terminees = 0
  let minutesFormation = 0
  for (const { formation, progress } of snapshot.enrolled) {
    if (progress.percent >= 100) terminees += 1
    else if (progress.percent > 0) actives += 1
    const done = new Set(progress.completedLessons)
    for (const module of formation.modules) {
      for (const lesson of module.lecons) {
        if (done.has(lesson.id)) minutesFormation += lesson.dureeMin
      }
    }
  }
  return {
    actives,
    terminees,
    attestations: snapshot.certificates.length,
    minutesFormation,
  }
}

/** `3H25` — format mono compact des durées. */
export function formatMinutes(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  return `${h}H${m.toString().padStart(2, '0')}`
}

/** `2 heures` → `2H` (métadonnée mono des cartes formation). */
export function formatDureeCompacte(duree: string): string {
  return duree.replace(/\s*heures?/i, 'H').toUpperCase()
}

/* ------------------------------------------------------------------ */
/* Activité récente (dérivée de la progression réelle)                 */
/* ------------------------------------------------------------------ */

export type ActivityKind = 'lesson' | 'qcm' | 'certificate'

export interface ActivityItem {
  id: string
  kind: ActivityKind
  text: string
  /** Horodatage réel (attestations) ou null (progression en cours). */
  date: Date | null
}

/** Construit le journal d'activité depuis les données de progression. */
export function buildActivity(snapshot: LearningSnapshot): ActivityItem[] {
  const items: ActivityItem[] = []

  for (const cert of snapshot.certificates) {
    const formation = getFormation(cert.formationId)
    const titre = formation ? `${formation.themeTitre} — ${formation.niveauLabel}` : cert.formationId
    const date = new Date(cert.dateObtention)
    items.push({
      id: `qcm-${cert.formationId}`,
      kind: 'qcm',
      text: `QCM validé : ${titre} (${cert.score}/20)`,
      date,
    })
    items.push({
      id: `cert-${cert.formationId}`,
      kind: 'certificate',
      text: `Attestation obtenue : ${cert.numero}`,
      date,
    })
  }

  for (const { formation, progress } of snapshot.enrolled) {
    if (progress.completedCount === 0 || progress.certificate) continue
    items.push({
      id: `prog-${formation.id}`,
      kind: 'lesson',
      text: `Leçons terminées : ${progress.completedCount}/${progress.totalLessons} — ${formation.themeTitre} — ${formation.niveauLabel}`,
      date: null,
    })
  }

  return items
    .sort((a, b) => {
      if (a.date && b.date) return b.date.getTime() - a.date.getTime()
      if (a.date) return -1
      if (b.date) return 1
      return a.id.localeCompare(b.id)
    })
    .slice(0, 6)
}

/** `12 MARS · 14:32` — horodatage mono uppercase. */
export function formatActivityDate(date: Date): string {
  const day = date.getDate()
  const month = date.toLocaleDateString('fr-FR', { month: 'long' })
  const time = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  return `${day} ${month} · ${time}`.toUpperCase()
}

/** `16 mars 2026` — date longue des attestations. */
export function formatDateLongue(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}
