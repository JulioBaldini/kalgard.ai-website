import Section, { Lead, TONES } from './Section'

const PRINCIPLES = [
  {
    title: 'Fits your system',
    body: 'Works with the autopilots, sensors and C2 you already use.',
  },
  {
    title: 'Module or software',
    body: 'MerlinSight comes as a hardware module, or runs on the computer already in your aircraft.',
  },
  {
    title: 'Standard outputs',
    body: 'MAVLink, NMEA and Cursor on Target, read by the autopilots and C2 you already have.',
  },
  {
    title: 'Neutral',
    body: 'We have no drones of our own, so we never compete with integrators.',
  },
]

export default function Open() {
  const t = TONES.dark
  return (
    <Section id="open" label="Open by design">
      <Lead
        strong="We don't build drones."
        soft="We make the ones you already fly go further."
      />
      <p className={`mt-6 max-w-2xl font-sans text-lg font-light leading-relaxed ${t.muted}`}>
        Kalgard does not build airframes, radios or mission software. Our software works with
        the ones you already use.
      </p>

      <dl className="mt-12 grid gap-8 md:grid-cols-2 md:gap-x-12">
        {PRINCIPLES.map(({ title, body }) => (
          <div key={title} className={`border-t pt-5 ${t.rule}`}>
            <dt className={`font-display text-2xl font-medium leading-[1.1] ${t.text}`}>{title}</dt>
            <dd className={`mt-3 font-sans text-base font-light leading-relaxed ${t.muted}`}>
              {body}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
