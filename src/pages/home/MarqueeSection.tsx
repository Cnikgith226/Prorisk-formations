const ITEMS = [
  'Sensibilisation Amiante',
  'Sensibilisation Plomb',
  'Silice Cristalline',
  'Curage & Démolition',
  'Certificat de formation',
  'Conforme Code du travail',
  'Accès 24h/24',
]

export default function MarqueeSection() {
  return (
    <section
      aria-label="Domaines de formation"
      className="overflow-hidden border-y border-night-700 bg-night-900 py-5"
    >
      <div className="group flex w-max animate-marquee gap-0 hover:[animation-play-state:paused]">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
            {ITEMS.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center">
                <span className="label-mono whitespace-nowrap px-8 text-[13px] text-ivory-300">
                  {item}
                </span>
                <span className="inline-block h-2 w-2 rotate-45 bg-amber-400" aria-hidden />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
