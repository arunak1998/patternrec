// Run each pattern on an array and record one step per iteration.
// The steppers draw these steps, so the animation can never disagree with the code.

// Show negative numbers with a real minus sign: -9 -> −9
export const show = (n) => (n < 0 ? `−${-n}` : String(n))

export function traceComplement(nums, target) {
  const seen = new Map() // number -> index
  const steps = [
    {
      label: 'Start',
      index: -1,
      map: [],
      line: 'seen = {}',
      text: `Start with an empty map. We walk the array once, looking for two numbers that add up to ${target}.`,
    },
  ]

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i]
    const need = target - num
    const found = seen.has(need)

    if (found) {
      steps.push({
        label: String(num),
        index: i,
        num,
        need,
        found: true,
        pair: [seen.get(need), i],
        map: [...seen],
        matchKey: need,
        line: 'return [seen[need], i]',
        text: `${num} needs ${target} − ${num} = ${need}. ${need} is in the map at index ${seen.get(need)}. Pair found: (${need}, ${num}), indices (${seen.get(need)}, ${i}).`,
      })
      break
    }

    seen.set(num, i)
    steps.push({
      label: String(num),
      index: i,
      num,
      need,
      found: false,
      map: [...seen],
      newKey: num,
      line: 'seen[num] = i',
      text: `${num} needs ${target} − ${num} = ${need}. ${need} is not in the map yet, so store ${num} → ${i} and move on.`,
    })
  }
  return steps
}

export function tracePrefixSum(nums, k) {
  const seen = new Map([[0, 1]]) // running total -> count
  const totalsBefore = [0] // running total before each index, plus the seed
  let running = 0
  let count = 0
  const matches = [] // [start, end] of every subarray found so far

  const steps = [
    {
      label: 'Seed',
      index: -1,
      running: 0,
      count: 0,
      map: [...seen],
      seed: true,
      matches: [],
      line: 'seen = {0: 1}',
      text: 'Seed the map with {0: 1}: "a running total of 0 has been seen once", before any number. This is what lets a subarray start at index 0.',
    },
  ]

  for (let i = 0; i < nums.length; i++) {
    running += nums[i]
    const need = running - k
    const hits = seen.get(need) ?? 0
    count += hits

    // Every earlier position whose running total equals `need` starts a match.
    const newMatches = []
    totalsBefore.forEach((total, start) => {
      if (total === need) newMatches.push([start, i])
    })
    matches.push(...newMatches)

    seen.set(running, (seen.get(running) ?? 0) + 1)
    totalsBefore.push(running)

    const found = hits > 0
    const sub = (m) => `[${nums.slice(m[0], m[1] + 1).join(', ')}]`
    steps.push({
      label: String(running),
      index: i,
      num: nums[i],
      running,
      need,
      found,
      count,
      map: [...seen],
      newKey: running,
      matchKey: found ? need : undefined,
      newMatches,
      matches: [...matches],
      line: found ? 'count += seen.get(need, 0)' : 'seen[running] = seen.get(running, 0) + 1',
      text: found
        ? `Running total ${running}. Partner = ${running} − ${k} = ${show(need)}, and ${show(need)} is in the map. Count → ${count}. Subarray ${newMatches.map(sub).join(', ')} sums to ${k}.`
        : `Running total ${running}. Partner = ${running} − ${k} = ${show(need)}, not in the map. Store ${running} and keep going.`,
    })
  }

  steps.push({
    label: 'Answer',
    index: -1,
    running,
    count,
    map: [...seen],
    matches: [...matches],
    done: true,
    line: 'return count',
    text: `Done in one pass. ${count} subarrays sum to ${k}: ${matches.map((m) => `[${nums.slice(m[0], m[1] + 1).join(', ')}]`).join(' and ')}.`,
  })
  return steps
}
