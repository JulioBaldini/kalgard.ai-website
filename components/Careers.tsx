import Section, { Lead, TONES } from './Section'
import CareersBoard from './CareersBoard'
import { getBoardOpenings } from '@/lib/careers'

export default function Careers() {
  const t = TONES.dark
  return (
    <Section index="07" id="careers" label="Careers">
      <Lead
        strong="Join the mission to restore autonomy in flight."
        soft="For France, Europe and Ukraine."
      />

      <CareersBoard openings={getBoardOpenings()} tone="dark" />

      <p className={`mt-10 max-w-xl font-sans text-base font-light leading-relaxed ${t.muted}`}>
        Nothing that fits? We read every message. Reach out through the contact form
        below.
      </p>
    </Section>
  )
}
