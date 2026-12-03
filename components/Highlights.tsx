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
    <Section index="02" id="highlights" label="Highlights" tone="light" className="pb-16 lg:pb-20"
      wide={
        /* three readouts side by side, split by fine vertical rules */
        <dl className="grid gap-8 md:grid-cols-3 md:gap-0">
          {HIGHLIGHTS.map(({ value, line }, i) => (
            <div
              key={value}
              className={`flex flex-col gap-4 md:px-6 ${i === 0 ? 'md:pl-0' : `md:border-l ${t.rule}`}`}
            >
              <dt className={`whitespace-nowrap font-display text-5xl font-medium leading-none lg:text-6xl ${t.text}`}>
                {value}
              </dt>
              <dd className={`font-sans text-base font-light leading-snug ${t.muted}`}>{line}</dd>
            </div>
          ))}
        </dl>
      }
    />
  )
}
