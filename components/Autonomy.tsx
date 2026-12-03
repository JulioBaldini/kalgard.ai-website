import Image from 'next/image'
import SectionHeader from './SectionHeader'
import StatusBadge from './StatusBadge'
import PackMotif from './PackMotif'
import { PRODUCTS } from './autonomy.data'

// One chain, three products. Three columns on large screens, stacked on
// mobile; a rule runs through the markers to show they follow on.
export default function Autonomy() {
  return (
    <section id="autonomy" className="bg-bedrock px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
      <div className="mx-auto max-w-5xl">
        <SectionHeader title="Autonomy" meta="From one drone to the pack" tone="dark" />

        <div className="mt-14 grid items-center gap-10 md:grid-cols-2">
          <h3 className="font-display text-2xl font-medium uppercase leading-none text-ink md:text-h3">
            One chain. Three products.
          </h3>
          {/* product render: transparent background sits directly on bedrock */}
          <Image
            src="/media/renders/merlinsight-mk2-r100.png"
            alt="MerlinSight onboard module"
            width={1448}
            height={1086}
            className="w-full max-w-md md:justify-self-end"
          />
        </div>

        <ol className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {/* the chain: vertical on mobile, horizontal from md */}
          <span
            className="absolute bottom-2 left-[3px] top-2 w-px bg-clay/40 md:bottom-auto md:left-0 md:right-0 md:top-[3px] md:h-px md:w-auto"
            aria-hidden="true"
          />
          {PRODUCTS.map((p) => (
            <li key={p.id} className="relative pl-8 md:pl-0 md:pt-10">
              <span
                className={`absolute left-0 top-1 h-2 w-2 md:top-0 ${
                  p.status === 'development' ? 'border border-clay bg-bedrock' : 'bg-marker'
                }`}
                aria-hidden="true"
              />
              <h4 className="font-display text-h3 font-medium leading-none text-ink">
                {p.name}
              </h4>
              <p className="mt-4 font-sans text-base font-light leading-relaxed text-ink/70">
                {p.line}
              </p>
              <div className="mt-5">
                <StatusBadge status={p.status} />
              </div>
              {p.id === 'swarm' && <PackMotif className="mt-8 w-48" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
