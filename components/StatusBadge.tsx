import { STATUS_LABELS, type Status } from './autonomy.data'

// Small state badge. Flying is solid marker; in development is an outline
// in clay. Texts come from STATUS_LABELS, plus an optional note.
export default function StatusBadge({ status, note }: { status: Status; note?: string }) {
  const flying = status === 'flying'
  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.15em] ${
        flying ? 'border-marker bg-marker text-bedrock' : 'border-clay/60 text-clay'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 ${flying ? 'bg-bedrock' : 'border border-clay'}`}
        aria-hidden="true"
      />
      {STATUS_LABELS[status]}
      {note && ` · ${note}`}
    </span>
  )
}
