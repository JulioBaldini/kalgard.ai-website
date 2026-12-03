// The pack: a group of linked points, one of them singled out. Survey squares
// as in the hero, drawn with the site colors. Decorative only.
const POINTS: [number, number][] = [
  [40, 70], // 0
  [110, 30], // 1
  [120, 105], // 2 lead
  [190, 60], // 3
  [200, 135], // 4
  [270, 95], // 5
  [60, 140], // 6
]

const LINKS: [number, number][] = [
  [0, 1], [0, 2], [0, 6], [1, 2], [1, 3], [2, 3], [2, 4], [2, 6], [3, 5], [4, 5], [3, 4],
]

const LEAD = 2
const SIZE = 8

export default function PackMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 310 170"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {LINKS.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={POINTS[a][0]}
          y1={POINTS[a][1]}
          x2={POINTS[b][0]}
          y2={POINTS[b][1]}
          stroke="#8A7A60"
          strokeOpacity={a === LEAD || b === LEAD ? 0.7 : 0.35}
          strokeWidth={1}
        />
      ))}
      {POINTS.map(([x, y], i) =>
        i === LEAD ? (
          <g key={i}>
            <rect x={x - 9} y={y - 9} width={18} height={18} stroke="#FF5030" strokeOpacity={0.5} />
            <rect x={x - SIZE / 2} y={y - SIZE / 2} width={SIZE} height={SIZE} fill="#FF5030" />
          </g>
        ) : (
          <rect key={i} x={x - SIZE / 2} y={y - SIZE / 2} width={SIZE} height={SIZE} fill="#8A7A60" />
        ),
      )}
    </svg>
  )
}
