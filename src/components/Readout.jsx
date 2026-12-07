// A row of small "name = value" chips under the stepper.
export default function Readout({ items }) {
  return (
    <dl className="readout">
      {items.map((item) => (
        <div key={item.label} className={`readout-item ${item.tone ?? ''}`}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
