import { Fragment, useRef, useState } from 'react'
import type { CheckResult } from '../lib/check'
import { checkWordBank, type WordBank } from '../lib/wordBank'

interface Props {
  bank: WordBank
  /** Called once after checking, with the result of every gap. */
  onChecked: (results: CheckResult[], inputs: string[]) => void
  onNext: () => void
  last: boolean
}

const SPECIAL = ['æ', 'ø', 'å']

/** A text with gaps and a box of words above it. Every gap is a small text field. */
export function WordBankExercise({ bank, onChecked, onNext, last }: Props) {
  const [inputs, setInputs] = useState<string[]>(() => bank.gaps.map(() => ''))
  const [results, setResults] = useState<CheckResult[] | null>(null)
  const [showEnglish, setShowEnglish] = useState(false)
  const refs = useRef<(HTMLInputElement | null)[]>([])
  const focused = useRef(0)

  const used = new Set(inputs.map((i) => i.trim().toLowerCase()).filter(Boolean))
  const filled = inputs.filter((i) => i.trim()).length

  const setInput = (i: number, value: string) => setInputs((all) => all.map((v, j) => (j === i ? value : v)))

  const check = () => {
    if (results || filled === 0) return
    const res = checkWordBank(bank, inputs)
    setResults(res)
    onChecked(res, inputs)
  }

  const insert = (letter: string) => {
    const i = focused.current
    const input = refs.current[i]
    if (!input || results) return
    const value = inputs[i]
    const start = input.selectionStart ?? value.length
    const end = input.selectionEnd ?? value.length
    setInput(i, value.slice(0, start) + letter + value.slice(end))
    requestAnimationFrame(() => {
      input.focus()
      input.setSelectionRange(start + 1, start + 1)
    })
  }

  const leftOver = bank.bank.length - bank.gaps.length
  const instruction =
    bank.level === 1
      ? 'Write each word from the box in the right gap'
      : `Write the words in the gaps and change their form so they fit${leftOver > 0 ? ` – ${leftOver === 1 ? 'one word is' : `${leftOver} words are`} left over` : ''}`

  return (
    <>
      <p className="instruction">
        {instruction} <span className="level-tag">{bank.level === 1 ? 'Level 1' : 'Level 2'}</span>
      </p>
      <h3 className="wb-title" lang="da">
        {bank.title}
      </h3>
      <div className="wb-box" lang="da" aria-label="Words to use">
        {bank.bank.map((w, i) => (
          <span key={i} className={bank.level === 1 && used.has(w.toLowerCase()) ? 'wb-word used' : 'wb-word'}>
            {w}
          </span>
        ))}
      </div>
      <p className="wb-text" lang="da">
        {bank.parts.map((p, k) => {
          if (typeof p === 'string') return <Fragment key={k}>{p}</Fragment>
          const r = results?.[p]
          const width = Math.max(4, ...bank.gaps[p].answers.map((a) => a.length)) + 1
          return (
            <span key={k} className="wb-gap">
              <sup>{p + 1}</sup>
              <input
                ref={(el) => {
                  refs.current[p] = el
                }}
                className={r ? `wb-input ${r.verdict}` : 'wb-input'}
                style={{ width: `${width}ch` }}
                value={inputs[p]}
                disabled={!!results}
                onFocus={() => (focused.current = p)}
                onChange={(e) => setInput(p, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key !== 'Enter') return
                  e.preventDefault()
                  const nextGap = refs.current[p + 1]
                  if (nextGap) nextGap.focus()
                  else check()
                }}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                aria-label={`Gap ${p + 1}`}
              />
              {r && r.verdict !== 'correct' && <span className="wb-fix">{r.expected}</span>}
            </span>
          )
        })}
      </p>
      {!results && (
        <div className="letters">
          {SPECIAL.map((l) => (
            <button key={l} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => insert(l)}>
              {l}
            </button>
          ))}
        </div>
      )}
      {results ? (
        <>
          <div className={`feedback ${results.every((r) => r.verdict !== 'wrong') ? 'correct' : 'wrong'}`} role="status">
            <strong>
              {results.filter((r) => r.verdict !== 'wrong').length} of {results.length} right
            </strong>
            {results.some((r) => r.verdict === 'almost') && <p>Small slips are marked in yellow: right word, check the spelling.</p>}
          </div>
          {showEnglish ? (
            <p className="sub" lang="en">
              {bank.en}
            </p>
          ) : (
            <button className="link-btn sub" onClick={() => setShowEnglish(true)}>
              Show in English
            </button>
          )}
          <button className="primary next" onClick={onNext} autoFocus>
            {last ? 'See results' : 'Next'}
          </button>
        </>
      ) : (
        <button className="primary next" onClick={check} disabled={filled === 0}>
          Check ({filled}/{bank.gaps.length})
        </button>
      )}
    </>
  )
}
