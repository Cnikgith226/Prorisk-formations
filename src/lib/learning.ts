/**
 * learning.ts — Source de vérité du parcours apprenant ProRisk Formations.
 *
 * Contient :
 *  - le catalogue des 12 formations (4 thématiques × 3 niveaux), assemblé à
 *    partir des contenus mutualisés de `src/lib/learning-data/` et des
 *    métadonnées de `src/pages/formations/data.ts` ;
 *  - la persistance localStorage (clé versionnée `prorisk.learning.v1`) :
 *    progression, QCM, certificats ;
 *  - l'API fonctionnelle consommée par les pages Parcours / QCM /
 *    Attestation / Dashboard.
 *
 * Toutes les fonctions sont défensives : stockage vide ou corrompu ne
 * provoque jamais de crash.
 */

import { THEMATIQUES } from '@/pages/formations/data'
import type { Formation, FormationModule, Lesson, Niveau, QcmQuestion, ThemeId } from './learning-data/types'
import { PLOMB } from './learning-data/plomb'
import { AMIANTE } from './learning-data/amiante'
import { SILICE } from './learning-data/silice'
import { CURAGE } from './learning-data/curage'

/* ------------------------------------------------------------------ */
/* Ré-exports de types                                                 */
/* ------------------------------------------------------------------ */

export type {
  Formation,
  FormationModule,
  Lesson,
  LessonBlock,
  Niveau,
  QcmQuestion,
  ThemeContent,
  ThemeId,
} from './learning-data/types'

/* ------------------------------------------------------------------ */
/* Assemblage du catalogue (12 formations)                             */
/* ------------------------------------------------------------------ */

const NIVEAUX: { id: Niveau; label: string; moduleCount: number; duree: string; prix: number }[] = [
  { id: 'essentiel', label: 'Essentiel', moduleCount: 4, duree: '2 heures', prix: 99 },
  { id: 'complet', label: 'Complet', moduleCount: 5, duree: '4 heures', prix: 149 },
  { id: 'premium', label: 'Premium', moduleCount: 6, duree: '6 heures', prix: 199 },
]

const THEME_CONTENT = { plomb: PLOMB, amiante: AMIANTE, silice: SILICE, curage: CURAGE } as const

const THEME_SLUG_TO_ID: Record<string, ThemeId> = {
  'risques-plomb': 'plomb',
  'risques-amiante': 'amiante',
  'silice-cristalline': 'silice',
  'curage-demolition': 'curage',
}

function buildQcm(themeId: ThemeId, niveau: Niveau): QcmQuestion[] {
  const content = THEME_CONTENT[themeId]
  const fond = content.qcmFondamentales
  if (niveau === 'essentiel') return [...fond]
  if (niveau === 'complet') return [...fond.slice(0, 14), ...content.qcmIntermediaires]
  return [...fond.slice(0, 8), ...content.qcmIntermediaires, ...content.qcmExpertes]
}

const FORMATIONS: Formation[] = THEMATIQUES.flatMap((theme) => {
  const themeId = THEME_SLUG_TO_ID[theme.slug]
  if (!themeId) return []
  return NIVEAUX.map((niveau) => ({
    id: `${themeId}-${niveau.id}`,
    themeId,
    themeTitre: theme.title,
    themeSlug: theme.slug,
    accent: theme.accent,
    image: theme.image,
    niveau: niveau.id,
    niveauLabel: niveau.label,
    titre: `${theme.title} — Niveau ${niveau.label}`,
    duree: niveau.duree,
    prix: niveau.prix,
    modules: THEME_CONTENT[themeId].modules.slice(0, niveau.moduleCount),
    qcm: buildQcm(themeId, niveau.id),
  }))
})

/** Seuil de réussite du QCM. */
export const QCM_PASS_SCORE = 12
/** Nombre de questions par QCM. */
export const QCM_QUESTION_COUNT = 20

/** Liste des 12 formations. */
export function getFormations(): Formation[] {
  return FORMATIONS
}

/** Formation par identifiant (`plomb-essentiel`, …) ou undefined. */
export function getFormation(id: string | undefined): Formation | undefined {
  if (!id) return undefined
  return FORMATIONS.find((f) => f.id === id)
}

/** Toutes les leçons d'une formation, à plat, dans l'ordre des modules. */
export function getFlatLessons(formation: Formation): Lesson[] {
  return formation.modules.flatMap((m) => m.lecons)
}

/** Localise une leçon : module, index dans le module, index global. */
export function findLesson(
  formation: Formation,
  lessonId: string,
): { module: FormationModule; lessonIndex: number; flatIndex: number } | null {
  let flatIndex = 0
  for (const module of formation.modules) {
    const lessonIndex = module.lecons.findIndex((l) => l.id === lessonId)
    if (lessonIndex !== -1) return { module, lessonIndex, flatIndex: flatIndex + lessonIndex }
    flatIndex += module.lecons.length
  }
  return null
}

