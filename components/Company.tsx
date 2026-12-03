import Section, { LABEL, Lead, TONES } from './Section'
import { NEWS, isReady } from '@/content/news'

function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}

export default function Company() {
  const t = TONES.dark
  const news = NEWS.filter(isReady)

  return (
    <Section index="06" id="company" label="Company">
      <Lead strong="European. French at the core." />
      <p className={`mt-6 max-w-2xl font-sans text-lg font-light leading-relaxed ${t.muted}`}>
        Built and hosted in France, by engineers from across Europe. France first, then
        Europe and Ukraine.
      </p>

      {news.length > 0 && (
        <div className="mt-12">
          <h3 className={`${LABEL} ${t.label}`}>News</h3>
          <ul className="mt-4">
            {news.map((n) => (
              <li
                key={`${n.date}-${n.title}`}
                className={`grid gap-1 border-t py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6 ${t.rule}`}
              >
                <time dateTime={n.date} className={`font-sans text-sm ${t.muted}`}>
                  {formatDate(n.date)}
                </time>
                {n.href ? (
                  <a
                    href={n.href}
                    className={`font-sans text-base underline decoration-ink/30 underline-offset-4 hover:decoration-ink ${t.text}`}
                  >
                    {n.title}
                  </a>
                ) : (
                  <span className={`font-sans text-base ${t.text}`}>{n.title}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  )
}
