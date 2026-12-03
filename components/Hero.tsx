import Header from './Header'
import HeroVideo from './HeroVideo'

export default function Hero() {
  return (
    <section id="home" className="relative h-screen overflow-hidden bg-bedrock">
      {/* plain bedrock shows while the footage is not playing */}
      <HeroVideo />

      {/* scrim: darkens the bottom-left so nothing fights the title */}
      <div className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-bedrock via-bedrock/40 to-transparent" />

      <Header />

      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
        <div className="md:max-w-xl">
          <h1 className="font-display text-5xl font-medium uppercase leading-none text-ink md:text-h1">
            Navigate together.
          </h1>
          <p className="mt-4 font-sans text-xl font-light leading-tight text-ink md:text-h4 md:leading-snug">
            The layer above position.
          </p>
          <a
            href="#contact"
            className="mt-6 block w-full bg-marker px-7 py-3 text-center font-sans text-sm font-semibold uppercase tracking-wide text-ink transition-all duration-200 hover:-translate-y-0.5 hover:bg-salmon-2 hover:shadow-lg hover:shadow-marker/30 md:inline-block md:w-auto md:text-left"
          >
            Request a demo
          </a>
        </div>
      </div>
    </section>
  )
}
