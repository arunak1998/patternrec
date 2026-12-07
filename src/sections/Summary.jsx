import SectionHead from '../components/SectionHead.jsx'

const ROWS = [
  ['Partner', 'target − num', 'running total − target'],
  ['Map stores', 'number → index', 'running total → count'],
  ['Seed', '{ } (empty)', '{0: 1}'],
  ['Complexity', 'O(n²) → O(n)', 'O(n²) → O(n)'],
]

export default function Summary() {
  return (
    <section id="summary" className="section" aria-labelledby="summary-title">
      <SectionHead id="summary-title" num="04" eyebrow="Cheat sheet" title="Side by side" />
      <div className="table-wrap">
        <table className="summary-table">
          <caption className="sr-only">Complement lookup compared with prefix sum + HashMap</caption>
          <thead>
            <tr>
              <td />
              <th scope="col">
                <span className="th-q">Q1</span> Complement lookup
              </th>
              <th scope="col">
                <span className="th-q">Q2</span> Prefix sum + HashMap
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([label, q1, q2]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>
                  <code>{q1}</code>
                </td>
                <td>
                  <code>{q2}</code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
