import Section, { Lead } from './Section'

export default function Mission() {
  return (
    <Section id="mission" label="Mission" tone="light">
      <Lead
        tone="light"
        strong="We build the navigation intelligence that keeps aircraft on course without GNSS."
        soft="Each layer compounds: a module, the maps it reads, the swarm it flies in."
      />
    </Section>
  )
}
