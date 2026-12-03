import Header from './Header'
import HeroVideo from './HeroVideo'
import { BUTTON_PRIMARY, BUTTON_SECONDARY } from './Section'

export default function Hero() {
  return (
    <section id="home" className="relative h-screen overflow-hidden bg-bedrock">
      {/* plain bedrock shows while the footage is not playing */}
      <HeroVideo />

      {/* scrim: darkens the bottom-left so nothing fights the title */}
      <div className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-bedrock via-bedrock/40 to-transparent" />

      <Header />

      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-6 sm:px-6 lg:px-8 lg:pb-10">
        <div className="max-w-2xl">
          <h1 className="font-display text-5xl font-medium leading-[0.95] text-ink md:text-[72px]">
            Collective navigation
            <span className="block text-ink/60">for GNSS-denied flight</span>
          </h1>
          <p className="mt-6 max-w-xl font-sans text-lg font-light leading-snug text-ink/80 md:text-xl">
            When one drone sees, the whole swarm knows where it is.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#results" className={BUTTON_PRIMARY}>
              See flight results
            </a>
            <a href="#open" className={BUTTON_SECONDARY}>
              Open by design
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
