import Section, { LEAD_SMALL, LABEL, Lead, TONES } from './Section'
import StatusBadge from './StatusBadge'
import { PRODUCTS } from './autonomy.data'

// Three products, one system: an intro, then the three blocks in the same
// format. The MerlinSight render follows straight after (Module).
export default function Autonomy() {
  const t = TONES.dark
  return (
    <Section id="autonomy" label="Autonomy" className="pt-16 lg:pt-20">
      <Lead
        strong="Three products, one system."
        soft="Each one works alone. Together they take a swarm across terrain no single drone can cross."
      />

      <ul className="mt-12 md:mt-16">
        {PRODUCTS.map((p) => (
          <li key={p.id} className={`border-t py-8 md:py-10 ${t.rule}`}>
            <p className={`${LABEL} ${t.label}`}>{p.label}</p>
            <h3 className={`mt-4 ${LEAD_SMALL} ${t.text}`}>
              {p.name} <span className={t.muted}>{p.claim}</span>
            </h3>
            <p className={`mt-4 max-w-2xl font-sans text-base font-light leading-relaxed ${t.muted}`}>
              {p.body}
            </p>
            <div className="mt-5">
              <StatusBadge status={p.status} note={p.statusNote} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
