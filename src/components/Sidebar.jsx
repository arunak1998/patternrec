import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/sections.js'
import Progress from './Progress.jsx'
import TocList from './TocList.jsx'

// Desktop-only chapter list (hidden below 1024px by CSS).
export default function Sidebar({ active }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#start">
        <span className="brand-mark" aria-hidden="true">✦</span> Pattern Sheet
      </a>
      <Progress active={active} />
      <nav aria-label="Sections">
        <TocList active={active} />
      </nav>
      <a className="sidebar-foot" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
        {INSTAGRAM_HANDLE}
      </a>
    </aside>
  )
}
