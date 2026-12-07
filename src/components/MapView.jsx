import { show } from '../lib/traces.js'

// The HashMap as a list of key → value chalk rows.
export default function MapView({ title, entries, newKey, matchKey, seedKey }) {
  return (
    <div className="map">
      <p className="map-title">{title}</p>
      {entries.length === 0 ? (
        <p className="map-empty">{'{ }'} empty</p>
      ) : (
        <ul className="map-entries">
          {entries.map(([key, value]) => {
            const tone = key === matchKey ? 'match' : key === newKey ? 'new' : ''
            return (
              <li key={key} className={`map-row ${tone}`}>
                <span className="map-key">{show(key)}</span>
                <span className="map-arrow" aria-hidden="true">→</span>
                <span className="sr-only">maps to</span>
                <span className="map-val">{value}</span>
                {tone === 'match' && <span className="map-tag">partner ✓</span>}
                {tone === 'new' && <span className="map-tag">stored</span>}
                {key === seedKey && !tone && <span className="map-tag">seed</span>}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
