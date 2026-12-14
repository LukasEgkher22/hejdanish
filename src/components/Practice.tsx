import { useMemo, useState } from 'react'
import type { Unit } from '../data/types'
import { checkAnswer, type CheckResult } from '../lib/check'
import { buildSession, checkWord, expectedDanish, type Exercise } from '../lib/exercises'
import { numberInstruction } from '../lib/numberExercises'
import { gradeFor, review } from '../lib/srs'
import { recordAnswer } from '../lib/stats'
import { AnswerInput } from './AnswerInput'
import { Feedback } from './Feedback'
import { ReadFirst } from './UnitReference'

interface Props {
  unit: Unit
  onExit: () => void
}

interface Mistake {
  prompt: string
  expected: string
}

function instructionOf(ex: Exercise): string {
  switch (ex.kind) {
    case 'toDanish':
      return ex.word.gender ? 'Write in Danish, with en or et' : 'Write in Danish'
    case 'cloze':
      return 'Fill in the gap'
    case 'question':
      return ex.story ? 'Read the text and answer in Danish' : 'Answer in Danish'
    case 'number':
      return numberInstruction(ex.item)
  }
}

function promptOf(ex: Exercise): string {
  switch (ex.kind) {
    case 'toDanish':
      return ex.word.en
    case 'cloze':
      return ex.text
    case 'question':
      return ex.q
    case 'number':
      return ex.item.display
  }
}

function expectedOf(ex: Exercise): string {
  return ex.kind === 'toDanish' ? expectedDanish(ex.word) : ex.answers[0]
}

function check(ex: Exercise, input: string): CheckResult {
  if (ex.kind === 'toDanish') return checkWord(input, ex.word)
  const result = checkAnswer(input, ex.answers)
  const almost = ex.kind === 'question' ? ex.almost : ex.kind === 'number' ? ex.item.almost : undefined
  if (result.verdict === 'wrong' && almost && checkAnswer(input, almost.answers).verdict === 'correct') {
    return { verdict: 'almost', expected: result.expected, hint: almost.hint }
  }
  return result
}

/** The story text; with "Show in English" each sentence gets its translation after it. */
function Story({ story, showEnglish }: { story: { da: string[]; en: string[] }; showEnglish: boolean }) {
  return (
    <div className="story" lang="da">
      {story.da.map((line, i) => (
        <span key={i}>
          {line}{' '}
          {showEnglish && (
            <span className="story-en" lang="en">
              ({story.en[i]}){' '}
            </span>
          )}
        </span>
      ))}
    </div>
  )
}

export function Practice({ unit, onExit }: Props) {
  const [round, setRound] = useState(0)
  // `round` is a dependency on purpose: "Practise again" builds a fresh session.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const session = useMemo(() => buildSession(unit), [unit, round])
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [result, setResult] = useState<CheckResult | null>(null)
  const [showEnglish, setShowEnglish] = useState(false)
  const [mistakes, setMistakes] = useState<Mistake[]>([])
  const [correctCount, setCorrectCount] = useState(0)

  const exercise = session[index]
  const done = index >= session.length

  const submit = () => {
    if (result || !input.trim()) return
    const res = check(exercise, input)
    setResult(res)
    const ok = res.verdict === 'correct'
    recordAnswer(ok)
    if (ok) setCorrectCount((c) => c + 1)
    else setMistakes((m) => [...m, { prompt: promptOf(exercise), expected: expectedOf(exercise) }])
    if (exercise.kind === 'toDanish') review(exercise.wordId, gradeFor(res.verdict))
  }

  const next = () => {
    setIndex((i) => i + 1)
    setInput('')
    setResult(null)
    setShowEnglish(false)
  }

  const restart = () => {
    setRound((r) => r + 1)
    setIndex(0)
    setInput('')
    setResult(null)
    setShowEnglish(false)
    setMistakes([])
    setCorrectCount(0)
  }

  if (done) {
    return (
      <section className="card">
        <h2>Godt arbejde! 🎉</h2>
        <p className="big-score">
          {correctCount} / {session.length}
        </p>
        {mistakes.length > 0 ? (
          <>
            <h3>Worth another look</h3>
            <ul className="mistakes">
              {mistakes.map((m, i) => (
                <li key={i}>
                  <span className="muted">{m.prompt}</span> → <b lang="da">{m.expected}</b>
                </li>
              ))}
            </ul>
            <p className="muted">Words you got wrong will come back sooner in your reviews.</p>
          </>
        ) : (
          <p>No mistakes. Perfekt!</p>
        )}
        <div className="row">
          <button className="primary" onClick={restart}>
            Practise again
          </button>
          <button onClick={onExit}>Back to unit</button>
        </div>
      </section>
    )
  }

  return (
    <section className="card practice">
      <div className="progress" aria-label={`Question ${index + 1} of ${session.length}`}>
        <div className="progress-bar" style={{ width: `${(index / session.length) * 100}%` }} />
      </div>
      <p className="instruction">{instructionOf(exercise)}</p>

      {exercise.kind === 'toDanish' && <p className="prompt">{exercise.word.en}</p>}

      {exercise.kind === 'cloze' && (
        <p className="prompt cloze" lang="da">
          {exercise.text} {exercise.hint && <span className="hint">{exercise.hint}</span>}
          <span className="sub">{exercise.en}</span>
        </p>
      )}

      {exercise.kind === 'question' && exercise.story && <Story story={exercise.story} showEnglish={showEnglish} />}

      {exercise.kind === 'question' && (
        <p className="prompt cloze" lang="da">
          {exercise.q}
          {showEnglish || result ? (
            <span className="sub">{exercise.en}</span>
          ) : (
            <button className="link-btn sub" onClick={() => setShowEnglish(true)}>
              Show in English
            </button>
          )}
        </p>
      )}

      {exercise.kind === 'number' && (
        <p className="prompt number">
          {exercise.item.display}
          {exercise.item.label && <span className="sub">{exercise.item.label}</span>}
        </p>
      )}

      <AnswerInput value={input} onChange={setInput} onSubmit={result ? next : submit} disabled={!!result} />

      {result ? (
        <>
          <Feedback
            result={result}
            given={input}
            extra={exercise.kind === 'toDanish' ? exercise.word.note : undefined}
            speakText={expectedOf(exercise)}
          />
          <button className="primary next" onClick={next} autoFocus>
            {index + 1 === session.length ? 'See results' : 'Next'}
          </button>
        </>
      ) : (
        <button className="primary next" onClick={submit} disabled={!input.trim()}>
          Check
        </button>
      )}

      <ReadFirst unit={unit} />
    </section>
  )
}
