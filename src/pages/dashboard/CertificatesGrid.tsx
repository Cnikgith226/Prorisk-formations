import { Link } from 'react-router'
import { motion } from 'framer-motion'
import { ArrowRight, Award } from 'lucide-react'
import type { Certificate, EnrolledFormation } from '@/lib/learning'
import { getFormation } from '@/lib/learning'
import { formatDateLongue } from './learning-live'

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

function CertificateCard({ cert, index }: { cert: Certificate; index: number }) {
  const formation = getFormation(cert.formationId)
  const titre = formation ? `${formation.themeTitre} — ${formation.niveauLabel}` : cert.formationId

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.08 * index }}
      whileHover={{ y: -4 }}
      className="flex w-[260px] shrink-0 flex-col rounded-2xl border border-teal-400/30 bg-night-800 p-5 transition-colors hover:border-teal-400 sm:w-auto sm:shrink"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-night-900">
          <Award className="h-5 w-5 text-teal-400" />
        </span>
        <span className="font-mono text-sm font-bold text-teal-400">{cert.score}/20</span>
      </div>
      <h3
        className="mt-4 font-display text-[15px] font-semibold leading-snug text-ivory-50"
        style={{ overflowWrap: 'break-word' }}
      >
        {titre}
      </h3>
      <p className="label-mono mt-2 text-ivory-500">{formatDateLongue(cert.dateObtention)}</p>
      <p className="label-mono mt-1 text-ivory-500">{cert.numero}</p>
      <Link
        to={`/attestation/${cert.formationId}`}
        className="mt-4 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-night-700 px-4 text-sm font-medium text-ivory-50 transition-colors hover:border-teal-400"
      >
        Voir / Imprimer
        <ArrowRight className="h-4 w-4" />
      </Link>
    </motion.article>
  )
}

/**
 * Bloc « Mes attestations » — cartes compactes réelles, état vide élégant.
 */
export default function CertificatesGrid({
  certificates,
  enrolled,
}: {
  certificates: Certificate[]
  enrolled: EnrolledFormation[]
}) {
  if (certificates.length === 0) {
    const reprise = enrolled.find((e) => e.progress.percent > 0 && e.progress.percent < 100)
    return (
      <div className="flex flex-col items-center rounded-2xl border border-dashed border-night-700 bg-night-900/40 px-6 py-12 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-night-700 bg-night-800">
          <Award className="h-5 w-5 text-teal-400" />
        </span>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory-300">
          Validez un QCM (12/20 minimum) pour obtenir votre première attestation.
        </p>
        <Link
          to={reprise ? `/parcours/${reprise.formation.id}` : '/formations'}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-night-700 px-6 py-3 text-sm font-medium text-ivory-50 transition-colors hover:border-amber-400"
        >
          Reprendre une formation
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 xl:grid-cols-3">
      {certificates.map((cert, i) => (
        <CertificateCard key={cert.formationId} cert={cert} index={i} />
      ))}
    </div>
  )
}
