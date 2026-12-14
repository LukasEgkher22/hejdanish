import { useState } from 'react'
import { checkAnswer, type CheckResult } from '../lib/check'
import { numberInstruction } from '../lib/numberExercises'
import { numberDrawer, RANGES } from '../lib/numberRanges'
import { numberToDanish, ordinalToDanish } from '../lib/numbers'
import { recordAnswer } from '../lib/stats'
import { AnswerInput } from './AnswerInput'
import { Feedback } from './Feedback'
import { NumbersDuel } from './NumbersDuel'
import { NumbersRace } from './NumbersRace'

const MIX_INDEX = RANGES.length

/** joinCode: opened through a 1v1 invite link, so start in 1v1 with that game's code. */
export function NumbersTrainer({ onExit, joinCode }: { onExit: () => void; joinCode?: string }) {
  const [mode, setMode] = useState<'practice' | 'race' | 'duel'>(joinCode ? 'duel' : 'practice')
  return (
    <section className="card practice">
      <div className="segmented" role="group" aria-label="Mode">
        <button className={mode === 'practice' ? 'on' : ''} onClick={() => setMode('practice')}>
          Practice
        </button>
        <button className={mode === 'race' ? 'on' : ''} onClick={() => setMode('race')}>
          🏁 Race
        </button>
        <button className={mode === 'duel' ? 'on' : ''} onClick={() => setMode('duel')}>
          ⚔️ 1v1
        </button>
      </div>
      {mode === 'practice' && <Practice />}
      {mode === 'race' && <NumbersRace />}
      {mode === 'duel' && <NumbersDuel joinCode={joinCode} />}
      <button className="link-btn back" onClick={onExit}>
        ← Back
      </button>
    </section>
  )
}

function Practice() {
  const [rangeIndex, setRangeIndex] = useState(1)
  const isMix = rangeIndex === MIX_INDEX
  // A new drawer for every range, so its memory of recent numbers starts fresh.
  const [draw, setDraw] = useState(() => numberDrawer(RANGES[1]))
  const [item, setItem] = useState(() => draw())
  const [input, setInput] = useState('')
  const [result, setResult] = useState<CheckResult | null>(null)
  const [score, setScore] = useState({ right: 0, total: 0 })

  const newNumber = (from = draw) => {
    setItem(from())
    setInput('')
    setResult(null)
  }

  const chooseRange = (index: number) => {
    const next = numberDrawer(index === MIX_INDEX ? undefined : RANGES[index])
    setRangeIndex(index)
    setDraw(() => next)
    newNumber(next)
  }

  const check = () => {
    if (result || !input.trim()) return
    let res = checkAnswer(input, item.answers)
    if (res.verdict === 'wrong' && item.almost && checkAnswer(input, item.almost.answers).verdict === 'correct') {
      res = { verdict: 'almost', expected: res.expected, hint: item.almost.hint }
    }
    setResult(res)
    recordAnswer(res.verdict === 'correct')
    setScore((s) => ({ right: s.right + (res.verdict === 'correct' ? 1 : 0), total: s.total + 1 }))
  }

  return (
    <>
      <div className="row space">
        <h2>Numbers trainer</h2>
        <span className="pill">
          {score.right} / {score.total}
        </span>
      </div>

      <div className="segmented small" role="group" aria-label="Number range">
        {RANGES.map((r, i) => (
          <button key={r.label} className={i === rangeIndex ? 'on' : ''} onClick={() => chooseRange(i)}>
            {r.label}
          </button>
        ))}
        <button className={isMix ? 'on' : ''} onClick={() => chooseRange(MIX_INDEX)}>
          Mix
        </button>
      </div>

      <p className="instruction">{numberInstruction(item)}</p>
      <p className="prompt number">
        {item.display}
        {item.label && <span className="sub">{item.label}</span>}
      </p>

      <AnswerInput
        value={input}
        onChange={setInput}
        onSubmit={result ? () => newNumber() : check}
        disabled={!!result}
        placeholder={item.kind === 'ordinal' ? 'e.g. femte' : 'e.g. syvogfyrre'}
      />

      {result ? (
        <>
          <Feedback result={result} given={input} speakText={item.say} />
          <button className="primary next" onClick={() => newNumber()} autoFocus>
            Next number
          </button>
        </>
      ) : (
        <button className="primary next" onClick={check} disabled={!input.trim()}>
          Check
        </button>
      )}

      <details className="tip">
        <summary>How do Danish numbers work?</summary>
        <p>
          From 21 to 99 the ones come first: 47 = <i>syv-og-fyrre</i> (seven-and-forty). From 50 the tens count in
          twenties: <i>halvtreds</i> (50), <i>tres</i> (60), <i>halvfjerds</i> (70), <i>firs</i> (80),{' '}
          <i>halvfems</i> (90).
        </p>
        <p>
          Ordinals are written with a dot: <i>5.</i> = <i>femte</i> (5th). The first ones are irregular:{' '}
          <i>første, anden, tredje, fjerde</i>. From 20 they end in <i>-ende</i>: <i>tyvende</i> (20th),{' '}
          <i>enogtyvende</i> (21st), but 30th is <i>tredivte</i>. Dates use them: <i>den 24. december</i> ={' '}
          <i>den fireogtyvende december</i>.
        </p>
      </details>

      <NumberWordList />
    </>
  )
}

const BASICS = Array.from({ length: 21 }, (_, n) => n)
const TENS = [30, 40, 50, 60, 70, 80, 90]
const BIG = [100, 200, 1000, 2000]
const ORDINALS = Array.from({ length: 31 }, (_, i) => i + 1)

/** Every number word you need to build the rest, plus all ordinals up to 31st. */
function NumberWordList() {
  return (
    <details className="tip">
      <summary>Show all number words</summary>
      <h4>0–20</h4>
      <WordGrid items={BASICS.map((n) => [String(n), numberToDanish(n)])} />
      <h4>Tens</h4>
      <WordGrid items={TENS.map((n) => [String(n), numberToDanish(n)])} />
      <p>
        In between, the ones come first: 21 = <i>{numberToDanish(21)}</i>, 58 = <i>{numberToDanish(58)}</i>, 99 ={' '}
        <i>{numberToDanish(99)}</i>.
      </p>
      <h4>Hundreds and thousands</h4>
      <WordGrid items={BIG.map((n) => [String(n), numberToDanish(n)])} />
      <p>
        Years before 2000 are said in hundreds: 1984 = <i>nitten hundrede og fireogfirs</i>.
      </p>
      <h4>Ordinals 1st–31st</h4>
      <WordGrid items={ORDINALS.map((n) => [`${n}.`, ordinalToDanish(n)])} />
    </details>
  )
}

function WordGrid({ items }: { items: string[][] }) {
  return (
    <ul className="word-grid">
      {items.map(([n, word]) => (
        <li key={n}>
          <span className="n">{n}</span> <span lang="da">{word}</span>
        </li>
      ))}
    </ul>
  )
}
