/**
 * Types du parcours apprenant — ProRisk Formations.
 * Source de vérité des modèles de contenu (modules, leçons, QCM).
 */

export type Niveau = 'essentiel' | 'complet' | 'premium'

export type ThemeId = 'plomb' | 'amiante' | 'silice' | 'curage'

/** Bloc de contenu riche d'une leçon. */
export type LessonBlock =
  | { kind: 'paragraphe'; texte: string }
  | { kind: 'sous-titre'; texte: string }
  | { kind: 'liste'; items: string[] }
  | {
      kind: 'encadre'
      variante: 'reglementation' | 'a-retenir'
      titre: string
      texte: string
    }

export interface Lesson {
  id: string
  titre: string
  /** Durée estimée de lecture, en minutes. */
  dureeMin: number
  contenu: LessonBlock[]
  /** 3 à 5 points clés affichés dans le bloc dédié. */
  pointsCles: string[]
}

export interface FormationModule {
  id: string
  titre: string
  lecons: Lesson[]
}

export interface QcmQuestion {
  id: string
  /** Catégorie affichée en micro-label (ex. RÉGLEMENTATION). */
  categorie: string
  question: string
  options: [string, string, string, string]
  /** Index (0-3) de la bonne réponse. */
  reponse: number
  explication: string
}

/**
 * Contenu complet d'une thématique : 6 modules mutualisés
 * (Essentiel = modules 1-4, Complet = 1-5, Premium = 1-6)
 * et une banque de questions QCM par difficulté.
 */
export interface ThemeContent {
  themeId: ThemeId
  modules: FormationModule[]
  /** 20 questions fondamentales (niveau Essentiel). */
  qcmFondamentales: QcmQuestion[]
  /** 6 questions intermédiaires (ajoutées au niveau Complet). */
  qcmIntermediaires: QcmQuestion[]
  /** 6 questions expertes (ajoutées au niveau Premium). */
  qcmExpertes: QcmQuestion[]
}

/** Formation concrète = une thématique à un niveau donné (12 au total). */
export interface Formation {
  /** Slug unique : `theme-niveau` (ex. `plomb-essentiel`). */
  id: string
  themeId: ThemeId
  themeTitre: string
  /** Slug de la page thématique marketing (ex. `risques-plomb`). */
  themeSlug: string
  accent: string
  image: string
  niveau: Niveau
  niveauLabel: string
  /** Ex. « Risques Plomb — Niveau Essentiel ». */
  titre: string
  /** Ex. « 2 heures ». */
  duree: string
  prix: number
  modules: FormationModule[]
  /** Jeu de 20 questions propre au niveau. */
  qcm: QcmQuestion[]
}
