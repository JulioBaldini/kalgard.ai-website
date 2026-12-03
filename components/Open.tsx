import Section, { Lead, TONES } from './Section'

const PRINCIPLES = [
  {
    title: 'Any position source',
    body: 'The swarm layer accepts MerlinSight or a third-party module. Advanced features run on MerlinSight.',
  },
  {
    title: 'Module or software',
    body: 'MerlinSight ships as hardware, or runs on the camera and compute already in your aircraft.',
  },
  {
    title: 'Standard outputs',
    body: 'MAVLink, NMEA and Cursor on Target, read by the autopilots and C2 you already have.',
  },
  {
    title: 'Neutral',
    body: 'No drones of our own. We never compete with integrators.',
  },
]

export default function Open() {
  const t = TONES.dark
  return (
    <Section id="open" label="Open by design">
      <Lead
        strong="We don't build drones."
        soft="We make the ones you field navigate together."
      />
      <p className={`mt-6 max-w-2xl font-sans text-lg font-light leading-relaxed ${t.muted}`}>
        Kalgard builds no airframes, radios or mission software. Our layer sits on top of the
        ones you already use.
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
