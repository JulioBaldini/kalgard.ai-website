import Section, { Lead } from './Section'

export default function Mission() {
  return (
    <Section id="mission" label="Mission" tone="light">
      <Lead
        tone="light"
        strong="We build the navigation intelligence that keeps aircraft on course without GNSS."
        soft="For one aircraft or many, in conditions that stop other systems."
      />
    </Section>
  )
}
