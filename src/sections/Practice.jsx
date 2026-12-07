import CodeBlock from '../components/CodeBlock.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { PROBLEM_GROUPS } from '../data/problems.js'

function ProblemCard({ problem }) {
  const { num, title, slug, difficulty, hint, code, time, space, note } = problem
  return (
    <li className="problem">
      <div className="problem-top">
        <span className="problem-num">#{num}</span>
        <span className={`diff diff-${difficulty.toLowerCase()}`}>{difficulty}</span>
      </div>
      <h4 className="problem-title">
        <a href={`https://leetcode.com/problems/${slug}/`} target="_blank" rel="noopener noreferrer">
          {title}
          <span aria-hidden="true"> ↗</span>
          <span className="sr-only"> (LeetCode {num}, opens in a new tab)</span>
        </a>
      </h4>
      <p className="problem-hint">{hint}</p>
      <details className="solution">
        <summary>Show solution</summary>
        <CodeBlock code={code} />
        <p className="solution-complexity">
          Time <strong>{time}</strong> · Space <strong>{space}</strong>
        </p>
        {note && <p className="solution-note">{note}</p>}
      </details>
    </li>
  )
}

export default function Practice() {
  return (
    <section id="practice" className="section" aria-labelledby="practice-title">
      <SectionHead id="practice-title" num="05" eyebrow="Your turn" title="Practice problems" />
      <p className="lead">
        Grouped by pattern, easy to hard. Read the partner hint, try it yourself, then open the solution.
      </p>
      {PROBLEM_GROUPS.map((group) => (
        <div key={group.id} className="problem-group">
          <h3 id={group.id} className="sub-title">
            {group.title}
          </h3>
          <ol className="problem-list" aria-labelledby={group.id}>
            {group.problems.map((problem) => (
              <ProblemCard key={problem.num} problem={problem} />
            ))}
          </ol>
        </div>
      ))}
    </section>
  )
}
