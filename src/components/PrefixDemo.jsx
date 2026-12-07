import { useState } from 'react'
import { CODE } from '../data/snippets.js'
import { show, tracePrefixSum } from '../lib/traces.js'
import ArrayStrip from './ArrayStrip.jsx'
import CodeBlock from './CodeBlock.jsx'
import MapView from './MapView.jsx'
import Readout from './Readout.jsx'
import Stepper from './Stepper.jsx'

const NUMS = [2, 4, 5, 6, 7]
const TARGET = 11
const STEPS = tracePrefixSum(NUMS, TARGET)
const RUNNING = NUMS.map((_, i) => NUMS.slice(0, i + 1).reduce((a, b) => a + b, 0))

const inRange = (range, i) => i >= range[0] && i <= range[1]

function cellTone(step, i) {
  const highlighted = step.done ? step.matches : step.newMatches ?? []
  if (highlighted.some((range) => inRange(range, i))) return 'match'
  if (i === step.index) return 'current'
  if (step.done || i < step.index) return 'visited'
  return ''
}

function readoutFor(step) {
  if (step.seed) return [{ label: 'k', value: TARGET }, { label: 'count', value: 0 }]
  if (step.done) return [{ label: 'answer', value: step.count, tone: 'good' }]
  return [
    { label: 'running', value: step.running },
    { label: 'partner = running − 11', value: show(step.need), tone: 'partner' },
    { label: 'count', value: step.count, tone: step.found ? 'good' : '' },
  ]
}

const subarray = ([start, end]) => `[${NUMS.slice(start, end + 1).join(', ')}]`

export default function PrefixDemo() {
  const [index, setIndex] = useState(0)
  const step = STEPS[index]
  const reached = step.done ? NUMS.length - 1 : step.index
  const items = NUMS.map((value, i) => ({
    value,
    tone: cellTone(step, i),
    below: i <= reached ? String(RUNNING[i]) : '',
  }))

  return (
    <div className="demo">
      <Stepper label="Subarray sum walkthrough" steps={STEPS} index={index} onChange={setIndex} />
      <div className="demo-grid">
        <div className="demo-visual">
          <ArrayStrip items={items} belowLabel="running total" />
          <Readout items={readoutFor(step)} />
          <p className={`step-note${step.found || step.done ? ' good' : ''}`} aria-live="polite">
            {step.text}
          </p>
          <MapView
            title="seen: running total → count"
            entries={step.map}
            newKey={step.seed || step.done ? undefined : step.newKey}
            matchKey={step.matchKey}
            seedKey={0}
          />
          {step.matches.length > 0 && (
            <p className="found-list">
              Found:{' '}
              {step.matches.map((range) => (
                <span key={range.join('-')} className="found-chip">
                  {subarray(range)}
                </span>
              ))}
            </p>
          )}
        </div>
        <CodeBlock code={CODE.subarraySum} title="One pass" badge="O(n)" activeLine={step.line} />
      </div>
    </div>
  )
}
