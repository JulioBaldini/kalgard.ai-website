// Content of the Autonomy section: four degrees of one chain, each with its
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

export type Degree = {
  number: string
  title: string
  line: string
  status: Status
}

export const DEGREES: Degree[] = [
  { number: '01', title: 'Locate', line: 'Know where you are, receiving nothing.', status: 'flying' },
  { number: '02', title: 'Know the terrain', line: 'Know where things are, and what changed.', status: 'flightTest' },
  { number: '03', title: 'Fly', line: 'Hold the path that reaches the objective.', status: 'development' },
  { number: '04', title: 'Act together', line: 'One sees. All arrive.', status: 'development' },
]
