// "When the problem says..." recognition chips.
export default function Cues({ items }) {
  return (
    <div className="cues">
      <p className="cues-label">Spot it when the problem says</p>
      <ul className="cues-list">
        {items.map((cue) => (
          <li key={cue}>“{cue}”</li>
        ))}
      </ul>
    </div>
  )
}
