// Content of the Autonomy section: one chain, three products, each with its
// state. Badge texts live in STATUS_LABELS only: change them here.

export type Status = 'flying' | 'flightTest' | 'development'

export const STATUS_LABELS: Record<Status, string> = {
  flying: 'Flying today',
  flightTest: 'In flight test',
  development: 'In development',
}

// 'acquired' states are drawn solid, 'upcoming' ones outlined.
export const STATUS_KIND: Record<Status, 'acquired' | 'upcoming'> = {
  flying: 'acquired',
  flightTest: 'acquired',
  development: 'upcoming',
}

export type Product = {
  id: 'merlinsight' | 'supermaps' | 'swarm'
  name: string
  line: string
  status: Status
}

// One line each, outcome only: nothing on method, maps or what the drones
// exchange.
export const PRODUCTS: Product[] = [
  { id: 'merlinsight', name: 'MerlinSight', line: 'Onboard module. Passive sensing. 266 g.', status: 'flying' },
  { id: 'supermaps', name: 'Supermaps', line: 'Know the terrain, and what changed.', status: 'flightTest' },
  { id: 'swarm', name: 'Swarm', line: 'One sees. All arrive. Flight in 2027.', status: 'development' },
]
