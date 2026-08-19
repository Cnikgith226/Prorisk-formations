import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { cn } from '@/lib/utils'

const TESTIMONIALS = [
  {
    name: 'Karim B.',
    role: 'Responsable HSE',
    avatar: '/avatar-karim.png',
    quote:
      "Une formation claire et directement applicable sur chantier. Le certificat de formation a été reçu immédiatement après le quiz.",
  },
  {
    name: 'Stéphanie L.',
    role: 'Cheffe de chantier',
    avatar: '/avatar-stephanie.png',
    quote:
      "J'ai formé toute mon équipe au risque amiante en une semaine. Le format en ligne 24h/24 est parfait pour nos contraintes.",
  },
  {
    name: 'Mehdi A.',
    role: 'Coordinateur sécurité',
    avatar: '/avatar-mehdi.png',
    quote:
      "Le niveau Premium vaut vraiment l'investissement : les fiches mémo et les études de cas sont excellentes.",
  },
  {
    name: 'Nathalie R.',
    role: 'Technicienne prévention',
    avatar: '/avatar-nathalie.png',
    quote:
      'Contenu rigoureux et à jour de la réglementation 2026. Je recommande pour la veille réglementaire.',
  },
]

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0)
  const [perView, setPerView] = useState(1)
  const [viewportW, setViewportW] = useState(0)
  const viewportRef = useCallback((node: HTMLDivElement | null) => {
    if (node) setViewportW(node.offsetWidth)
  }, [])

  useEffect(() => {
    const compute = () => {
      setPerView(window.innerWidth >= 1024 ? 2 : 1)
      const el = document.getElementById('temoignages-viewport')
      if (el) setViewportW(el.offsetWidth)
    }
    compute()
    window.addEventListener('resize', compute)
    return () => window.removeEventListener('resize', compute)
  }, [])

  const gap = 24
  const cardW = viewportW > 0 ? (viewportW - (perView - 1) * gap) / perView : 0
  const maxIndex = Math.max(0, TESTIMONIALS.length - perView)
  const clamped = Math.min(index, maxIndex)

  const prev = useCallback(() => setIndex((i) => Math.max(0, Math.min(i, maxIndex) - 1)), [maxIndex])
  const next = useCallback(
    () => setIndex((i) => Math.min(maxIndex, Math.min(i, maxIndex) + 1)),
    [maxIndex],
  )

  return (
    <section className="bg-paper py-24 text-night-900 md:py-32">
      <div className="container-site">
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-20% 0px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-end justify-between gap-8"
        >
          <div className="max-w-2xl">
            <p className="label-mono text-amber-400">[ 02 — Ils nous font confiance ]</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight tracking-[-0.02em]">
              Des équipes <em className="font-semibold italic text-amber-400">formées</em>,
              des chantiers <em className="font-semibold italic text-amber-400">sécurisés</em>
            </h2>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={prev}
              disabled={clamped === 0}
              aria-label="Témoignage précédent"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-night-900/15 transition-colors hover:border-amber-400 hover:text-amber-400 disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              disabled={clamped === maxIndex}
              aria-label="Témoignage suivant"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-night-900/15 transition-colors hover:border-amber-400 hover:text-amber-400 disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        {/* Carrousel */}
        <div id="temoignages-viewport" ref={viewportRef} className="mt-14 overflow-hidden">
          <motion.div
            className="flex gap-6"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) next()
              else if (info.offset.x > 60) prev()
            }}
            animate={{ x: -clamped * (cardW + gap) }}
            transition={{ type: 'spring', stiffness: 220, damping: 30 }}
          >
            {TESTIMONIALS.map((t, i) => (
              <motion.figure
                key={t.name}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  'w-full shrink-0 cursor-grab select-none rounded-2xl bg-white p-8 shadow-[0_8px_30px_rgba(11,21,36,0.08)] active:cursor-grabbing',
                  perView === 2 && 'w-[calc(50%-12px)]',
                )}
              >
                <Quote className="h-8 w-8 text-amber-400" aria-hidden />
                <blockquote className="mt-5 text-lg leading-[1.65] text-night-900/85">
                  « {t.quote} »
                </blockquote>
                <figcaption className="mt-7 flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={`Portrait de ${t.name}`}
                    loading="lazy"
                    className="h-14 w-14 rounded-full object-cover"
                    draggable={false}
                  />
                  <div>
                    <p className="font-display font-bold">{t.name}</p>
                    <p className="label-mono mt-1 text-night-900/55">{t.role}</p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>

        {/* Points de pagination */}
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Aller au témoignage ${i + 1}`}
              className={cn(
                'h-2 rounded-full transition-all duration-300',
                i === clamped ? 'w-8 bg-amber-400' : 'w-2 bg-night-900/20 hover:bg-night-900/40',
              )}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
