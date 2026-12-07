// Before / after complexity, side by side.
export default function Complexity({ before, after }) {
  return (
    <div className="complexity">
      <div className="complexity-card before">
        <p className="complexity-label">Brute force</p>
        <p>
          Time <strong>{before.time}</strong>
        </p>
        <p>
          Space <strong>{before.space}</strong>
        </p>
      </div>
      <span className="complexity-arrow" aria-hidden="true">
        →
      </span>
      <div className="complexity-card after">
        <p className="complexity-label">HashMap</p>
        <p>
          Time <strong>{after.time}</strong>
        </p>
        <p>
          Space <strong>{after.space}</strong>
        </p>
      </div>
    </div>
  )
}