/* ------------------------------------------------------------------ */
/* Persistance localStorage                                            */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = 'prorisk.learning.v1'

/** Certificat / attestation obtenue. */
export interface Certificate {
  formationId: string
  /** Numéro unique déterministe, ex. `PRK-2026-0042`. */
  numero: string
  /** Date d'obtention (ISO 8601). */
  dateObtention: string
  /** Score au QCM ayant validé la formation (sur 20). */
  score: number
}

/** État brut persisté par formation. */
export interface FormationState {
  /** Identifiants des leçons marquées terminées. */
  completedLessons: string[]
  /** Meilleur score au QCM (null si jamais joué). */
  bestScore: number | null
  /** Nombre de tentatives au QCM. */
  attempts: number
  certificate: Certificate | null
}

interface StorageShape {
  version: 1
  formations: Record<string, FormationState>
}

function emptyState(): FormationState {
  return { completedLessons: [], bestScore: null, attempts: 0, certificate: null }
}

function emptyStorage(): StorageShape {
  return { version: 1, formations: {} }
}

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

/** Lecture défensive : retourne un état vide si absent/corrompu. */
function readStorage(): StorageShape {
  if (!isBrowser()) return emptyStorage()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyStorage()
    const parsed = JSON.parse(raw) as Partial<StorageShape> | null
    if (!parsed || typeof parsed !== 'object') return emptyStorage()
    const formations: Record<string, FormationState> = {}
    const src = parsed.formations && typeof parsed.formations === 'object' ? parsed.formations : {}
    for (const [key, value] of Object.entries(src)) {
      if (!value || typeof value !== 'object') continue
      const v = value as Partial<FormationState>
      formations[key] = {
        completedLessons: Array.isArray(v.completedLessons)
          ? v.completedLessons.filter((x): x is string => typeof x === 'string')
          : [],
        bestScore: typeof v.bestScore === 'number' ? v.bestScore : null,
        attempts: typeof v.attempts === 'number' ? v.attempts : 0,
        certificate:
          v.certificate &&
          typeof v.certificate === 'object' &&
          typeof (v.certificate as Certificate).numero === 'string'
            ? (v.certificate as Certificate)
            : null,
      }
    }
    return { version: 1, formations }
  } catch {
    return emptyStorage()
  }
}

function writeStorage(data: StorageShape): void {
  if (!isBrowser()) return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // Quota plein ou mode privé : on ignore silencieusement.
  }
}

function getState(formationId: string): FormationState {
  const store = readStorage()
  return store.formations[formationId] ?? emptyState()
}

function updateState(formationId: string, updater: (state: FormationState) => FormationState): FormationState {
  const store = readStorage()
  const next = updater(store.formations[formationId] ?? emptyState())
  store.formations[formationId] = next
  writeStorage(store)
  return next
}

/** Numéro d'attestation déterministe : hash(formationId + date) → PRK-2026-XXXX. */
function makeCertificateNumber(formationId: string, dateIso: string): string {
  const seed = `${formationId}|${dateIso.slice(0, 10)}`
  let hash = 2166136261
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  const digits = (Math.abs(hash) % 10000).toString().padStart(4, '0')
  return `PRK-2026-${digits}`
}

/* ------------------------------------------------------------------ */
/* API progression                                                     */
/* ------------------------------------------------------------------ */

/** Progression consolidée d'une formation (calculée à la demande). */
export interface FormationProgress {
  formationId: string
  /** Identifiants des leçons terminées. */
  completedLessons: string[]
  completedCount: number
  totalLessons: number
  /** Pourcentage 0–100 (arrondi). */
  percent: number
  /** Toutes les leçons terminées → QCM accessible. */
  qcmUnlocked: boolean
  bestScore: number | null
  attempts: number
  /** QCM réussi (meilleur score ≥ 12/20). */
  passed: boolean
  certificate: Certificate | null
}

function buildProgress(formationId: string, state: FormationState): FormationProgress {
  const formation = getFormation(formationId)
  const totalLessons = formation ? getFlatLessons(formation).length : 0
  const completedLessons = formation
    ? state.completedLessons.filter((id) => findLesson(formation, id) !== null)
    : state.completedLessons
  const completedCount = completedLessons.length
  const percent = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100)
  const passed = state.bestScore !== null && state.bestScore >= QCM_PASS_SCORE
  return {
    formationId,
    completedLessons,
    completedCount,
    totalLessons,
    percent,
    qcmUnlocked: totalLessons > 0 && completedCount >= totalLessons,
    bestScore: state.bestScore,
    attempts: state.attempts,
    passed,
    certificate: state.certificate,
  }
}

