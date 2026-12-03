import Section, { TONES } from './Section'

// Three figures already published in Field results, set large.
const HIGHLIGHTS = [
  { value: 'Under 3 m', line: 'Median position error in cruise, computed on board' },
  { value: '266 g', line: 'As a module. Or software only, on your own hardware.' },
  { value: 'From 10 m', line: 'Holds position from treetop height' },
]

export default function Highlights() {
  const t = TONES.light
  return (
    <Section index="02" id="highlights" label="Highlights" tone="light" className="pb-16 lg:pb-20">
      <dl>
        {HIGHLIGHTS.map(({ value, line }, i) => (
          <div
            key={value}
            className={`grid gap-3 py-6 md:grid-cols-[auto_minmax(0,1fr)] md:items-end md:gap-10 md:py-8 ${
              i > 0 ? `border-t ${t.rule}` : 'pt-0 md:pt-0'
            }`}
          >
            <dt className={`whitespace-nowrap font-display text-6xl font-medium leading-[0.9] md:text-[80px] lg:text-[96px] ${t.text}`}>
              {value}
            </dt>
            <dd className={`font-sans text-base font-light leading-snug md:pb-2 md:text-lg ${t.muted}`}>
              {line}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
