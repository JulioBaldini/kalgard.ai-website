import Section, { Lead } from './Section'

export default function Mission() {
  return (
    <Section index="01" id="mission" label="Mission" tone="light">
      <Lead
        tone="light"
        strong="We build the navigation intelligence that keeps aircraft on course without GNSS."
        soft="One aircraft or many, in the conditions where others stop."
      />
    </Section>
  )
}
