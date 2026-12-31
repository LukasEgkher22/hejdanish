import { useState } from 'react'
import type { Unit } from '../data/types'
import type { CheckResult } from '../lib/check'
import { checkWord, expectedDanish } from '../lib/exercises'
import { afterAnswer, afterHint, letterHint, learnCounts, maskedWord, memoryHint, ROUND_SIZE, roundProgress, startRound, type LearnItem, type Stage } from '../lib/learn'
import { dueLabel, Rating, review } from '../lib/srs'
import { recordAnswer } from '../lib/stats'
import { synonymHint } from '../lib/synonyms'
import { AnswerInput } from './AnswerInput'
import { Feedback } from './Feedback'
import { SpeakButton } from './Speak'

const INSTRUCTIONS: Record<Stage, string> = {
  copy: 'New word: read it and type it',
  gaps: 'Type the whole word',
  firstLetters: 'Type the whole word, fewer letters now',
  memory: 'Now from memory',
}

interface Props {
  unit: Unit
  onPractice: () => void
  onExit: () => void
}

/** Learn new words of a unit, five at a time (see lib/learn.ts for how a round works). */
export function Learn(props: Props) {
  const [round, setRound] = useState(0)
  return <Round key={round} {...props} onAgain={() => setRound((r) => r + 1)} />
}

function Round({ unit, onPractice, onExit, onAgain }: Props & { onAgain: () => void }) {
  const [words] = useState(() => startRound(unit))
  const [queue, setQueue] = useState<LearnItem[]>(words)
  const [input, setInput] = useState('')
  // Only set after a mistake; a right answer goes straight on to the next word.
  const [result, setResult] = useState<CheckResult | null>(null)
  const [hinted, setHinted] = useState(false)
  const [synonym, setSynonym] = useState<string | undefined>()
  const [praise, setPraise] = useState<{ text: string; da: string } | null>(null)

  if (words.length === 0) {
    return (
      <section className="card">
        <h2>Nothing left to learn here 🎉</h2>
        <p>You have learned every word of this unit, and there is none you get wrong more than half of the time.</p>
        <button className="primary" onClick={onExit}>
          Back to the unit
        </button>
      </section>
    )
  }

  if (queue.length === 0) {
    const { fresh, tricky } = learnCounts(unit)
    const more = Math.min(ROUND_SIZE, fresh || tricky)
    return (
      <section className="card">
        <h2>Flot! You wrote {words.length === 1 ? 'it' : `all ${words.length}`} from memory 💪</h2>
        <ul className="learned-words">
          {words.map(({ id, word }) => (
            <li key={id}>
              <SpeakButton text={expectedDanish(word)} />
              <b lang="da">{expectedDanish(word)}</b>
              <span className="muted">{word.en}</span>
            </li>
          ))}
        </ul>
        <p className="muted">They come back in Review soon, so they stick.</p>
        <div className="row">
          {more > 0 && (
            <button className="primary" onClick={onAgain} autoFocus>
              {fresh > 0 ? `Learn ${more} more` : `Repeat ${more} tricky word${more === 1 ? '' : 's'}`}
            </button>
          )}
          <button onClick={onPractice}>Practice the unit</button>
          <button className="link-btn" onClick={onExit}>
            Back to the unit
          </button>
        </div>
      </section>
    )
  }

  const item = queue[0]
  const { word, stage } = item
  const shown = maskedWord(word, stage)
  const hint = stage === 'memory' ? memoryHint(unit, word) : undefined

  const submit = () => {
    if (result || !input.trim()) return
    // Another Danish word for the same English: no mistake, just another try.
    const other = stage === 'memory' ? synonymHint(input, word) : undefined
    setSynonym(other)
    if (other) {
      setPraise(null)
      setInput('')
      return
    }
    const res = afterHint(checkWord(input, word), hinted)
    // Copying isn't knowing: only answers from memory count in the statistics.
    if (stage === 'memory') recordAnswer(res.verdict === 'correct')
    if (res.verdict !== 'correct') {
      setPraise(null)
      setResult(res)
      return
    }
    const da = expectedDanish(word)
    if (stage === 'memory') {
      const card = review(item.id, item.slips === 0 ? Rating.Good : Rating.Hard, new Date(), [
        ...Array<boolean>(item.misses).fill(false),
        true,
      ])
      setPraise({ da, text: `${word.en} · done, comes back ${dueLabel(card)}` })
    } else {
      setPraise({ da, text: word.en })
    }
    setQueue(afterAnswer(queue, 'correct'))
    setInput('')
  }

  /** "I don't know" (only from memory): shows the word, which comes back later in the round. */
  const giveUp = () => {
    if (result) return
    recordAnswer(false)
    setSynonym(undefined)
    setPraise(null)
    setInput('')
    setResult({ verdict: 'wrong', expected: expectedDanish(word) })
  }

  const next = () => {
    if (!result) return
    setQueue(afterAnswer(queue, result.verdict))
    setHinted(false)
    setResult(null)
    setInput('')
  }

  return (
    <section className="card practice">
      <div className="row space">
        <h2>Learn</h2>
        <span className="pill">
          {words.length - queue.length} / {words.length} words
        </span>
      </div>
      <div className="race-progress" aria-hidden>
        <span style={{ width: `${roundProgress(queue, words.length) * 100}%` }} />
      </div>

      <p className="learn-praise" role="status">
        {praise && (
          <>
            ✓ <b lang="da">{praise.da}</b> – {praise.text}
          </>
        )}
      </p>

      <p className="instruction">{INSTRUCTIONS[stage]}</p>
      <p className="prompt">
        {word.en}
        {hint && <span className="sub">{hint}</span>}
      </p>
      {shown && (
        <p className={`learn-word ${stage}`} lang="da">
          {shown}
          {stage === 'copy' && <SpeakButton text={shown} />}
        </p>
      )}
      {stage === 'copy' && word.note && <p className="muted">{word.note}</p>}
      {hinted && !result && (
        <p className="learn-word" lang="da" aria-label="Hint">{letterHint(word)}</p>
      )}

      {synonym && (
        <p className="feedback almost" role="status">
          {synonym}
        </p>
      )}

      <AnswerInput value={input} onChange={setInput} onSubmit={result ? next : submit} disabled={!!result} placeholder="Type the Danish word" />

      {result ? (
        <>
          <Feedback result={result} given={input} speakText={expectedDanish(word)} />
          <button className="primary next" onClick={next} autoFocus>
            Next
          </button>
        </>
      ) : (
        <div className="row">
          <button className="primary next" onClick={submit} disabled={!input.trim()}>
            Check
          </button>
          {stage === 'memory' && (
            <button className="next" onClick={() => setHinted(true)} disabled={hinted}>
              Hint
            </button>
          )}
          {stage === 'memory' && (
            <button className="next" onClick={giveUp}>
              I don’t know
            </button>
          )}
        </div>
      )}

      <button className="link-btn back" onClick={onExit}>
        ← Back to the unit
      </button>
    </section>
  )
}
