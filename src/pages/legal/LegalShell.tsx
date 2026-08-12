import { useEffect, useRef, useState, useLayoutEffect } from 'react'
import { Link } from 'react-router'
import { motion, useScroll, useSpring } from 'framer-motion'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react'
import { NAV_HEIGHT } from '@/components/Navbar'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

gsap.registerPlugin(SplitText)

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]
const SCROLL_OFFSET = 96

/* ---------- Types ---------- */

export interface LegalSection {
  id: string
  title: string
  body: ReactNode
}

interface LegalShellProps {
  crumb: string
  title: ReactNode
  updatedAt: string
  readingTime: string
  sections: LegalSection[]
}

/* ---------- Barre de progression de lecture ---------- */

function ReadingProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 })
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-amber-400 print:hidden"
      style={{ scaleX }}
      aria-hidden
    />
  )
}

/* ---------- Header éditorial (GSAP isolé ici) ---------- */

function LegalHeader({ crumb, title, updatedAt, readingTime }: Omit<LegalShellProps, 'sections'>) {
  const rootRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const split = new SplitText(titleRef.current, { type: 'words', mask: 'words' })
      gsap.set(split.words, { yPercent: 110 })
      const tl = gsap.timeline({ delay: 0.15 })
      tl.to(split.words, {
        yPercent: 0,
        duration: 0.7,
        stagger: 0.05,
        ease: 'power3.out',
      }).fromTo(
        '[data-legal-fade]',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' },
        '-=0.3',
      )
      return () => split.revert()
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="border-b border-night-900/15"
      style={{ marginTop: -NAV_HEIGHT, paddingTop: NAV_HEIGHT }}
    >
      <div className="container-site pb-12 pt-12 md:pb-16 md:pt-16">
        <nav data-legal-fade aria-label="Fil d'Ariane" className="flex items-center gap-2">
          <Link
            to="/"
            className="label-mono text-night-900/50 transition-colors hover:text-[#B87700]"
          >
            Accueil
          </Link>
          <ChevronRight className="h-3 w-3 text-night-900/50" aria-hidden />
          <span className="label-mono text-[#B87700]">{crumb}</span>
        </nav>

        <h1
          ref={titleRef}
          className="mt-6 max-w-4xl font-display text-[clamp(2.25rem,4vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-night-900"
        >
          {title}
        </h1>

        <p
          data-legal-fade
          className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-night-900/50"
        >
          Dernière mise à jour : {updatedAt} · Lecture ~{readingTime}
        </p>
      </div>
    </section>
  )
}

/* ---------- Sommaire (desktop sticky + mobile accordéon) ---------- */

