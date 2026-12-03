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
    body: 'A position for the autopilot, computed on board. Passive. Ships as a 266\u00a0g module, or as software on your own hardware.',
    status: 'flying',
  },
  {
    id: 'supermaps',
    label: 'Terrain',
    name: 'Supermaps.',
    claim: 'Know the ground before you fly it.',
    body: 'AI-built terrain models for mission preparation and autonomous flight. See the terrain, and what has changed since.',
    status: 'development',
  },
  {
    id: 'swarm',
    label: 'Collective',
    name: 'Swarm.',
    claim: 'Many aircraft, flying as one.',
    body: 'Flight behaviours that move a group through night, water, snow and cloud.',
    status: 'development',
    statusNote: 'first flight 2027',
  },
]
