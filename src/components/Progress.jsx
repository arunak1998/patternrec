import { SECTIONS } from '../data/sections.js'

// "Section 3 of 7" label plus a chalk progress bar.
export default function Progress({ active }) {
  const index = Math.max(0, SECTIONS.findIndex((s) => s.id === active))
  const percent = ((index + 1) / SECTIONS.length) * 100
  return (
    <div className="progress">
      <span className="progress-label">{SECTIONS[index].title}</span>
      <span className="progress-track" aria-hidden="true">
        <span style={{ width: `${percent}%` }} />
      </span>
    </div>
  )
}
