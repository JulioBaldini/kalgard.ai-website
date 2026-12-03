import Header from './Header'
import TopoReveal from './TopoReveal'
import HeroVideo from './HeroVideo'

// Trust line under the call to action. The army mention's wording is still
// being validated: set ARMY_MENTION to null to take it off the page.
export const ARMY_MENTION: string | null = 'Selected by the French Army'

const TRUST_MENTIONS = ['Flight-proven', ARMY_MENTION, 'INRIA Startup Studio'].filter(
  (m): m is string => Boolean(m),
)

export default function Hero() {
  return (
    <section id="home" className="relative h-screen overflow-hidden bg-bedrock">
      {/* topo stays underneath as the fallback when the footage is not playing */}
      <TopoReveal />
      <HeroVideo />

      {/* scrim: darkens the bottom-left so nothing fights the title */}
      <div className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-bedrock via-bedrock/40 to-transparent" />

      <Header />

      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
        <div className="md:max-w-xl">
          <h1 className="font-display text-5xl font-medium uppercase leading-none text-ink md:text-h1">
            No drone flies alone.
          </h1>
          <p className="mt-4 font-sans text-xl font-light leading-tight text-ink md:text-h4 md:leading-snug">
            Kalgard delivers aerial autonomy. Navigation that holds when GNSS goes
            dark, from one drone to the pack.
          </p>
          <a
            href="#contact"
            className="mt-6 block w-full bg-marker px-7 py-3 text-center font-sans text-sm font-semibold uppercase tracking-wide text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-salmon-2 hover:shadow-lg hover:shadow-marker/30 md:inline-block md:w-auto md:text-left"
          >
            Request a demo
          </a>
          <ul
            aria-label="Credentials"
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-sans text-xs font-medium uppercase tracking-[0.15em] text-ink/70"
          >
            {TRUST_MENTIONS.map((m, i) => (
              <li key={m} className="flex items-center gap-3">
                {i > 0 && (
                  <span className="h-1 w-1 bg-marker" aria-hidden="true" />
                )}
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
