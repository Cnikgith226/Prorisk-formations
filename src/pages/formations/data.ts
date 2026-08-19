import {
  Activity,
  Building2,
  ClipboardCheck,
  ClipboardList,
  Construction,
  Droplets,
  Fan,
  Gauge,
  Hammer,
  HardHat,
  Recycle,
  RefreshCw,
  Scale,
  ScanSearch,
  Search,
  ShieldAlert,
  Siren,
  Trash2,
  Wind,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export interface Actualite {
  image: string
  tag: string
  date: string
  titre: string
}

export interface Thematique {
  /** Clé courte utilisée dans les URLs et les filtres (plomb, amiante, silice, curage) */
  key: string
  slug: string
  /** Libellé court d'onglet */
  tab: string
  /** Titre complet */
  title: string
  /** Mot mis en emphase italique dans le titre */
  emphasis: string
  accent: string
  image: string
  /** Pitch 1 ligne (en-tête /formations) */
  pitch: string
  /** Promesse hero /thematique */
  promesse: string
  publicCible: string
  objectifs: { icon: LucideIcon; text: string }[]
  /** 2 contenus spécifiques du niveau Complet */
  complet: [string, string]
  /** Module expertise avancé du niveau Premium */
  premiumModule: string
  actualites: Actualite[]
}

export interface FormuleFeature {
  label: string
  included: boolean
  /** Mise en gras (ex. « Tout le niveau Essentiel ») */
  strong?: boolean
}

export interface Formule {
  id: 'essentiel' | 'complet' | 'premium'
  nom: string
  dureeBadge: string
  duree: string
  prix: number
  accesJours: number
  features: FormuleFeature[]
  highlight?: boolean
}

/* ------------------------------------------------------------------ */
/* Thématiques                                                         */
/* ------------------------------------------------------------------ */

export const THEMATIQUES: Thematique[] = [
  {
    key: 'plomb',
    slug: 'risques-plomb',
    tab: 'Plomb',
    title: 'Risques Plomb',
    emphasis: 'Plomb',
    accent: '#F5A623',
    image: '/thematique-plomb.png',
    pitch:
      'Repérage, réglementation et techniques d\'intervention sur les bâtiments d\'avant 1949.',
    promesse:
      'Maîtrisez le risque plomb sur vos chantiers de rénovation et protégez durablement vos équipes.',
    publicCible:
      'Artisans, chefs de chantier et opérateurs intervenant sur des bâtiments d\'avant 1949.',
    objectifs: [
      { icon: Search, text: 'Identifier les sources d\'exposition au plomb' },
      { icon: Scale, text: 'Connaître la réglementation applicable' },
      { icon: HardHat, text: 'Mettre en œuvre les protections collectives et individuelles' },
      { icon: ClipboardCheck, text: 'Réaliser un diagnostic plomb' },
      { icon: Trash2, text: 'Gérer les déchets contaminés' },
      { icon: Siren, text: 'Appliquer les procédures d\'urgence' },
    ],
    complet: [
      'Diagnostic plomb et techniques d\'intervention',
      'Gestion des déchets contaminés',
    ],
    premiumModule:
      'Expertise des protocoles de confinement et contrôle d\'empoussièrement',
    actualites: [
      {
        image: '/ressources-peinture.png',
        tag: 'Réglementation',
        date: '12/01/2026',
        titre: 'VLEP plomb : ce que change le décret 2026-253',
      },
      {
        image: '/ressources-fibre.png',
        tag: 'Actualité',
        date: '08/01/2026',
        titre: 'PAIA 2026-2030 : le nouveau plan national amiante',
      },
      {
        image: '/ressources-gravats.png',
        tag: 'Prévention',
        date: '02/01/2026',
        titre: 'Déchets de chantier 2026 : tri et traçabilité renforcés',
      },
    ],
  },
  {
    key: 'amiante',
    slug: 'risques-amiante',
    tab: 'Amiante',
    title: 'Risques Amiante',
    emphasis: 'Amiante',
    accent: '#E4573D',
    image: '/thematique-amiante.png',
    pitch:
      'Du repérage au retrait encadré : procédures SS3/SS4, confinement et déchets amiantés.',
    promesse:
      'Intervenez en sécurité sur des matériaux amiantés, du repérage au retrait encadré.',
    publicCible:
      'Opérateurs SS3/SS4, encadrants techniques et conducteurs de travaux.',
    objectifs: [
      { icon: ScanSearch, text: 'Repérer les matériaux à risque' },
      { icon: Scale, text: 'Appliquer la réglementation amiante' },
      { icon: ShieldAlert, text: 'Mettre en œuvre les procédures SS3/SS4' },
      { icon: ClipboardCheck, text: 'Réaliser un diagnostic amiante' },
      { icon: Trash2, text: 'Gérer les déchets amiantés' },
      { icon: Construction, text: 'Organiser le confinement de zone' },
    ],
    complet: [
      'Diagnostic amiante et procédures SS3/SS4',
      'Gestion des déchets amiantés',
    ],
    premiumModule: 'Expertise retrait : plan de travail, confinement, mesurages',
    actualites: [
      {
        image: '/ressources-fibre.png',
        tag: 'Actualité',
        date: '08/01/2026',
        titre: 'PAIA 2026-2030 : le nouveau plan national amiante',
      },
      {
        image: '/ressources-epi.png',
        tag: 'Réglementation',
        date: '05/01/2026',
        titre: 'Procédures SS3/SS4 : les nouveaux référentiels de certification',
      },
      {
        image: '/ressources-plan.png',
        tag: 'Prévention',
        date: '28/12/2025',
        titre: 'Amiante dans les toitures : le réflexe repérage avant travaux',
      },
    ],
  },
  {
    key: 'silice',
    slug: 'silice-cristalline',
    tab: 'Silice',
    title: 'Silice Cristalline',
    emphasis: 'Cristalline',
    accent: '#8FA8C8',
    image: '/thematique-silice.png',
    pitch:
      'Poussières alvéolaires, VLEP et techniques de travail à faible émission.',
    promesse:
      'Réduisez l\'exposition aux poussières de silice grâce aux techniques de travail à faible émission.',
    publicCible:
      'Ouvriers du second œuvre, tailleurs de pierre, opérateurs de découpe et ponçage.',
    objectifs: [
      { icon: Wind, text: 'Comprendre le danger des poussières alvéolaires' },
      { icon: Gauge, text: 'Connaître les VLEP en vigueur' },
      { icon: Droplets, text: 'Choisir les techniques à faible émission' },
      { icon: HardHat, text: 'Sélectionner les équipements de protection adaptés' },
      { icon: Fan, text: 'Organiser le captage à la source' },
      { icon: Activity, text: 'Surveiller l\'empoussièrement du poste' },
    ],
    complet: [
      'Techniques de travail à faible émission',
      'Équipements de protection adaptés',
    ],
    premiumModule: 'Expertise VLEP et stratégies de captage à la source',
    actualites: [
      {
        image: '/ressources-beton.png',
        tag: 'Réglementation',
        date: '10/01/2026',
        titre: 'VLEP silice cristalline : des seuils durcis pour 2026',
      },
      {
        image: '/ressources-epi.png',
        tag: 'Prévention',
        date: '04/01/2026',
        titre: 'Captage à la source : les systèmes d\'aspiration passés au crible',
      },
      {
        image: '/ressources-gravats.png',
        tag: 'Actualité',
        date: '20/12/2025',
        titre: 'Découpe du béton : retours d\'expérience sur les techniques humides',
      },
    ],
  },
  {
    key: 'curage',
    slug: 'curage-demolition',
    tab: 'Curage',
    title: 'Curage & Démolition',
    emphasis: 'Démolition',
    accent: '#2DD4A8',
    image: '/thematique-curage.png',
    pitch:
      'De l\'étude de stabilité au tri sélectif : sécuriser chaque opération de démolition.',
    promesse:
      'Sécurisez vos opérations de curage et démolition, de l\'étude de stabilité au tri des déchets.',
    publicCible:
      'Entreprises de démolition, chefs de chantier, opérateurs de curage.',
    objectifs: [
      { icon: ClipboardList, text: 'Préparer l\'opération (diagnostics préalables)' },
      { icon: Building2, text: 'Évaluer la stabilité des structures' },
      { icon: Hammer, text: 'Choisir les techniques de démolition adaptées' },
      { icon: Construction, text: 'Sécuriser le périmètre de chantier' },
      { icon: Recycle, text: 'Organiser le tri sélectif des déchets' },
      { icon: RefreshCw, text: 'Intégrer l\'économie circulaire (réemploi)' },
    ],
    complet: [
      'Techniques de démolition et stabilité des structures',
      'Gestion des déchets et tri sélectif',
    ],
    premiumModule:
      'Module économie circulaire : réemploi et valorisation des matériaux',
    actualites: [
      {
        image: '/ressources-gravats.png',
        tag: 'Prévention',
        date: '02/01/2026',
        titre: 'Déchets de chantier 2026 : tri et traçabilité renforcés',
      },
      {
        image: '/ressources-plan.png',
        tag: 'Réglementation',
        date: '15/12/2025',
        titre: 'REP bâtiment : ce qui change pour le réemploi des matériaux',
      },
      {
        image: '/ressources-beton.png',
        tag: 'Actualité',
        date: '09/12/2025',
        titre: 'Diagnostic PEMD : le réflexe avant toute démolition',
      },
    ],
  },
]

export function getThematique(slug: string | undefined): Thematique {
  return THEMATIQUES.find((t) => t.slug === slug) ?? THEMATIQUES[0]
}

/* ------------------------------------------------------------------ */
/* Formules (prix identiques pour les 4 thématiques)                   */
/* ------------------------------------------------------------------ */

export function buildFormules(theme: Thematique): Formule[] {
  return [
    {
      id: 'essentiel',
      nom: 'Essentiel',
      dureeBadge: '2H EN LIGNE',
      duree: '2 heures',
      prix: 39,
      accesJours: 10,
      features: [
        { label: 'Réglementation complète de la thématique', included: true },
        { label: 'Mesures de protection collective et individuelle', included: true },
        { label: 'Quiz de validation (20 questions, 12/20 min.)', included: true },
        { label: 'Attestation de fin de formation', included: true },
        { label: 'Accès 10 jours, 24h/24', included: true },
        { label: 'Études de cas chantier', included: false },
        { label: 'Fiches mémo téléchargeables', included: false },
        { label: 'Module expertise avancé', included: false },
      ],
    },
    {
      id: 'complet',
      nom: 'Complet',
      dureeBadge: '4H EN LIGNE',
      duree: '4 heures',
      prix: 69,
      accesJours: 20,
      features: [
        { label: 'Tout le niveau Essentiel', included: true, strong: true },
        { label: theme.complet[0], included: true },
        { label: theme.complet[1], included: true },
        { label: 'Études de cas chantier', included: true },
        { label: 'Accès 20 jours, 24h/24', included: true },
        { label: 'Fiches mémo téléchargeables', included: false },
        { label: 'Module expertise avancé', included: false },
      ],
    },
    {
      id: 'premium',
      nom: 'Premium',
      dureeBadge: '6H EN LIGNE',
      duree: '6 heures',
      prix: 99,
      accesJours: 30,
      highlight: true,
      features: [
        { label: 'Tout le niveau Complet', included: true, strong: true },
        { label: theme.premiumModule, included: true },
        { label: 'Fiches mémo téléchargeables (PDF)', included: true },
        { label: 'Accès 30 jours, 24h/24', included: true },
        { label: 'Support prioritaire', included: true },
      ],
    },
  ]
}

/* ------------------------------------------------------------------ */
/* Comparateur                                                         */
/* ------------------------------------------------------------------ */

export type CellValue = { type: 'check' } | { type: 'dash' } | { type: 'text'; value: string }

export interface ComparateurRow {
  label: string
  essentiel: CellValue
  complet: CellValue
  premium: CellValue
}

const C: CellValue = { type: 'check' }
const D: CellValue = { type: 'dash' }
const T = (value: string): CellValue => ({ type: 'text', value })

export const COMPARATEUR_ROWS: ComparateurRow[] = [
  { label: 'Durée de la formation', essentiel: T('2 h'), complet: T('4 h'), premium: T('6 h') },
  { label: 'Accès 24h/24', essentiel: T('10 jours'), complet: T('20 jours'), premium: T('30 jours') },
  { label: 'Quiz de validation (20 questions, seuil 12/20)', essentiel: C, complet: C, premium: C },
  { label: 'Attestation de fin de formation (PDF)', essentiel: C, complet: C, premium: C },
  { label: 'Études de cas chantier', essentiel: D, complet: C, premium: C },
  { label: 'Fiches mémo téléchargeables', essentiel: D, complet: D, premium: C },
  { label: 'Module expertise avancé', essentiel: D, complet: D, premium: C },
  { label: 'Support prioritaire', essentiel: D, complet: D, premium: C },
]

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const FAQ_ITEMS = [
  {
    q: 'Combien de temps ai-je accès à ma formation ?',
    a: 'Votre accès est de 10 à 30 jours selon la formule choisie (Essentiel 10 jours, Complet 20 jours, Premium 30 jours), 24h/24, sur ordinateur, tablette ou mobile. Vous avancez à votre rythme, en plusieurs sessions si nécessaire.',
  },
  {
    q: 'Comment obtenir mon attestation ?',
    a: 'À la fin du parcours, un quiz de 20 questions valide vos acquis. Avec un score de 12/20 minimum, votre attestation de fin de formation est générée immédiatement au format PDF et reste téléchargeable depuis votre espace.',
  },
  {
    q: 'Puis-je former toute mon équipe ?',
    a: 'Oui. Nous proposons des offres entreprise avec tarifs dégressifs, suivi des progressions et facturation groupée. Demandez un devis personnalisé via la page Contact, réponse sous 24–48h.',
  },
  {
    q: 'Le paiement est-il sécurisé ?',
    a: 'Absolument. Les transactions sont chiffrées et traitées par Stripe, leader du paiement en ligne. Aucune donnée bancaire n\'est stockée sur nos serveurs, et votre facture est disponible dans votre espace.',
  },
]

export const LEVELS = [
  { 
    key: 'essentiel', 
    name: 'Essentiel',
    price: 39,
    priceId: 'price_1U6599QM5LtIjhrCtwJ4hPK8',
    duration: '2h',
    accessDays: 10,
    features: ['Quiz de validation', 'Attestation de fin de formation']
  },
  { 
    key: 'complet', 
    name: 'Complet',
    price: 69,
    priceId: 'price_1U659AQM5LtIjhrCCMEwVf60',
    duration: '4h',
    accessDays: 20,
    features: ['Quiz de validation', 'Attestation de fin de formation', 'Études de cas chantier']
  },
  { 
    key: 'premium', 
    name: 'Premium',
    price: 99,
    priceId: 'price_1U659AQM5LtIjhrCHSYjqUZX',
    duration: '6h',
    accessDays: 30,
    features: ['Quiz de validation', 'Attestation de fin de formation', 'Études de cas chantier', 'Fiches mémo téléchargeables', 'Module expertise avancé', 'Support prioritaire']
  },
] as const;
