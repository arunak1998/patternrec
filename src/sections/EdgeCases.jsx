import SectionHead from '../components/SectionHead.jsx'

const CASES = [
  {
    title: 'Negative numbers',
    body: (
      <>
        <p>
          Sliding window only works when growing the window always increases the sum. With negatives, adding a number can
          shrink it, so you can never safely decide when to move the left edge.
        </p>
        <p>
          Prefix sum + HashMap does not care about sign or order. <code>[1, −1, 1]</code> with <code>k = 1</code> has 3
          answers, and the map finds all of them.
        </p>
      </>
    ),
  },
  {
    title: 'Duplicates',
    body: (
      <>
        <p>
          <strong>Check, then store.</strong> Looking up the partner before you add the current number stops a number from
          pairing with itself: <code>[3]</code>, target 6 has no answer, but <code>[3, 3]</code> does.
        </p>
        <p>When counting, store how many times you have seen a key, not just that you saw it.</p>
      </>
    ),
  },
  {
    title: 'Seeding {0: 1}',
    body: (
      <p>
        The seed is the running total “before index 0”. Forget it and every subarray that starts at the beginning is
        missed. In the reel example, [2, 4, 5] disappears and the answer becomes 1 instead of 2. For “longest subarray”
        problems, seed <code>{'{0: -1}'}</code> instead: you store the first index, not a count.
      </p>
    ),
  },
  {
    title: 'Returning indices vs values',
    body: (
      <p>
        Need indices? Map <code>number → index</code>. Only need the values? A set is enough. Sorting plus two pointers
        also works for values, but sorting throws away the original indices, which is why Two Sum uses the map.
      </p>
    ),
  },
  {
    title: 'Counting vs existence',
    body: (
      <p>
        “Does one exist?” → return as soon as the partner is found. “How many?” → keep going and add{' '}
        <code>seen[partner]</code>, not 1. <code>[0, 0, 0]</code> with <code>k = 0</code> has 6 subarrays, because each
        earlier total of 0 is its own partner.
      </p>
    ),
  },
]

export default function EdgeCases() {
  return (
    <section id="edge-cases" className="section" aria-labelledby="edge-title">
      <SectionHead id="edge-title" num="06" eyebrow="Follow-up questions" title="Edge cases interviewers ask" />
      <ul className="edge-grid">
        {CASES.map((item) => (
          <li key={item.title} className="card">
            <h3 className="card-title">{item.title}</h3>
            {item.body}
          </li>
        ))}
      </ul>
    </section>
  )
}
