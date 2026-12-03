import Image from 'next/image'
import Section from './Section'
import { PARTNERS } from './partners.data'

// Partners under the hero: one fixed row of monochrome logos, no motion.
const LOGO_FILTER = {
  silhouette: 'brightness-0 invert',
  knockout: 'grayscale invert mix-blend-screen',
}

export default function Partners() {
  if (PARTNERS.length === 0) return null

  return (
    <Section label="Partners" className="py-10 lg:py-12">
      <ul className="flex flex-wrap items-center gap-x-12 gap-y-8 md:justify-between">
        {PARTNERS.map((p) => (
          <li key={p.name} className="flex items-center">
            {p.logo ? (
              <Image
                src={p.logo.src}
                alt={p.name}
                width={p.logo.width}
                height={p.logo.height}
                className={`w-auto opacity-70 ${p.logo.emblem ? 'h-14 md:h-16' : 'h-8 md:h-10'} ${
                  LOGO_FILTER[p.logo.mode]
                }`}
              />
            ) : (
              <span className="font-sans text-sm font-medium text-ink/70">{p.name}</span>
            )}
          </li>
        ))}
      </ul>
    </Section>
  )
}
