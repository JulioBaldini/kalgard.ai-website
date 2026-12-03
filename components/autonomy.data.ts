// Content of the Autonomy section: three products, one system. Badge texts
// live in STATUS_LABELS; a product's `statusNote` is appended to its badge.

export type Status = 'flying' | 'development'

export const STATUS_LABELS: Record<Status, string> = {
  flying: 'Flying today',
  development: 'In development',
}

export type Product = {
  id: 'merlinsight' | 'supermaps' | 'swarm'
  label: string
  name: string
  claim: string
  body: string
  status: Status
  statusNote?: string
}

export const PRODUCTS: Product[] = [
  {
    id: 'merlinsight',
    label: 'Position',
    name: 'MerlinSight.',
    claim: 'Know where you are without GNSS.',
    body: 'Turns what a camera sees into a position for the autopilot. Passive, computed on board. Ships as a 266\u00a0g module, or as software on the sensors and compute you already fly.',
    status: 'flying',
  },
  {
    id: 'supermaps',
    label: 'Terrain',
    name: 'Supermaps.',
    claim: 'Maps built for the algorithm, not the eye.',
    body: 'AI-generated maps that tell the aircraft where visual positioning holds and where it will not. Better fixes for a single aircraft, better routes for a swarm.',
    status: 'development',
  },
  {
    id: 'swarm',
    label: 'Collective',
    name: 'Swarm.',
    claim: 'One sees, all arrive.',
    body: 'Sensor fusion across every drone: when one holds its fix, the whole swarm knows where it is. Our flight-behaviour models read the Supermaps to decide how the swarm moves through night, water, snow and cloud.',
    status: 'development',
    statusNote: 'first flight 2027',
  },
]
