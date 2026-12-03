import Section, { LABEL, Lead, TONES } from './Section'
import StatusBadge from './StatusBadge'
import { PRODUCTS } from './autonomy.data'

// Three products, one system: an intro, then the three blocks in the same
// format. The MerlinSight render follows straight after (Module).
export default function Autonomy() {
  const t = TONES.dark
  return (
    <Section index="03" id="autonomy" label="Autonomy" className="pt-16 lg:pt-20">
      <Lead
        strong="Three products, one system."
        soft="Each one works alone. Together they go further."
      />

      {/* three columns, each opened by a heavy rule like a layer edge */}
      <ul className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-3 lg:gap-8">
        {PRODUCTS.map((p) => (
          <li key={p.id} className="flex flex-col border-t-2 border-ink/70 pt-5">
            <p className={`${LABEL} ${t.label}`}>{p.label}</p>
            <h3 className={`mt-5 font-display text-h3 font-medium leading-none ${t.text}`}>{p.name}</h3>
            <p className={`mt-3 font-display text-xl font-medium leading-snug ${t.text}`}>{p.claim}</p>
            <p className={`mt-4 font-sans text-base font-light leading-relaxed ${t.muted}`}>{p.body}</p>
            <div className="mt-6 lg:mt-auto lg:pt-6">
              <StatusBadge status={p.status} note={p.statusNote} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