function SommaireList({
  sections,
  activeId,
  onNavigate,
}: {
  sections: LegalSection[]
  activeId: string
  onNavigate: (id: string) => void
}) {
  return (
    <ul className="mt-4 space-y-1">
      {sections.map((s, i) => {
        const active = s.id === activeId
        return (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => onNavigate(s.id)}
              aria-current={active ? 'true' : undefined}
              className={cn(
                'flex w-full items-baseline gap-3 rounded-lg border-l-2 px-3 py-2 text-left text-[15px] leading-snug transition-all duration-200',
                active
                  ? 'translate-x-1 border-amber-400 font-semibold text-night-900'
                  : 'border-transparent text-night-900/70 hover:bg-[#F6F4EE] hover:text-night-900',
              )}
            >
              <span className="shrink-0 font-mono text-[11px] font-medium tracking-[0.14em] text-[#B87700]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>{s.title}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

/* ---------- Shell ---------- */

export default function LegalShell({ crumb, title, updatedAt, readingTime, sections }: LegalShellProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '')
  const [tocOpen, setTocOpen] = useState(false)

  // Scroll-spy : la section traversant le tiers haut du viewport devient active
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
    )
    for (const s of sections) {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [sections])

  const navigate = (id: string) => {
    setTocOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET
    window.scrollTo({ top, behavior: 'smooth' })
    setActiveId(id)
  }

  return (
    <div className="bg-paper text-night-900">
      <ReadingProgress />
      <LegalHeader crumb={crumb} title={title} updatedAt={updatedAt} readingTime={readingTime} />

      {/* Sommaire mobile : accordéon sticky sous la navbar */}
      <div
        className="sticky z-30 border-b border-night-900/10 bg-white/95 backdrop-blur-md lg:hidden print:hidden"
        style={{ top: NAV_HEIGHT }}
      >
        <button
          type="button"
          onClick={() => setTocOpen((o) => !o)}
          aria-expanded={tocOpen}
          aria-controls="sommaire-mobile"
          className="container-site flex w-full items-center justify-between py-4"
        >
          <span className="label-mono text-night-900/60">Sommaire</span>
          <ChevronDown
            className={cn('h-4 w-4 text-night-900/60 transition-transform duration-200', tocOpen && 'rotate-180')}
            aria-hidden
          />
        </button>
        {tocOpen && (
          <div id="sommaire-mobile" className="border-t border-night-900/10 bg-white">
            <div className="container-site max-h-[60dvh] overflow-y-auto pb-4">
              <SommaireList sections={sections} activeId={activeId} onNavigate={navigate} />
            </div>
          </div>
        )}
      </div>

      {/* Corps éditorial */}
      <div className="container-site py-12 md:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Sommaire desktop sticky */}
          <aside className="hidden lg:col-span-3 lg:block print:hidden">
            <div className="sticky top-24 rounded-2xl border border-night-900/10 bg-white p-6">
              <p className="label-mono text-night-900/50">Sommaire</p>
              <SommaireList sections={sections} activeId={activeId} onNavigate={navigate} />
            </div>
          </aside>

          {/* Contenu */}
          <div className="lg:col-span-9">
            <div className="max-w-[720px]">
              {sections.map((s, i) => (
                <motion.section
                  key={s.id}
                  id={s.id}
                  initial={{ y: 24, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: '-15% 0px' }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className={cn(
                    'scroll-mt-28',
                    i > 0 && 'mt-16 border-t border-night-900/10 pt-16',
                  )}
                >
                  <h2 className="font-display text-xl font-semibold tracking-[-0.01em] text-night-900 md:text-2xl">
                    <span className="mr-3 font-mono text-[13px] font-medium tracking-[0.14em] text-[#B87700]">
                      {String(i + 1).padStart(2, '0')} —
                    </span>
                    {s.title}
                  </h2>
                  <div className="mt-6 space-y-5 text-[15px] leading-[1.7] text-night-900/80 [overflow-wrap:break-word] md:text-[17px]">
                    {s.body}
                  </div>
                </motion.section>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bandeau final dark */}
      <section className="relative bg-night-950 print:hidden">
        <div className="hatch-bg absolute inset-x-0 top-0 h-3 opacity-60" aria-hidden />
        <div className="container-site py-16 text-center md:py-20">
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <p className="label-mono text-amber-400">[ Une question ? ]</p>
            <h2 className="mx-auto mt-4 max-w-xl font-display text-[28px] font-semibold leading-snug tracking-[-0.01em] text-ivory-50">
              Notre équipe vous répond sous 24 h ouvrées.
            </h2>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-[15px] font-semibold text-night-950 transition-all hover:-translate-y-0.5 hover:bg-amber-300"
            >
              Nous contacter
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

/* ---------- Blocs de contenu réutilisables ---------- */

/** Encadré d'information : carte blanche, bordure gauche ambre, label mono. */
export function Encart({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-r-xl border-l-[3px] border-amber-400 bg-white px-6 py-5 text-[15px] leading-[1.7] text-night-900/80 shadow-[0_1px_3px_rgba(11,21,36,0.06)]">
      <p className="label-mono mb-3 text-night-900/50">{label}</p>
      <div className="space-y-2 [overflow-wrap:break-word]">{children}</div>
    </div>
  )
}

/** Liste à puces carrées ambre. */
export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-amber-400" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** Lien ambre foncé souligné (contraste AA sur fond clair). */
export function LegalLink({ to, children }: { to: string; children: ReactNode }) {
  const className =
    'font-medium text-[#B87700] underline decoration-[#B87700]/40 underline-offset-2 transition-colors hover:decoration-[#B87700] [overflow-wrap:break-word]'
  if (to.startsWith('mailto:') || to.startsWith('http')) {
    return (
      <a href={to} className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  )
}
