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
      {/* instrument panel: three readouts in bordered cells, ticks in the corners */}
      <dl className={`grid gap-px border md:grid-cols-3 ${t.rule} bg-bedrock/15`}>
        {HIGHLIGHTS.map(({ value, line }) => (
          <div key={value} className="relative flex flex-col justify-between gap-10 bg-ink p-6 md:p-8">
            <span className="absolute left-2 top-2 h-2 w-2 border-l border-t border-bedrock/40" aria-hidden="true" />
            <span className="absolute bottom-2 right-2 h-2 w-2 border-b border-r border-bedrock/40" aria-hidden="true" />
            <dt className={`whitespace-nowrap font-display text-5xl font-medium leading-none lg:text-6xl ${t.text}`}>
              {value}
            </dt>
            <dd className={`font-sans text-base font-light leading-snug ${t.muted}`}>{line}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
