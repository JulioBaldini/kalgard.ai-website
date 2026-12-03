import Image from 'next/image'
import Section from './Section'
import { PARTNERS, type Partner } from './partners.data'

// Partners under the hero: one fixed row of monochrome logos, no motion.
const LOGO_FILTER = {
  silhouette: 'brightness-0 invert',
  knockout: 'grayscale invert mix-blend-screen',
}

function Logo({ partner, hidden }: { partner: Partner; hidden?: boolean }) {
  return partner.logo ? (
    <Image
      src={partner.logo.src}
      alt={hidden ? '' : partner.name}
      width={partner.logo.width}
      height={partner.logo.height}
      className={`w-auto opacity-70 ${partner.logo.emblem ? 'h-14 md:h-16' : 'h-8 md:h-10'} ${
        LOGO_FILTER[partner.logo.mode]
      }`}
    />
  ) : (
    <span className="whitespace-nowrap font-sans text-sm font-medium text-ink/70">{partner.name}</span>
  )
}

// Fixed row from md up. On small screens the row would wrap, so it becomes
// a marquee instead: the list is doubled and the track slides by half its
// width, looping seamlessly. Under reduced motion it stops and wraps.
export default function Partners() {
  if (PARTNERS.length === 0) return null

  return (
    <Section label="Partners" className="py-10 lg:py-12">
      <ul className="hidden items-center justify-between gap-x-12 md:flex">
        {PARTNERS.map((p) => (
          <li key={p.name} className="flex items-center">
            <Logo partner={p} />
          </li>
        ))}
      </ul>

      <div className="marquee-mask -mx-4 overflow-hidden sm:-mx-6 md:hidden">
        <ul className="marquee-track flex w-max items-center bg-bedrock">
          {[...PARTNERS, ...PARTNERS].map((p, i) => {
            const copy = i >= PARTNERS.length
            return (
              <li
                key={`${p.name}-${i}`}
                className="flex shrink-0 items-center pr-12"
                aria-hidden={copy || undefined}
              >
                <Logo partner={p} hidden={copy} />
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
