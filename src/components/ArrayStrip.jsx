// The array as a row of chalk boxes.
// items: [{ value, tone, below }]. tone: '' | 'current' | 'visited' | 'match'.
export default function ArrayStrip({ items, belowLabel }) {
  return (
    <div className="array">
      <ol className="array-cells" aria-label="nums">
        {items.map((item, i) => (
          <li key={i} className={`cell ${item.tone}`}>
            <span className="cell-value">{item.value}</span>
            <span className="cell-index">i={i}</span>
            {belowLabel && (
              <span className="cell-below">
                <span className="sr-only">{belowLabel} </span>
                {item.below || '·'}
              </span>
            )}
          </li>
        ))}
      </ol>
      {belowLabel && <p className="array-legend">Bottom row: {belowLabel}</p>}
    </div>
  )
}
