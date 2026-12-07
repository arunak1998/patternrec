// A tiny Python highlighter: enough for the snippets on this page.
// Splits one line into tokens of { type, text }.

const KEYWORDS = new Set([
  'def', 'return', 'for', 'in', 'if', 'elif', 'else', 'not', 'and', 'or',
  'is', 'while', 'from', 'import', 'class', 'lambda', 'pass', 'break',
  'continue', 'None', 'True', 'False',
])

const BUILTINS = new Set([
  'range', 'len', 'enumerate', 'max', 'min', 'sum', 'set', 'dict', 'list',
  'abs', 'sorted', 'Counter',
])

// comment | string | number | identifier | anything else
const TOKEN = /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+\b)|([A-Za-z_]\w*)|([^#"'\w]+)/g

function classifyWord(word, previousWord) {
  if (previousWord === 'def') return 'fn'
  if (KEYWORDS.has(word)) return 'kw'
  if (BUILTINS.has(word)) return 'builtin'
  return 'plain'
}

export function tokenizeLine(line) {
  const tokens = []
  let previousWord = null

  for (const match of line.matchAll(TOKEN)) {
    const [text, comment, string, number, word] = match
    let type = 'plain'
    if (comment) type = 'comment'
    else if (string) type = 'string'
    else if (number) type = 'number'
    else if (word) {
      type = classifyWord(word, previousWord)
      previousWord = word
    }
    tokens.push({ type, text })
  }
  return tokens
}
