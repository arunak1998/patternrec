import { useState } from 'react'
import { CODE } from '../data/snippets.js'
import { traceComplement } from '../lib/traces.js'
import ArrayStrip from './ArrayStrip.jsx'
import CodeBlock from './CodeBlock.jsx'
import MapView from './MapView.jsx'
import Readout from './Readout.jsx'
import Stepper from './Stepper.jsx'

const NUMS = [2, 4, 5, 6, 7]
const TARGET = 11
const STEPS = traceComplement(NUMS, TARGET)

function cellTone(step, i) {
  if (step.found && step.pair.includes(i)) return 'match'
  if (i === step.index) return 'current'
  if (i < step.index) return 'visited'
  return ''
}

function readoutFor(step) {
  if (step.index < 0) return [{ label: 'target', value: TARGET }]
  return [
    { label: 'num', value: step.num },
    { label: 'need = 11 − num', value: step.need, tone: 'partner' },
    { label: 'in map?', value: step.found ? 'yes ✓' : 'no', tone: step.found ? 'good' : '' },
  ]
}

export default function ComplementDemo() {
  const [index, setIndex] = useState(0)
  const step = STEPS[index]
  const items = NUMS.map((value, i) => ({ value, tone: cellTone(step, i) }))

  return (
    <div className="demo">
      <Stepper label="Two Sum walkthrough" steps={STEPS} index={index} onChange={setIndex} />
      <div className="demo-grid">
        <div className="demo-visual">
          <ArrayStrip items={items} />
          <Readout items={readoutFor(step)} />
          <p className={`step-note${step.found ? ' good' : ''}`} aria-live="polite">
            {step.text}
          </p>
          <MapView title="seen: number → index" entries={step.map} newKey={step.newKey} matchKey={step.matchKey} />
        </div>
        <CodeBlock code={CODE.twoSum} title="One pass" badge="O(n)" activeLine={step.line} />
      </div>
    </div>
  )
}
