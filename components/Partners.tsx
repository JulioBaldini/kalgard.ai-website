import Image from 'next/image'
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

// Partners marquee, on every screen size. One half of the track repeats the
// list enough times to be wider than a large screen; the track holds two
// such halves and slides by half its width, so the loop is seamless. Only
// the first list is exposed to assistive technology. Under reduced motion
// the track stops and a single list wraps.
const MIN_PER_HALF = 12

export default function Partners() {
  if (PARTNERS.length === 0) return null

  const half = Array.from({ length: Math.ceil(MIN_PER_HALF / PARTNERS.length) }, () => PARTNERS).flat()
  const track = [...half, ...half]

  return (
    <section aria-label="Partners" className="overflow-hidden bg-bedrock py-10 lg:py-12">
      <div className="marquee-mask overflow-hidden">
        {/* the track carries its own background: it is a stacking context,
            and the blended logo needs bedrock behind it */}
        <ul className="marquee-track flex w-max items-center bg-bedrock">
          {track.map((p, i) => {
            const copy = i >= PARTNERS.length
            return (
              <li
                key={`${p.name}-${i}`}
                className="flex shrink-0 items-center pr-12 md:pr-20"
                aria-hidden={copy || undefined}
              >
                <Logo partner={p} hidden={copy} />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
