import SectionHeader from './SectionHeader'

export default function Mission() {
  return (
    <section id="mission" className="bg-ink px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
      <div className="mx-auto max-w-5xl">
        <SectionHeader title="Mission" meta="48.8566° N · 2.3522° E" tone="light" />

        <h3 className="mt-14 max-w-2xl font-display text-2xl font-medium uppercase leading-none text-bedrock md:text-h3">
          A position is not a mission.
        </h3>

        <div className="mt-10 max-w-2xl space-y-5">
          <p className="font-sans text-lg font-light leading-relaxed text-bedrock/80">
            Jamming made navigation the weakest link of every drone. A backup
            position helps one aircraft, for a while.
          </p>
          <p className="font-sans text-lg font-light leading-relaxed text-bedrock/80">
            Over water, snow, at night or close to the ground, a single drone
            eventually gets lost. A pack does not.
          </p>
          <p className="font-sans text-lg font-light leading-relaxed text-bedrock">
            We build what makes the group arrive.
          </p>
        </div>
      </div>
    </section>
  )
}
