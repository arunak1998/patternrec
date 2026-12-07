import { tokenizeLine } from '../lib/highlight.js'

// Python code with syntax colours, line numbers and an optional highlighted line.
// `activeLine` is a piece of text; the first line containing it is highlighted.
export default function CodeBlock({ code, title, badge, activeLine }) {
  const lines = code.trimEnd().split('\n')
  const activeIndex = activeLine ? lines.findIndex((line) => line.includes(activeLine)) : -1

  return (
    <figure className="code">
      {title && (
        <figcaption className="code-head">
          <span>{title}</span>
          {badge && <span className="code-badge">{badge}</span>}
        </figcaption>
      )}
      <pre className="code-body" tabIndex={0}>
        <code>
          {lines.map((line, i) => (
            <span key={i} className={i === activeIndex ? 'code-line is-active' : 'code-line'}>
              {tokenizeLine(line).map((token, j) =>
                token.type === 'plain' ? (
                  token.text
                ) : (
                  <span key={j} className={`tok-${token.type}`}>
                    {token.text}
                  </span>
                ),
              )}
              {'\n'}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
