import { STATUS_KIND, STATUS_LABELS, type Status } from './autonomy.data'

// Small state badge. Acquired states are solid marker; upcoming ones are an
// outline in clay. Texts come from STATUS_LABELS.
export default function StatusBadge({ status }: { status: Status }) {
  const acquired = STATUS_KIND[status] === 'acquired'
  return (
    <span
      className={`inline-flex items-center gap-2 border px-2.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.15em] ${
        acquired ? 'border-marker bg-marker text-bedrock' : 'border-clay/60 text-clay'
      }`}
    >
      <span
        className={`h-1.5 w-1.5 ${acquired ? 'bg-bedrock' : 'border border-clay'}`}
        aria-hidden="true"
      />
      {STATUS_LABELS[status]}
    </span>
  )
}
