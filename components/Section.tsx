import type { ReactNode } from 'react'

// Shared frame of every home page section: a hairline, then a small label
// on the left and the content on the right (one column on mobile, label on
// top). The label is the smallest thing in the block. `wide` content (a
// media grid, a figure) runs under both columns.

export type Tone = 'dark' | 'light'

// Muted tones are set for AA contrast: ink/55 on bedrock is 4.8:1,
// bedrock/65 on ink is 5.3:1. Clay is only used on bedrock (4.6:1).
export const TONES: Record<
  Tone,
  { bg: string; text: string; muted: string; label: string; rule: string }
> = {
  dark: {
    bg: 'bg-bedrock',
    text: 'text-ink',
    muted: 'text-ink/55',
    label: 'text-clay',
    rule: 'border-ink/15',
  },
  light: {
    bg: 'bg-ink',
    text: 'text-bedrock',
    muted: 'text-bedrock/65',
    label: 'text-bedrock/65',
    rule: 'border-bedrock/15',
  },
}

export const LABEL = 'font-sans text-xs font-medium uppercase tracking-[0.2em]'

type Props = {
  id?: string
  label: string
  // survey-style index shown before the label, e.g. '01'
  index?: string
  tone?: Tone
  children?: ReactNode
  wide?: ReactNode
  className?: string
}

// Heading row of a section, read like a survey marker: a square, the index,
// the label, then a rule running to the edge.
export function Marker({ label, index, tone = 'dark' }: { label: string; index?: string; tone?: Tone }) {
  const t = TONES[tone]
  const square = tone === 'dark' ? 'bg-clay' : 'bg-bedrock/65'
  const rule = tone === 'dark' ? 'bg-ink/15' : 'bg-bedrock/15'
  return (
    <div className="flex items-center gap-3">
      <span className={`h-1.5 w-1.5 shrink-0 ${square}`} aria-hidden="true" />
      {index && (
        <span className={`font-display text-sm font-medium tabular-nums ${t.label}`} aria-hidden="true">
          {index}
        </span>
      )}
      <h2 className={`${LABEL} ${t.label}`}>{label}</h2>
      <span className={`h-px flex-1 ${rule}`} aria-hidden="true" />
    </div>
  )
}

export default function Section({
  id,
  label,
  index,
  tone = 'dark',
  children,
  wide,
  className = 'py-16 lg:py-20',
}: Props) {
  const t = TONES[tone]
  return (
    <section id={id} className={`${t.bg} scroll-mt-16 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="mx-auto max-w-5xl">
        <Marker label={label} index={index} tone={tone} />
        {children && <div className="mt-8 min-w-0 md:mt-10">{children}</div>}
        {wide && <div className="mt-12">{wide}</div>}
      </div>
    </section>
  )
}

// The main statement of a block: the claim in display type, then its
// explanation on its own line, smaller, in body type.
export function Lead({
  strong,
  soft,
  tone = 'dark',
}: {
  strong: string
  soft?: string
  tone?: Tone
}) {
  const t = TONES[tone]
  return (
    <div className="max-w-4xl">
      <p className={`font-display text-3xl font-medium leading-[1.05] md:text-[44px] ${t.text}`}>
        {strong}
      </p>
      {soft && (
        <p className={`mt-4 max-w-2xl font-sans text-lg font-light leading-relaxed md:text-xl ${t.muted}`}>
          {soft}
        </p>
      )}
    </div>
  )
}

// Buttons: the only place, with status badges, where the marker is used.
export const BUTTON =
  'inline-block px-6 py-3 text-center font-sans text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200'
export const BUTTON_PRIMARY = `${BUTTON} bg-marker text-bedrock hover:bg-salmon-2`
export const BUTTON_SECONDARY = `${BUTTON} border border-ink/40 text-ink hover:border-ink`

// Title of a block inside a section: smaller than the section's Lead.
export const LEAD_SMALL = 'font-display text-2xl font-medium leading-[1.1] md:text-h3'
