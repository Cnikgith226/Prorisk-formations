import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowRight, Check, ClipboardCheck } from 'lucide-react'
import type { EnrolledFormation } from '@/lib/learning'
import { findLesson, getResumeLesson } from '@/lib/learning'
import { formatDureeCompacte } from './learning-live'
import { cn } from '@/lib/utils'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

/**
 * Carte formation du dashboard — progression réelle, CTA contextuel.
 * Aucune troncature : le titre passe sur 2 lignes, hauteur flexible.
 */
export default function FormationCard({
  enrolled,
  index,
}: {
  enrolled: EnrolledFormation
  index: number
}) {
  const { formation, progress } = enrolled
  const percent = progress.percent
  const terminees = percent >= 100
  const cert = progress.certificate

  const resume = getResumeLesson(formation.id)
  const resumeLoc = resume ? findLesson(formation, resume.id) : null
  const resumeIndex = resumeLoc ? resumeLoc.flatIndex + 1 : 1

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12, transition: { duration: 0.15 } }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.06 * (index % 6) }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-night-700 bg-night-800 p-5"
    >
      {/* Liseré haut couleur thématique au survol */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{ backgroundColor: formation.accent }}
      />

      <div className="flex items-start gap-4">
        {/* Vignette + pastille thématique */}
        <div className="relative shrink-0">
          <img
            src={formation.image}
            alt=""
            loading="lazy"
            className="h-[72px] w-24 rounded-lg object-cover"
          />
          <span
            aria-hidden
            className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-night-800"
            style={{ backgroundColor: formation.accent }}
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3
            className="font-display text-[17px] font-semibold leading-snug text-ivory-50"
            style={{ overflowWrap: 'break-word' }}
          >
            {formation.themeTitre} — {formation.niveauLabel}
          </h3>
          <p className="label-mono mt-1.5 text-ivory-500">
            {formatDureeCompacte(formation.duree)} · {progress.totalLessons} leçons
          </p>
        </div>
      </div>

      {/* Barre de progression */}
      <div className="mt-4 flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-night-700">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className={cn('h-full rounded-full', terminees ? 'bg-teal-400' : 'bg-amber-400')}
          />
        </div>
        <span
          className={cn(
            'shrink-0 font-mono text-xs font-medium',
            terminees ? 'text-teal-400' : 'text-amber-400',
          )}
        >
          {percent} %
        </span>
      </div>

      {/* Statut + CTA contextuel */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
        {cert ? (
          <>
            <span className="flex min-w-0 items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-teal-400">
              <Check className="h-3.5 w-3.5 shrink-0" />
              <span style={{ overflowWrap: 'break-word' }}>
                Attestation obtenue · {cert.score}/20
              </span>
            </span>
            <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <Link
                to={`/parcours/${formation.id}`}
                className="inline-flex min-h-[40px] items-center rounded-xl border border-night-700 px-4 text-sm font-medium text-ivory-50 transition-colors hover:border-amber-400"
              >
                Revoir
              </Link>
              <Link
                to={`/attestation/${formation.id}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-teal-400 underline-offset-4 transition-opacity hover:underline"
              >
                Attestation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </span>
          </>
        ) : terminees ? (
          <>
            <span className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-amber-400">
              <ClipboardCheck className="h-3.5 w-3.5 shrink-0" />
              QCM disponible
            </span>
            <Link
              to={`/parcours/${formation.id}/qcm`}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-amber-400 px-5 text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300"
            >
              Passer le QCM
              <ArrowRight className="h-4 w-4" />
            </Link>
          </>
        ) : percent > 0 ? (
          <>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-500">
              Reprise · leçon {resumeIndex}/{progress.totalLessons}
            </span>
            <Link
              to={`/parcours/${formation.id}`}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-amber-400 px-5 text-sm font-semibold text-night-950 transition-colors hover:bg-amber-300"
            >
              Continuer
              <ArrowRight className="h-4 w-4" />
            </Link>
          </>
        ) : (
          <Link
            to={`/parcours/${formation.id}`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-night-700 px-5 text-sm font-medium text-ivory-50 transition-colors hover:border-amber-400"
          >
            Commencer
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </motion.article>
  )
}
