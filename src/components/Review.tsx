import { useMemo, useState } from 'react'
import type { CheckResult } from '../lib/check'
import { afterHint, letterHint } from '../lib/learn'
import { checkWord, expectedDanish, shuffle } from '../lib/exercises'
import { dueIds, dueLabel, gradeFor, review } from '../lib/srs'
import { recordAnswer } from '../lib/stats'
import { synonymHint } from '../lib/synonyms'
import { allWords, isMarkedKnown } from '../lib/words'
import { AnswerInput } from './AnswerInput'
import { Feedback } from './Feedback'

/** Every word that is due today, across all units: read the English, type the Danish. */
export function Review({ onExit }: { onExit: () => void }) {
  const queue = useMemo(() => {
    const all = allWords()
    const due = new Set(dueIds(all.map((w) => w.id)))
    // Words marked as well known are left out of the reviews.
    return shuffle(all.filter((w) => due.has(w.id) && !isMarkedKnown(w.word)))
  }, [])
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [result, setResult] = useState<CheckResult | null>(null)
  const [hinted, setHinted] = useState(false)
  const [synonym, setSynonym] = useState<string | undefined>()
  const [nextInfo, setNextInfo] = useState('')

  if (queue.length === 0) {
    return (
      <section className="card">
        <h2>Nothing to review 🎉</h2>
        <p>All your words are up to date. Practise a unit to add new words to your reviews.</p>
        <button className="primary" onClick={onExit}>
          Back
        </button>
      </section>
    )
  }

  if (index >= queue.length) {
    return (
      <section className="card">
        <h2>Review done! 💪</h2>
        <p>You went through {queue.length} words. See you tomorrow.</p>
        <button className="primary" onClick={onExit}>
          Back
        </button>
      </section>
    )
  }

  const { id, word } = queue[index]

  const submit = () => {
    if (result || !input.trim()) return
    // Another Danish word for the same English: no mistake, just another try.
    const hint = synonymHint(input, word)
    setSynonym(hint)
    if (hint) {
      setInput('')
      return
    }
    finish(afterHint(checkWord(input, word), hinted))
  }

  /** "I don't know": shows the answer and counts as a mistake. */
  const giveUp = () => {
    if (result) return
    setSynonym(undefined)
    setInput('')
    finish({ verdict: 'wrong', expected: expectedDanish(word) })
  }

  const finish = (res: CheckResult) => {
    setResult(res)
    recordAnswer(res.verdict === 'correct')
    const card = review(id, gradeFor(res.verdict))
    setNextInfo(`Comes back ${dueLabel(card)}.`)
  }

  const next = () => {
    setIndex((i) => i + 1)
    setInput('')
    setHinted(false)
    setResult(null)
  }

  return (
    <section className="card practice">
      <div className="row space">
        <h2>Review</h2>
        <span className="pill">
          {index + 1} / {queue.length}
        </span>
      </div>
      <p className="instruction">{word.gender ? 'Write in Danish, with en or et' : 'Write in Danish'}</p>
      <p className="prompt">{word.en}</p>
      {hinted && !result && (
        <p className="learn-word" lang="da" aria-label="Hint">{letterHint(word)}</p>
      )}

      {synonym && (
        <p className="feedback almost" role="status">
          {synonym}
        </p>
      )}

      <AnswerInput value={input} onChange={setInput} onSubmit={result ? next : submit} disabled={!!result} />

      {result ? (
        <>
          <Feedback result={result} given={input} extra={[word.note, nextInfo].filter(Boolean).join(' · ')} speakText={result.expected} />
          <button className="primary next" onClick={next} autoFocus>
            Next
          </button>
        </>
      ) : (
        <div className="row">
          <button className="primary next" onClick={submit} disabled={!input.trim()}>
            Check
          </button>
          {(
            <button className="next" onClick={() => setHinted(true)} disabled={hinted}>
              Hint
            </button>
          )}
          {(
            <button className="next" onClick={giveUp}>
              I don’t know
            </button>
          )}
        </div>
      )}

      <button className="link-btn back" onClick={onExit}>
        ← Back
      </button>
    </section>
  )
}
