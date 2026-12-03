import SectionHeader from './SectionHeader'

export default function Mission() {
  return (
    <section id="mission" className="bg-ink px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
      <div className="mx-auto max-w-5xl">
        <SectionHeader title="Mission" meta="48.8566° N · 2.3522° E" tone="light" />

        <h3 className="mt-14 max-w-2xl font-display text-2xl font-medium uppercase leading-none text-bedrock md:text-h3">
          Position is where navigation starts.
        </h3>
        <p className="mt-6 max-w-2xl font-sans text-lg font-light leading-relaxed text-bedrock/80">
          Collective intelligence for GNSS-denied flight.
        </p>
      </div>
    </section>
  )
}
