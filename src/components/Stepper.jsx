// Step pills plus Prev / Next. Arrow keys work while focus is inside.
// Buttons use aria-disabled (not disabled) so keyboard focus is never lost at the ends.
export default function Stepper({ label, steps, index, onChange }) {
  const last = steps.length - 1
  const go = (i) => onChange(Math.max(0, Math.min(last, i)))

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(index + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(index - 1)
    }
  }

  return (
    <div className="stepper" role="group" aria-label={label} onKeyDown={handleKeyDown}>
      <ol className="stepper-pills">
        {steps.map((step, i) => (
          <li key={i}>
            <button
              type="button"
              className={`pill${i === index ? ' active' : ''}${i < index ? ' done' : ''}`}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => go(i)}
            >
              {step.label}
            </button>
          </li>
        ))}
      </ol>
      <div className="stepper-nav">
        <button type="button" className="btn ghost" aria-disabled={index === 0} onClick={() => go(index - 1)}>
          ← Prev
        </button>
        <span className="stepper-count" aria-hidden="true">
          {index} / {last}
        </span>
        <button type="button" className="btn" aria-disabled={index === last} onClick={() => go(index + 1)}>
          Next →
        </button>
      </div>
    </div>
  )
}
