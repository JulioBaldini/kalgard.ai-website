'use client'

import { useEffect, useRef } from 'react'
import { TOPO_DESKTOP, TOPO_MOBILE, type TopoVariant } from './topoReveal.data'

// Hero backdrop: contour lines, and a swarm that loses its fix and gets it
// back. Each cycle the drones drift (their uncertainty rings grow), one of
// them gets a fix, and the others snap back as the link from it reaches
// them. It illustrates the hero line; it says nothing about the method.
//
// Server render and reduced motion show the settled frame: every drone in
// place, linked to the one that has the fix. The loop starts from that frame,
// and stops while the hero is off screen or the tab is hidden.

// Formation, in the swarm's own 400 x 300 frame.
const DRONES: [number, number][] = [
  [78, 96],
  [166, 58],
  [258, 82],
  [338, 126],
  [112, 176],
  [204, 146],
  [292, 196],
  [152, 244],
  [246, 252],
]

// Fixed, so the server and client agree: drift direction and strength.
const DRIFT = DRONES.map((_, i) => {
  const a = (i * 137.5 * Math.PI) / 180
  return { x: Math.cos(a), y: Math.sin(a), k: 0.6 + 0.4 * (((i * 7) % 5) / 4) }
})

// Order in which drones get the fix, one per cycle.
const LEADS = [5, 2, 7, 0, 3, 6]

// Phase lengths, in seconds.
const DRIFT_S = 3.4
const FIX_S = 0.5
const SHARE_S = 1.4
const HOLD_S = 1.9
const CYCLE_S = DRIFT_S + FIX_S + SHARE_S + HOLD_S
const SHARE_AT = DRIFT_S + FIX_S

const MAX_DRIFT = 26
const DOT = 5

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const easeOut = (v: number) => 1 - Math.pow(1 - v, 3)

// When the link from the lead reaches drone i: nearer drones first.
function arrival(lead: number, i: number) {
  const [lx, ly] = DRONES[lead]
  const [x, y] = DRONES[i]
  return SHARE_AT + (Math.hypot(x - lx, y - ly) / 300) * SHARE_S * 0.8
}

function Contours({ variant, className }: { variant: TopoVariant; className: string }) {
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
          strokeWidth={p.major ? 1.5 : 1}
          strokeOpacity={p.major ? 0.3 : 0.18}
        />
      ))}
    </svg>
  )
}

export default function HeroSwarm() {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dots = Array.from(svg.querySelectorAll<SVGRectElement>('[data-dot]'))
    const rings = Array.from(svg.querySelectorAll<SVGCircleElement>('[data-ring]'))
    const links = Array.from(svg.querySelectorAll<SVGLineElement>('[data-link]'))
    const pulse = svg.querySelector<SVGCircleElement>('[data-pulse]')!

    // start inside the hold phase, so the first frame is the settled one
    const start = performance.now() - (SHARE_AT + SHARE_S) * 1000
    let raf = 0
    let onScreen = true

    const frame = (now: number) => {
      raf = 0
      if (!onScreen || document.hidden) return

      const t = (now - start) / 1000
      const ct = t % CYCLE_S
      const lead = LEADS[Math.floor(t / CYCLE_S) % LEADS.length]
      const sx = Math.sin(t * 0.25) * 8
      const sy = Math.cos(t * 0.19) * 5

      const pos = DRONES.map(([x, y], i) => {
        let d: number
        if (ct < DRIFT_S) d = easeOut(ct / DRIFT_S)
        else if (i === lead) d = 1 - clamp((ct - DRIFT_S) / FIX_S)
        else d = 1 - easeOut(clamp((ct - arrival(lead, i)) / 0.45))
        const m = d * MAX_DRIFT * DRIFT[i].k
        return { x: x + sx + DRIFT[i].x * m, y: y + sy + DRIFT[i].y * m, d }
      })

      const lit = ct >= DRIFT_S
      pos.forEach((p, i) => {
        const isLead = lit && i === lead
        dots[i].setAttribute('x', String(p.x - DOT / 2))
        dots[i].setAttribute('y', String(p.y - DOT / 2))
        dots[i].setAttribute('fill-opacity', isLead ? '1' : '0.6')
        rings[i].setAttribute('cx', String(p.x))
        rings[i].setAttribute('cy', String(p.y))
        rings[i].setAttribute('r', String(4 + p.d * 22))
        rings[i].setAttribute('stroke-opacity', String(p.d * 0.45))

        const link = links[i]
        if (i === lead) {
          link.setAttribute('stroke-opacity', '0')
          return
        }
        const grow = clamp((ct - (arrival(lead, i) - 0.35)) / 0.35)
        const fade = ct > CYCLE_S - 0.8 ? (CYCLE_S - ct) / 0.8 : 1
        const l = pos[lead]
        link.setAttribute('x1', String(l.x))
        link.setAttribute('y1', String(l.y))
        link.setAttribute('x2', String(l.x + (p.x - l.x) * grow))
        link.setAttribute('y2', String(l.y + (p.y - l.y) * grow))
        link.setAttribute('stroke-opacity', String(grow * fade * 0.4))
      })

      const k = clamp((ct - DRIFT_S) / 1.2)
      pulse.setAttribute('cx', String(pos[lead].x))
      pulse.setAttribute('cy', String(pos[lead].y))
      pulse.setAttribute('r', String(6 + k * 30))
      pulse.setAttribute('stroke-opacity', String(lit && k < 1 ? (1 - k) * 0.6 : 0))

      raf = requestAnimationFrame(frame)
    }

    const resume = () => {
      if (onScreen && !document.hidden && !raf) raf = requestAnimationFrame(frame)
    }
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting
      resume()
    })
    io.observe(svg)
    document.addEventListener('visibilitychange', resume)
    resume()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      document.removeEventListener('visibilitychange', resume)
    }
  }, [])

  // settled frame
  const lead = LEADS[0]
  const [lx, ly] = DRONES[lead]

  return (
    <>
      <Contours variant={TOPO_MOBILE} className="md:hidden" />
      <Contours variant={TOPO_DESKTOP} className="hidden md:block" />

      <div className="pointer-events-none absolute left-1/2 top-[14%] z-[1] aspect-[4/3] w-[86vw] -translate-x-1/2 md:left-auto md:right-[6%] md:top-[16%] md:w-[46vw] md:max-w-[760px] md:translate-x-0">
        <svg
          ref={ref}
          className="h-full w-full overflow-visible"
          viewBox="0 0 400 300"
          fill="none"
          aria-hidden="true"
        >
          {DRONES.map(([x, y], i) => (
            <line
              key={`l-${i}`}
              data-link=""
              x1={lx}
              y1={ly}
              x2={x}
              y2={y}
              stroke="#E0DACE"
              strokeOpacity={i === lead ? 0 : 0.4}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {DRONES.map(([x, y], i) => (
            <circle
              key={`r-${i}`}
              data-ring=""
              cx={x}
              cy={y}
              r={4}
              stroke="#E0DACE"
              strokeOpacity={0}
              strokeDasharray="2 3"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <circle
            data-pulse=""
            cx={lx}
            cy={ly}
            r={6}
            stroke="#E0DACE"
            strokeOpacity={0}
            vectorEffect="non-scaling-stroke"
          />
          {DRONES.map(([x, y], i) => (
            <rect
              key={`d-${i}`}
              data-dot=""
              x={x - DOT / 2}
              y={y - DOT / 2}
              width={DOT}
              height={DOT}
              fill="#E0DACE"
              fillOpacity={i === lead ? 1 : 0.6}
            />
          ))}
        </svg>
      </div>
    </>
  )
}
