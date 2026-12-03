import Image from 'next/image'

// The MerlinSight module on its own: the render large and centred, three
// callouts tied to it by leader lines. Labels name parts only, never how
// they work.
//
// Anchors are points on the render, as fractions of the render (1448 x 1086).
// Each layout places the render in its frame and the labels around it; all
// frame coordinates are percentages.

type Part = { label: string; at: [number, number] }

const PARTS: Record<'camera' | 'compute' | 'mass', Part> = {
  camera: { label: 'Camera', at: [0.383, 0.785] },
  compute: { label: 'Compute', at: [0.65, 0.68] },
  mass: { label: '266 g', at: [0.3, 0.25] },
}

type Callout = {
  part: keyof typeof PARTS
  label: [number, number] // label position in the frame
  align: 'left' | 'right'
  elbow: (anchor: [number, number]) => [number, number]
}

type Layout = {
  frame: string // aspect and visibility classes
  image: { x: number; y: number; w: number; h: number }
  gap: number // space kept between line end and label
  callouts: Callout[]
}

// wide: 16:10 frame, render 60% wide, labels on the sides
const WIDE: Layout = {
  frame: 'hidden aspect-[16/10] md:block',
  image: { x: 20, y: 14, w: 60, h: 72 },
  gap: 8,
  callouts: [
    { part: 'mass', label: [2, 14], align: 'left', elbow: () => [26, 14] },
    { part: 'compute', label: [98, 46], align: 'right', elbow: () => [76, 46] },
    { part: 'camera', label: [2, 88], align: 'left', elbow: () => [30, 88] },
  ],
}

// narrow: square frame, render 80% wide, labels above and below
const NARROW: Layout = {
  frame: 'aspect-square md:hidden',
  image: { x: 10, y: 20, w: 80, h: 60 },
  gap: 24,
  callouts: [
    { part: 'mass', label: [2, 6], align: 'left', elbow: (a) => [a[0], 6] },
    { part: 'camera', label: [2, 94], align: 'left', elbow: (a) => [a[0], 94] },
    { part: 'compute', label: [98, 94], align: 'right', elbow: (a) => [a[0], 94] },
  ],
}

function Figure({ layout }: { layout: Layout }) {
  const { image, gap } = layout
  const anchor = (p: Part): [number, number] => [
    image.x + image.w * p.at[0],
    image.y + image.h * p.at[1],
  ]

  return (
    <figure className={`relative w-full ${layout.frame}`}>
      <Image
        src="/media/renders/merlinsight-mk2-r100.png"
        alt="MerlinSight MK2-R100 onboard module"
        width={1448}
        height={1086}
        sizes="(min-width: 1024px) 615px, 80vw"
        className="absolute object-contain"
        style={{
          left: `${image.x}%`,
          top: `${image.y}%`,
          width: `${image.w}%`,
          height: `${image.h}%`,
        }}
      />

      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        {layout.callouts.map((c) => {
          const a = anchor(PARTS[c.part])
          const e = c.elbow(a)
          const end = c.label[0] + (c.align === 'left' ? gap : -gap)
          return (
            <polyline
              key={c.part}
              points={`${a.join(',')} ${e.join(',')} ${end},${e[1]}`}
              stroke="#8A7A60"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
          )
        })}
      </svg>

      {layout.callouts.map((c) => {
        const [x, y] = anchor(PARTS[c.part])
        return (
          <span
            key={`dot-${c.part}`}
            aria-hidden="true"
            className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-marker"
            style={{ left: `${x}%`, top: `${y}%` }}
          />
        )
      })}

      <figcaption>
        <ul>
          {layout.callouts.map((c) => (
            <li
              key={c.part}
              className="absolute -translate-y-1/2 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-ink sm:text-xs"
              style={
                c.align === 'left'
                  ? { left: `${c.label[0]}%`, top: `${c.label[1]}%` }
                  : { right: `${100 - c.label[0]}%`, top: `${c.label[1]}%` }
              }
            >
              {PARTS[c.part].label}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}

export default function Module() {
  return (
    <section id="module" className="bg-bedrock px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
      <div className="mx-auto max-w-5xl">
        <div className="h-px w-full bg-ink/15" />
        <div className="grid gap-6 pt-5 md:grid-cols-[1fr_2fr] md:gap-14">
          <p className="flex items-center gap-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-clay">
            <span className="h-2 w-2 bg-marker" aria-hidden="true" />
            Module
          </p>
          <h2 className="font-display text-4xl font-medium uppercase leading-none text-ink md:text-h1">
            MerlinSight.{' '}
            <span className="text-ink/45">Inside your aircraft.</span>
          </h2>
        </div>

        <div className="mt-6">
          <Figure layout={WIDE} />
          <Figure layout={NARROW} />
        </div>
      </div>
    </section>
  )
}
