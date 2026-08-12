import { useMemo } from 'react'
import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowLeft, Award, Lock, Printer, ShieldAlert } from 'lucide-react'
import { getCertificate, getFormation } from '@/lib/learning'
import Confetti from '@/components/parcours/Confetti'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

/** Feuille de style d'impression : 1 page A4 paysage, couleurs exactes. */
const PRINT_CSS = `
@media print {
  @page { size: A4 landscape; margin: 0; }
  html, body { margin: 0 !important; padding: 0 !important; }
  body * { visibility: hidden; }
  #attestation-print, #attestation-print * { visibility: visible; }
  #attestation-print {
    position: fixed;
    inset: 0;
    width: 297mm;
    height: 210mm;
    margin: 0;
    border-radius: 0;
    box-shadow: none;
  }
  #attestation-print * {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
`

function formatDateFr(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  } catch {
    return iso
  }
}

function Denied({ formationId, known }: { formationId?: string; known: boolean }) {
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center px-6 text-center">
      <style>{PRINT_CSS}</style>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="flex max-w-md flex-col items-center"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/40 bg-night-800">
          {known ? (
            <Lock className="h-8 w-8 text-amber-400" />
          ) : (
            <ShieldAlert className="h-8 w-8 text-amber-400" />
          )}
        </span>
        <h1 className="mt-6 font-display text-[28px] font-bold tracking-[-0.02em] text-ivory-50">
          {known ? 'Attestation non disponible' : 'Formation introuvable'}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ivory-300">
          {known
            ? 'Validez le QCM final (12/20 minimum) pour débloquer votre attestation de fin de formation.'
            : 'Cette formation n’existe pas ou n’est pas accessible.'}
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          {known && (
            <Link
              to={`/parcours/${formationId}`}
              className="flex h-12 items-center rounded-full bg-amber-400 px-7 font-display text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300"
            >
              Retour à la formation
            </Link>
          )}
          <Link
            to="/dashboard"
            className="flex h-12 items-center rounded-full border border-night-700 px-7 text-sm font-medium text-ivory-300 transition-colors hover:border-amber-400/60 hover:text-ivory-50"
          >
            Mon espace
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default function Attestation() {
  const { formationId } = useParams<{ formationId: string }>()
  const formation = getFormation(formationId)
  const certificate = formation ? getCertificate(formation.id) : null
  const dateFr = useMemo(
    () => (certificate ? formatDateFr(certificate.dateObtention) : ''),
    [certificate],
  )

  if (!formation) return <Denied formationId={formationId} known={false} />
  if (!certificate) return <Denied formationId={formationId} known />

  const meta = [
    { label: 'Niveau', value: formation.niveauLabel },
    { label: 'Score au QCM', value: `${certificate.score} / 20` },
    { label: 'Date d’obtention', value: dateFr },
  ]

  return (
    <div className="bg-night-950">
      <style>{PRINT_CSS}</style>

      {/* En-tête écran */}
      <div className="border-b border-night-700 bg-night-950">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-6 py-8 md:py-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-500">
                <Link to="/dashboard" className="transition-colors hover:text-amber-400">
                  Mon espace
                </Link>
                <span className="mx-2 text-night-700">/</span>
                <span className="text-ivory-300">Attestation</span>
              </p>
              <h1 className="mt-3 font-display text-[26px] font-bold tracking-[-0.02em] text-ivory-50 md:text-[32px]">
                Votre attestation de fin de formation
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-2 rounded-full bg-teal-400/15 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-teal-400">
                <Award className="h-4 w-4" />
                QCM validé — {certificate.score}/20
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex h-12 items-center gap-2 rounded-full bg-amber-400 px-6 font-display text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300"
              >
                <Printer className="h-4 w-4" />
                Imprimer / Télécharger PDF
              </button>
              <Link
                to="/dashboard"
                className="flex h-12 items-center gap-2 rounded-full border border-night-700 px-5 text-sm font-medium text-ivory-300 transition-colors hover:border-amber-400/60 hover:text-ivory-50"
              >
                <ArrowLeft className="h-4 w-4" />
                Retour à mes formations
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Aperçu du document */}
      <div className="relative mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-14">
        <Confetti />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex justify-center"
        >
          <div
            id="attestation-print"
            className="relative aspect-[297/210] w-full max-w-[1080px] overflow-hidden rounded-md bg-white shadow-[0_32px_80px_rgba(0,0,0,0.45)]"
            style={{ containerType: 'inline-size' } as CSSProperties}
          >
            {/* Double cadre */}
            <div className="pointer-events-none absolute inset-[1.6%] border-2 border-[#16233A]" />
            <div className="pointer-events-none absolute inset-[2.8%] border border-[#F5A623]" />

            {/* Marques + aux 4 coins du cadre intérieur */}
            {[
              'left-[2.8%] top-[2.8%] -translate-x-1/2 -translate-y-1/2',
              'right-[2.8%] top-[2.8%] translate-x-1/2 -translate-y-1/2',
              'bottom-[2.8%] left-[2.8%] -translate-x-1/2 translate-y-1/2',
              'bottom-[2.8%] right-[2.8%] translate-x-1/2 translate-y-1/2',
            ].map((pos) => (
              <span
                key={pos}
                aria-hidden
                className={`absolute ${pos} font-mono text-[1.4cqw] font-bold text-[#F5A623]`}
              >
                +
              </span>
            ))}

            {/* Contenu */}
            <div className="absolute inset-[5.5%] flex flex-col">
              {/* En-tête document */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-[1.2cqw]">
                  <img
                    src="/logo.svg"
                    alt="ProRisk Formations"
                    className="h-[4cqw] w-auto"
                    style={{ filter: 'brightness(0) saturate(0) opacity(0.85)' }}
                  />
                  <span className="font-display text-[2cqw] font-semibold text-[#16233A]">
                    ProRisk Formations
                  </span>
                </div>
                <span className="pt-[0.4cqw] text-right font-mono text-[1.05cqw] font-medium uppercase tracking-[0.24em] text-[#8A94A6]">
                  Attestation de fin de formation
                </span>
              </div>

              {/* Séparateur hatch */}
              <div
                aria-hidden
                className="mt-[1.2cqw] h-[0.8cqw] w-full"
                style={{ backgroundImage: 'url(/pattern-hatch.svg)', backgroundSize: 'auto 100%' }}
              />

              {/* Corps */}
              <div className="flex flex-1 flex-col items-center justify-center text-center">
                <span className="font-mono text-[1.1cqw] font-medium uppercase tracking-[0.24em] text-[#C77F0A]">
                  Délivrée à
                </span>
                <p className="mt-[0.8cqw] font-display text-[3.6cqw] font-bold leading-none text-[#16233A]">
                  Deepseek
                </p>
                <p className="mt-[1.4cqw] text-[1.5cqw] text-[#5A6478]">
                  a suivi avec succès la formation
                </p>
                <p className="mt-[0.8cqw] max-w-[70%] font-display text-[2.2cqw] font-semibold leading-snug text-[#C77F0A]">
                  {formation.titre}
                </p>
              </div>

              {/* Métadonnées */}
              <div className="grid grid-cols-3 gap-[2cqw] border-t border-[#EDEBE4] pt-[1.6cqw]">
                {meta.map((m) => (
                  <div key={m.label} className="text-center">
                    <p className="font-mono text-[1cqw] font-medium uppercase tracking-[0.2em] text-[#C77F0A]">
                      {m.label}
                    </p>
                    <p className="mt-[0.4cqw] font-display text-[1.5cqw] font-semibold text-[#16233A]">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Pied : numéro / signature / cachet */}
              <div className="mt-[1.6cqw] flex items-end justify-between">
                <p className="max-w-[38%] text-left font-mono text-[1.05cqw] leading-relaxed text-[#8A94A6]">
                  N° {certificate.numero}
                  <br />
                  Vérifiable auprès de ProRisk Formations
                </p>
                <div className="text-center">
                  <p className="font-mono text-[0.95cqw] uppercase tracking-[0.2em] text-[#8A94A6]">
                    Pour ProRisk Formations
                  </p>
                  <p className="mt-[0.5cqw] font-display text-[1.4cqw] italic text-[#16233A]">
                    Le directeur pédagogique
                  </p>
                </div>
                {/* Cachet */}
                <div className="flex h-[8.5cqw] w-[8.5cqw] -rotate-6 items-center justify-center rounded-full border-2 border-[#F5A623]">
                  <div className="flex h-[7.2cqw] w-[7.2cqw] flex-col items-center justify-center rounded-full border border-[#F5A623]">
                    <span className="font-display text-[1.8cqw] font-bold leading-none text-[#C77F0A]">
                      PR
                    </span>
                    <span className="mt-[0.3cqw] px-[0.6cqw] text-center font-mono text-[0.72cqw] font-medium uppercase leading-tight tracking-[0.18em] text-[#C77F0A]">
                      ProRisk Formations
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <p className="mt-6 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-500">
          Format A4 paysage — le bouton d’impression génère un PDF via votre navigateur
        </p>
      </div>
    </div>
  )
}