/** Progression d'une formation (zéro si jamais commencée). */
export function getProgress(formationId: string): FormationProgress {
  return buildProgress(formationId, getState(formationId))
}

/** Marque une leçon comme terminée. */
export function markLessonComplete(formationId: string, lessonId: string): void {
  updateState(formationId, (s) =>
    s.completedLessons.includes(lessonId)
      ? s
      : { ...s, completedLessons: [...s.completedLessons, lessonId] },
  )
}

/** Retire la marque « terminé » d'une leçon. */
export function markLessonIncomplete(formationId: string, lessonId: string): void {
  updateState(formationId, (s) => ({
    ...s,
    completedLessons: s.completedLessons.filter((id) => id !== lessonId),
  }))
}

/** Une leçon est-elle terminée ? */
export function isLessonComplete(formationId: string, lessonId: string): boolean {
  return getState(formationId).completedLessons.includes(lessonId)
}

/**
 * Leçon de reprise : première leçon non terminée dans l'ordre du plan,
 * ou la dernière leçon si tout est terminé. Null si formation inconnue.
 */
export function getResumeLesson(formationId: string): Lesson | null {
  const formation = getFormation(formationId)
  if (!formation) return null
  const flat = getFlatLessons(formation)
  if (flat.length === 0) return null
  const done = new Set(getState(formationId).completedLessons)
  return flat.find((l) => !done.has(l.id)) ?? flat[flat.length - 1]
}

/** Le QCM est-il débloqué (100 % des leçons terminées) ? */
export function isQcmUnlocked(formationId: string): boolean {
  return getProgress(formationId).qcmUnlocked
}

/* ------------------------------------------------------------------ */
/* API QCM                                                             */
/* ------------------------------------------------------------------ */

export interface QcmSaveResult {
  score: number
  passed: boolean
  bestScore: number
  attempts: number
  /** Certificat créé ou déjà existant (null si échec). */
  certificate: Certificate | null
}

/**
 * Enregistre le résultat d'un QCM (score sur 20).
 * Crée le certificat à la première réussite (score ≥ 12) et le conserve.
 */
export function saveQcmResult(formationId: string, score: number): QcmSaveResult {
  const safeScore = Math.max(0, Math.min(QCM_QUESTION_COUNT, Math.round(score)))
  const state = updateState(formationId, (s) => {
    const bestScore = Math.max(s.bestScore ?? 0, safeScore)
    const attempts = s.attempts + 1
    let certificate = s.certificate
    if (!certificate && safeScore >= QCM_PASS_SCORE) {
      const dateObtention = new Date().toISOString()
      certificate = {
        formationId,
        numero: makeCertificateNumber(formationId, dateObtention),
        dateObtention,
        score: safeScore,
      }
    }
    return { ...s, bestScore, attempts, certificate }
  })
  return {
    score: safeScore,
    passed: safeScore >= QCM_PASS_SCORE,
    bestScore: state.bestScore ?? safeScore,
    attempts: state.attempts,
    certificate: state.certificate,
  }
}

/* ------------------------------------------------------------------ */
/* API certificats                                                     */
/* ------------------------------------------------------------------ */

/** Tous les certificats obtenus, triés par date décroissante. */
export function getCertificates(): Certificate[] {
  const store = readStorage()
  return Object.values(store.formations)
    .map((s) => s.certificate)
    .filter((c): c is Certificate => c !== null)
    .sort((a, b) => b.dateObtention.localeCompare(a.dateObtention))
}

/** Certificat d'une formation, ou null. */
export function getCertificate(formationId: string): Certificate | null {
  return getState(formationId).certificate
}

/** La formation a-t-elle un certificat ? */
export function hasCertificate(formationId: string): boolean {
  return getState(formationId).certificate !== null
}

/* ------------------------------------------------------------------ */
/* API compte démo                                                     */
/* ------------------------------------------------------------------ */

/** Formation inscrite + progression, pour le tableau de bord. */
export interface EnrolledFormation {
  formation: Formation
  progress: FormationProgress
}

/**
 * Le compte démo (« Deepseek ») a accès aux 12 formations :
 * retourne chaque formation avec sa progression courante.
 */
export function getEnrolledFormations(): EnrolledFormation[] {
  return FORMATIONS.map((formation) => ({
    formation,
    progress: getProgress(formation.id),
  }))
}

/** Réinitialise toute la progression locale (toutes formations). */
export function resetAll(): void {
  if (!isBrowser()) return
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignoré.
  }
}
