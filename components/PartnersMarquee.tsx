import Image from 'next/image'
import { PARTNERS, type Partner } from './partners.data'

// Partner logos scrolling under the hero. The list is repeated to fill the
// track, then the track is doubled so the loop is seamless; only the first
// copy is exposed to assistive technology. Under reduced motion the track
// stops and a single copy is shown.

const MIN_PER_COPY = 6

function Item({ partner, hidden }: { partner: Partner; hidden: boolean }) {
  return (
    <li className="flex shrink-0 items-center px-10 md:px-14" aria-hidden={hidden || undefined}>
      {partner.logo ? (
        <Image
          src={partner.logo.src}
          alt={hidden ? '' : partner.name}
          width={partner.logo.width}
          height={partner.logo.height}
          className="h-10 w-auto mix-blend-multiply md:h-12"
        />
      ) : (
        <span className="font-display text-h4 font-medium uppercase tracking-wide text-bedrock/70 md:text-h3">
          {partner.name}
        </span>
      )}
    </li>
  )
}

export default function PartnersMarquee() {
  if (PARTNERS.length === 0) return null

  const repeat = Math.ceil(MIN_PER_COPY / PARTNERS.length)
  const copy = Array.from({ length: repeat }, () => PARTNERS).flat()

  return (
    <section aria-label="Partners" className="overflow-hidden border-b border-bedrock/10 bg-ink py-8 md:py-10">
      <div className="marquee-mask">
        <ul className="marquee-track flex w-max bg-ink">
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
