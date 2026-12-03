import type { ReactNode } from 'react'

// Shared frame of every home page section: a hairline, then a small label
// on the left and the content on the right (one column on mobile, label on
// top). The label is the smallest thing in the block. `wide` content (a
// media grid, a figure) runs under both columns.

export type Tone = 'dark' | 'light'

// Muted tones are set for AA contrast: ink/55 on bedrock is 4.8:1,
// bedrock/65 on ink is 5.3:1. Clay as body text only on bedrock (4.6:1);
// `accent` (clay) is for large type only, where 3:1 is enough (3.0:1 on ink).
export const TONES: Record<
  Tone,
  { bg: string; text: string; muted: string; accent: string; label: string; rule: string }
> = {
  dark: {
    bg: 'bg-bedrock',
    text: 'text-ink',
    muted: 'text-ink/55',
    accent: 'text-clay',
    label: 'text-clay',
    rule: 'border-ink/15',
  },
  light: {
    bg: 'bg-ink',
    text: 'text-bedrock',
    muted: 'text-bedrock/65',
    accent: 'text-clay',
    label: 'text-bedrock/65',
    rule: 'border-bedrock/15',
  },
}

export const LABEL = 'font-sans text-xs font-medium uppercase tracking-[0.2em]'

type Props = {
  id?: string
  label: string
  // shown before the label, e.g. '01'
  index?: string
  tone?: Tone
  children?: ReactNode
  wide?: ReactNode
  className?: string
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
      <div className={`mx-auto max-w-5xl border-t pt-6 ${t.rule}`}>
        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-12">
          <h2 className={`${LABEL} ${t.label}`}>
            {index && <span className="mr-3 tabular-nums opacity-70">{index}</span>}
            {label}
          </h2>
          {children && <div className="min-w-0">{children}</div>}
        </div>
        {wide && <div className="mt-12">{wide}</div>}
      </div>
    </section>
  )
}

// The main statement of a block: a claim in full tone, then its explanation
// in clay, both at the same size.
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
    <p
      className={`font-display text-3xl font-medium leading-[1.05] md:text-[44px] ${t.text}`}
    >
      {strong}
      {soft && <span className={t.accent}> {soft}</span>}
    </p>
  )
}

// Buttons: the only place, with status badges, where the marker is used.
export const BUTTON =
  'inline-block px-6 py-3 text-center font-sans text-[13px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200'
export const BUTTON_PRIMARY = `${BUTTON} bg-marker text-bedrock hover:bg-salmon-2`
export const BUTTON_SECONDARY = `${BUTTON} border border-ink/40 text-ink hover:border-ink`

// Title of a block inside a section: smaller than the section's Lead.
export const LEAD_SMALL = 'font-display text-2xl font-medium leading-[1.1] md:text-h3'
