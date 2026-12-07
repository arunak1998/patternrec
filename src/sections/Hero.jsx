import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/sections.js'

const MOVES = [
  'Write the brute force',
  'Ask what the second loop is doing',
  'Name the partner',
  'Look it up in a HashMap',
]

export default function Hero() {
  return (
    <section id="start" className="hero" aria-labelledby="hero-title">
      <p className="eyebrow">✦ Pattern Recognition Sheet</p>
      <h1 id="hero-title" className="chalk-title">
        Pattern Recognition: <span className="hl">HashMap Partner Lookup</span>
      </h1>
      <p className="hero-sub">Spot the second loop, find the partner, turn O(n²) into O(n).</p>
      <p className="hero-handle">
        by{' '}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          {INSTAGRAM_HANDLE}
        </a>
      </p>

      <figure className="board" aria-label="The whole idea: replace the inner search loop with a lookup">
        <p className="board-line">
          <span className="tok-kw">for</span> i <span className="tok-kw">in</span> range(n):
        </p>
        <p className="board-line indent">
          <span className="struck">
            <span className="tok-kw">for</span> j <span className="tok-kw">in</span> range(n):
          </span>
          <span className="board-note red">← searching for a partner</span>
        </p>
        <p className="board-line indent">
          <span className="fixed">
            <span className="tok-kw">if</span> partner <span className="tok-kw">in</span> seen:
          </span>
          <span className="board-note green">← O(1) lookup</span>
        </p>
        <p className="board-total">
          <span className="red">O(n²)</span> → <span className="green">O(n)</span>
        </p>
      </figure>

      <ol className="moves">
        {MOVES.map((move, i) => (
          <li key={move}>
            <span className="move-n">{i + 1}</span>
            {move}
          </li>
        ))}
      </ol>

      <div className="hero-cta">
        <a className="btn big" href="#questions">
          Start with the 3 questions →
        </a>
        <a className="btn big ghost" href="#practice">
          Jump to practice
        </a>
      </div>
    </section>
  )
}
