import Statement from './Statement'

// Takes over the sovereignty paragraph that used to close the Mission
// section, minus the map clause and the repeated "engineered in France".
export default function Europe() {
  return (
    <Statement
      id="europe"
      title="European. French at the core."
      tone="dark"
      lines={[
        'Engineered in France. Built for Europe and Ukraine.',
        'Free of foreign compute dependencies.',
      ]}
    />
  )
}
