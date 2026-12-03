import SectionHeader from './SectionHeader'
import StatusBadge from './StatusBadge'
import PackMotif from './PackMotif'
import { DEGREES } from './autonomy.data'

// Four degrees of one chain. A horizontal timeline on large screens, stacked
// on mobile; a rule runs through the step markers to show they follow on.
export default function Autonomy() {
  return (
    <section id="autonomy" className="bg-bedrock px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
      <div className="mx-auto max-w-5xl">
        <SectionHeader title="Autonomy" meta="From one drone to the pack" tone="dark" />

        <div className="mt-14 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <h3 className="max-w-md font-display text-2xl font-medium uppercase leading-none text-ink md:text-h3">
            Four degrees. One chain.
          </h3>
          <PackMotif className="w-56 shrink-0 md:w-72" />
        </div>

        <ol className="relative mt-16 grid gap-12 md:grid-cols-4 md:gap-8">
          {/* the chain: vertical on mobile, horizontal from md */}
          <span
            className="absolute bottom-2 left-[3px] top-2 w-px bg-clay/40 md:bottom-auto md:left-0 md:right-0 md:top-[3px] md:h-px md:w-auto"
            aria-hidden="true"
          />
          {DEGREES.map((d) => (
            <li key={d.number} className="relative pl-8 md:pl-0 md:pt-10">
              <span
                className={`absolute left-0 top-1 h-2 w-2 md:top-0 ${
                  d.status === 'development' ? 'border border-clay bg-bedrock' : 'bg-marker'
                }`}
                aria-hidden="true"
              />
              <p className="font-display text-h4 font-medium leading-none text-clay">
                {d.number}
              </p>
              <h4 className="mt-3 font-display text-2xl font-medium uppercase leading-none text-ink">
                {d.title}
              </h4>
              <p className="mt-4 font-sans text-sm font-light leading-relaxed text-ink/70">
                {d.line}
              </p>
              <div className="mt-5">
                <StatusBadge status={d.status} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
