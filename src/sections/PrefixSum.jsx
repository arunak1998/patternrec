import CodeBlock from '../components/CodeBlock.jsx'
import Complexity from '../components/Complexity.jsx'
import Cues from '../components/Cues.jsx'
import PrefixDemo from '../components/PrefixDemo.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { CODE } from '../data/snippets.js'

export default function PrefixSum() {
  return (
    <section id="prefix-sum" className="section" aria-labelledby="prefix-title">
      <SectionHead id="prefix-title" num="03" eyebrow="Pattern 2" title="Prefix Sum + HashMap" />
      <Cues items={['subarray', 'contiguous', 'count subarrays', 'sum equals k', 'divisible by k']} />

      <p className="lead">
        The brute force picks a start, then the second loop walks forward looking for an end that makes the sum equal k.
        The partner here is not a number in the array. It is an earlier <strong>running total</strong>.
      </p>

      <div className="insight">
        <p className="insight-label">Key insight</p>
        <p className="insight-eq">
          sum of a subarray = <span className="c-cyan">running total now</span> −{' '}
          <span className="c-yellow">running total before it</span>
        </p>
        <p>
          We want that difference to equal the target. Move the terms around and the partner falls out:
        </p>
        <p className="insight-eq">
          partner = <span className="c-cyan">running total</span> − <span className="c-yellow">target</span>
        </p>
      </div>

      <div className="callout callout-warn">
        <p className="callout-title">
          Seed the map with <code>{'{0: 1}'}</code>
        </p>
        <p>
          A subarray that starts at index 0 has “nothing before it”, which is a running total of 0. The seed says “a
          total of 0 has been seen once, before any number”. Without it, [2, 4, 5] below is never counted and the answer
          drops from 2 to 1.
        </p>
      </div>

      <h3 className="sub-title">Walk through it</h3>
      <p>
        Same array, <code>nums = [2, 4, 5, 6, 7]</code>, <code>target = 11</code>. Running totals: 2, 6, 11, 17, 24.
        The map counts how many times each running total has appeared.
      </p>
      <PrefixDemo />

      <h3 className="sub-title">Before and after</h3>
      <div className="code-compare">
        <CodeBlock code={CODE.subarraySumBrute} title="Brute force" badge="O(n²)" />
        <CodeBlock code={CODE.subarraySum} title="Prefix sum + HashMap" badge="O(n)" />
      </div>
      <Complexity before={{ time: 'O(n²)', space: 'O(1)' }} after={{ time: 'O(n)', space: 'O(n)' }} />

      <p className="takeaway-line">
        Same move as Pattern 1. The partner is just an <strong>earlier running total</strong> instead of an earlier number.
      </p>
    </section>
  )
}
