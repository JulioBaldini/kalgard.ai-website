import Image from 'next/image'
import { PARTNERS, type Partner } from './partners.data'

// Monochrome partner marquee under the hero. The list is repeated to fill
// wide screens, then doubled so the loop is seamless; only the first copy
// is exposed to assistive technology. Under reduced motion the track stops
// and a single copy is shown.

const MIN_PER_COPY = 10

const LOGO_FILTER = {
  silhouette: 'brightness-0 invert',
  knockout: 'grayscale invert mix-blend-screen',
}

function Item({ partner, hidden }: { partner: Partner; hidden: boolean }) {
  return (
    <li
      className="group flex shrink-0 items-center gap-12 pr-12 md:gap-20 md:pr-20"
      aria-hidden={hidden || undefined}
    >
      {partner.logo ? (
        <Image
          src={partner.logo.src}
          alt={hidden ? '' : partner.name}
          width={partner.logo.width}
          height={partner.logo.height}
          className={`w-auto opacity-60 transition-opacity duration-300 group-hover:opacity-100 ${
            partner.logo.emblem ? 'h-14 md:h-16' : 'h-8 md:h-10'
          } ${
            LOGO_FILTER[partner.logo.mode]
          }`}
        />
      ) : (
        <span className="whitespace-nowrap font-display text-xl font-medium uppercase tracking-[0.12em] text-ink/60 transition-colors duration-300 group-hover:text-ink md:text-2xl">
          {partner.name}
        </span>
      )}
      <span className="h-1 w-1 bg-ink/25" aria-hidden="true" />
    </li>
  )
}

export default function PartnersMarquee() {
  if (PARTNERS.length === 0) return null

  const repeat = Math.ceil(MIN_PER_COPY / PARTNERS.length)
  const copy = Array.from({ length: repeat }, () => PARTNERS).flat()

  return (
    <section
      aria-label="Partners"
      className="overflow-hidden border-y border-ink/10 bg-bedrock py-10 md:py-14"
    >
      <p className="px-4 font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-ink/40 sm:px-6 lg:px-8">
        Partners
      </p>
      <div className="marquee-mask mt-8 md:mt-10">
        {/* the track carries its own background: it is a stacking context,
            and the knockout blend needs bedrock behind it */}
        <ul className="marquee-track flex w-max bg-bedrock">
          {copy.map((p, i) => (
            <Item key={`a-${i}`} partner={p} hidden={i >= PARTNERS.length} />
          ))}
          {copy.map((p, i) => (
            <Item key={`b-${i}`} partner={p} hidden />
          ))}
        </ul>
      </div>
    </section>
  )
}
