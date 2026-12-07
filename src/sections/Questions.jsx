import SectionHead from '../components/SectionHead.jsx'

const QUESTIONS = [
  {
    q: 'What is the brute force?',
    a: 'Write it first, even if it is slow. Two nested loops: O(n²).',
  },
  {
    q: 'What is the second loop searching for?',
    a: 'The inner loop is almost never "doing work". It is hunting for one specific value.',
  },
  {
    q: 'Who is the partner?',
    a: 'Name that value as a formula of what you already know. Then stop searching and look it up in a HashMap.',
  },
]

export default function Questions() {
  return (
    <section id="questions" className="section" aria-labelledby="questions-title">
      <SectionHead id="questions-title" num="01" eyebrow="Before you code" title="The 3 questions to ask" />
      <p className="lead">
        Both patterns on this sheet come from the same move. Ask these three questions, in order, every time you see a
        nested loop.
      </p>
      <ol className="questions-card">
        {QUESTIONS.map((item, i) => (
          <li key={item.q}>
            <span className="q-num" aria-hidden="true">
              Q{i + 1}
            </span>
            <div>
              <h3 className="q-title">{item.q}</h3>
              <p>{item.a}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="takeaway-line">
        A HashMap lookup is O(1). Replace the search with a lookup, and two loops become one: <strong>O(n²) → O(n)</strong>.
      </p>
    </section>
  )
}
