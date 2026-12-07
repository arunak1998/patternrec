import { SECTIONS } from '../data/sections.js'

export default function TocList({ active, onNavigate }) {
  return (
    <ol className="toc">
      {SECTIONS.map((section) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className={`toc-link${section.id === active ? ' current' : ''}`}
            aria-current={section.id === active ? 'location' : undefined}
            onClick={onNavigate}
          >
            <span className="toc-num" aria-hidden="true">
              {section.num}
            </span>
            {section.title}
          </a>
        </li>
      ))}
    </ol>
  )
}
