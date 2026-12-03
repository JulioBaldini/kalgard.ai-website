import Section, { Lead } from './Section'

export default function Mission() {
  return (
    <Section id="mission" label="Mission" tone="light">
      <Lead
        tone="light"
        strong="We build the collective intelligence that keeps drone swarms on course without GNSS."
        soft="Alone, every drone eventually loses its fix. Together, one always sees."
      />
    </Section>
  )
}
