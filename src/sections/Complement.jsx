import CodeBlock from '../components/CodeBlock.jsx'
import ComplementDemo from '../components/ComplementDemo.jsx'
import Complexity from '../components/Complexity.jsx'
import Cues from '../components/Cues.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { CODE } from '../data/snippets.js'

export default function Complement() {
  return (
    <section id="complement" className="section" aria-labelledby="complement-title">
      <SectionHead id="complement-title" num="02" eyebrow="Pattern 1" title="Complement Lookup" />
      <Cues items={['pair', 'two elements', 'sum / difference = k', 'count pairs']} />

      <p className="lead">
        The brute force fixes one number, then the second loop scans the rest of the array for a number that completes the
        pair. But you already know exactly which number completes it.
      </p>

      <div className="formula" role="note" aria-label="Partner formula">
        <span className="formula-label">Partner</span>
        <span className="formula-body">
          partner = <span className="c-yellow">target</span> − <span className="c-cyan">current number</span>
        </span>
      </div>

      <h3 className="sub-title">Walk through it</h3>
      <p>
        <code>nums = [2, 4, 5, 6, 7]</code>, <code>target = 11</code>. For each number, ask the map: “have I already seen
        my partner?” If not, store the number and move on.
      </p>
      <ComplementDemo />

      <div className="callout callout-note">
        <p className="callout-title">Why (5, 6) and not (4, 7)?</p>
        <p>
          Both pairs add to 11. The brute force fixes the left number first, so it meets (4, 7) first. The one-pass map
          stops at the first number whose partner it has already seen, which is 6. LeetCode’s Two Sum promises exactly one
          answer, so in the real problem this never matters.
        </p>
      </div>

      <h3 className="sub-title">Before and after</h3>
      <div className="code-compare">
        <CodeBlock code={CODE.twoSumBrute} title="Brute force" badge="O(n²)" />
        <CodeBlock code={CODE.twoSum} title="HashMap partner lookup" badge="O(n)" />
      </div>
      <Complexity before={{ time: 'O(n²)', space: 'O(1)' }} after={{ time: 'O(n)', space: 'O(n)' }} />

      <p className="takeaway-line">
        Don’t search for the partner. Remember what you have seen, then <strong>look the partner up</strong>.
      </p>
    </section>
  )
}
