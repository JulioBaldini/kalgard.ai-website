// Short statement section: a rule, a title and a few lines. Tone mirrors
// SectionHeader: 'dark' text on bedrock, 'light' text on ink.
type Props = {
  id: string
  title: string
  lines: string[]
  tone?: 'dark' | 'light'
}

export default function Statement({ id, title, lines, tone = 'dark' }: Props) {
  const bg = tone === 'dark' ? 'bg-bedrock' : 'bg-ink'
  const text = tone === 'dark' ? 'text-ink' : 'text-bedrock'
  const body = tone === 'dark' ? 'text-ink/80' : 'text-bedrock/80'
  const rule = tone === 'dark' ? 'bg-ink/15' : 'bg-bedrock/15'

  return (
    <section id={id} className={`${bg} px-4 py-20 sm:px-6 lg:px-8 lg:py-28`}>
      <div className="mx-auto max-w-5xl">
        <div className={`h-px w-full ${rule}`} />
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-14">
          <div className="flex items-start gap-4">
            <span className="mt-2 h-2 w-2 shrink-0 bg-marker" aria-hidden="true" />
            <h2
              className={`font-display text-3xl font-medium uppercase leading-none md:text-h2 ${text}`}
            >
              {title}
            </h2>
          </div>
          <div className="space-y-3">
            {lines.map((line) => (
              <p key={line} className={`font-sans text-lg font-light leading-relaxed ${body}`}>
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
