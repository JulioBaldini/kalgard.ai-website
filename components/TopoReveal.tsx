// Hero background: contour lines that draw themselves in once, on load.
// Lines only. Under reduced motion they show fully drawn (globals.css).

import { TOPO_DESKTOP, TOPO_MOBILE, type TopoVariant } from './topoReveal.data'

function TopoSvg({ variant, className }: { variant: TopoVariant; className: string }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox={variant.viewBox}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      {variant.paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          stroke="#8A7A60"
          strokeWidth={p.major ? 2 : 1}
          strokeOpacity={p.major ? 0.45 : 0.35}
          pathLength={1}
          className="topo-line"
          style={{ animationDelay: `${p.delay}s` }}
        />
      ))}
    </svg>
  )
}

export default function TopoReveal({ className = '' }: { className?: string }) {
  return (
    <>
      <TopoSvg variant={TOPO_MOBILE} className={`md:hidden ${className}`} />
      <TopoSvg variant={TOPO_DESKTOP} className={`hidden md:block ${className}`} />
    </>
  )
}
