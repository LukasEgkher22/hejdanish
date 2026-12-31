import { Fragment, useMemo, useState } from 'react'
import type { Unit } from '../data/types'
import { answerInSentence, checkAnswer, checkSentence, type CheckResult } from '../lib/check'
import { answerCard } from '../lib/deck'
import { splitSpeaker, splitTurns } from '../lib/dialog'
import { afterHint, letterHint } from '../lib/learn'
import { buildSession, checkWord, expectedDanish, type Exercise } from '../lib/exercises'
import { numberInstruction } from '../lib/numberExercises'
import { gradeFor, review } from '../lib/srs'
import { recordAnswer } from '../lib/stats'
import { synonymHint } from '../lib/synonyms'
import { AnswerInput } from './AnswerInput'
import { Feedback } from './Feedback'
import { ReadFirst } from './UnitReference'
import { WordBankExercise } from './WordBankExercise'
import type { CheckResult as GapResult } from '../lib/check'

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
      if (ex.full) return 'Read the text and answer in a full sentence'
      return ex.story ? 'Read the text and answer in Danish' : 'Answer in Danish'
    case 'number':
      return numberInstruction(ex.item)
    case 'wordBank':
      return 'Fill in the text'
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
    case 'wordBank':
      return ex.bank.title
  }
}

function expectedOf(ex: Exercise): string {
  if (ex.kind === 'question' && ex.full) return ex.full[0]
  if (ex.kind === 'wordBank') return ''
  return ex.kind === 'toDanish' ? expectedDanish(ex.word) : ex.answers[0]
}

function check(ex: Exercise, input: string): CheckResult {
  if (ex.kind === 'toDanish') return checkWord(input, ex.word)
  if (ex.kind === 'wordBank') return { verdict: 'wrong', expected: '' }
  if (ex.kind === 'question' && ex.full) return checkSentence(input, { ...ex, full: ex.full })
  const result = checkAnswer(input, ex.answers)
  const almost = ex.kind === 'question' ? ex.almost : ex.kind === 'number' ? ex.item.almost : undefined
  if (result.verdict === 'wrong' && almost && checkAnswer(input, almost.answers).verdict === 'correct') {
    return { verdict: 'almost', expected: result.expected, hint: almost.hint }
  }
  // A short answer in a sentence ("Lars er dansker") is fine for questions without full sentences.
  const inSentence = result.verdict === 'wrong' && ex.kind === 'question' ? answerInSentence(input, ex.q) : null
  if (inSentence) {
    const framed = checkAnswer(inSentence, ex.answers)
    if (framed.verdict !== 'wrong') return framed
  }
  return result
}

/**
 * The story text. Narration runs on as a paragraph; in a dialogue every speaker gets a new row,
 * with the name in bold. The text is never translated, only the question under it.
 */
function Story({ lines }: { lines: string[] }) {
  return (
    <div className="story" lang="da">
      {lines.map((line, i) => {
        const spoken = splitSpeaker(line)
        return (
          <span key={i} className={spoken ? 'story-line' : undefined}>
            {spoken ? (
              <>
                <b>{spoken.speaker}:</b> {spoken.text}
              </>
            ) : (
              line
            )}{' '}
          </span>
        )
      })}
    </div>
  )
}

/** A short text; if two people speak, each starts on a new row with a dash. */
function Turns({ text }: { text: string }) {
  const turns = splitTurns(text)
  if (turns.length === 1) return text
  return turns.map((turn, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}– {turn}
    </Fragment>
  ))
}

/** The translation of a question or gap sentence: hidden until asked for or answered. */
function English({ text, open, onOpen }: { text: string; open: boolean; onOpen: () => void }) {
  if (!open) {
    return (
      <button className="link-btn sub" onClick={onOpen}>
        Show in English
      </button>
    )
  }
  return (
    <span className="sub" lang="en">
      <Turns text={text} />
    </span>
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
  const [hinted, setHinted] = useState(false)
  const [synonym, setSynonym] = useState<string | undefined>()
  // A right short answer to a full-sentence question gets a second try: write it as a sentence.
  const [retrying, setRetrying] = useState<string | undefined>()
  const [showEnglish, setShowEnglish] = useState(false)
  const [mistakes, setMistakes] = useState<Mistake[]>([])
  const [correctCount, setCorrectCount] = useState(0)

  const exercise = session[index]
  const done = index >= session.length

  const submit = () => {
    if (result || !input.trim()) return
    // Another Danish word for the same English: no mistake, just another try.
    const hint = exercise.kind === 'toDanish' ? synonymHint(input, exercise.word) : undefined
    setSynonym(hint)
    if (hint) {
      setInput('')
      return
    }
    const res = afterHint(check(exercise, input), hinted)
    if (res.retry && !retrying) {
      setRetrying(res.hint === 'Right! Now write the number in words.' ? res.hint : 'Right! Now write your answer as a full sentence.')
      setInput('')
      return
    }
    finish(res)
  }

  /** "I don't know": shows the answer and counts as a mistake. */
  const giveUp = () => {
    if (result || exercise.kind !== 'toDanish') return
    setSynonym(undefined)
    setInput('')
    finish({ verdict: 'wrong', expected: expectedDanish(exercise.word) })
  }

  const finish = (res: CheckResult) => {
    setResult(res)
    const ok = res.verdict === 'correct'
    recordAnswer(ok)
    if (ok) setCorrectCount((c) => c + 1)
    else setMistakes((m) => [...m, { prompt: promptOf(exercise), expected: expectedOf(exercise) }])
    if (exercise.kind === 'toDanish') review(exercise.wordId, gradeFor(res.verdict))
    else if (exercise.kind !== 'number' && exercise.deckKey) answerCard(exercise.deckKey, res.verdict !== 'wrong')
  }

  const next = () => {
    setIndex((i) => i + 1)
    setInput('')
    setRetrying(undefined)
    setHinted(false)
    setResult(null)
    setShowEnglish(false)
  }

  /** A word bank is checked inside its own component; every gap counts in the stats. */
  const wordBankChecked = (ex: Extract<Exercise, { kind: 'wordBank' }>, results: GapResult[], inputs: string[]) => {
    for (const r of results) recordAnswer(r.verdict === 'correct')
    const allRight = results.every((r) => r.verdict !== 'wrong')
    if (allRight) setCorrectCount((c) => c + 1)
    const wrong = results.flatMap((r, i) =>
      r.verdict === 'wrong' ? [{ prompt: `${ex.bank.title} (${i + 1})${inputs[i].trim() ? `: ${inputs[i].trim()}` : ''}`, expected: r.expected }] : [],
    )
    if (wrong.length) setMistakes((m) => [...m, ...wrong])
    answerCard(ex.deckKey, allRight)
  }

  const restart = () => {
    setRound((r) => r + 1)
    setIndex(0)
    setInput('')
    setSynonym(undefined)
    setRetrying(undefined)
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
      {exercise.kind === 'wordBank' ? (
        <WordBankExercise
          key={index}
          bank={exercise.bank}
          onChecked={(results, inputs) => wordBankChecked(exercise, results, inputs)}
          onNext={next}
          last={index + 1 === session.length}
        />
      ) : (
        renderSingle()
      )}
      <ReadFirst unit={unit} />
    </section>
  )

  function renderSingle() {
    return (
      <>
      <p className="instruction">{instructionOf(exercise)}</p>

      {exercise.kind === 'toDanish' && <p className="prompt">{exercise.word.en}</p>}
      {exercise.kind === 'toDanish' && hinted && !result && (
        <p className="learn-word" lang="da" aria-label="Hint">{letterHint(exercise.word)}</p>
      )}

      {exercise.kind === 'cloze' && (
        <p className="prompt cloze" lang="da">
          <Turns text={exercise.text} /> {exercise.hint && <span className="hint">{exercise.hint}</span>}
          <English text={exercise.en} open={showEnglish || !!result} onOpen={() => setShowEnglish(true)} />
        </p>
      )}

      {exercise.kind === 'question' && exercise.story && <Story lines={exercise.story.da} />}

      {exercise.kind === 'question' && (
        <p className="prompt cloze" lang="da">
          {exercise.q}
          <English text={exercise.en} open={showEnglish || !!result} onOpen={() => setShowEnglish(true)} />
        </p>
      )}

      {exercise.kind === 'number' && (
        <p className="prompt number">
          {exercise.item.display}
          {exercise.item.label && <span className="sub">{exercise.item.label}</span>}
        </p>
      )}

      {synonym && (
        <p className="feedback almost" role="status">
          {synonym}
        </p>
      )}

      {retrying && !result && (
        <p className="feedback almost" role="status">
          {retrying}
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
        <div className="row">
          <button className="primary next" onClick={submit} disabled={!input.trim()}>
            Check
          </button>
          {exercise.kind === 'toDanish' && (
            <button className="next" onClick={() => setHinted(true)} disabled={hinted}>
              Hint
            </button>
          )}
          {exercise.kind === 'toDanish' && (
            <button className="next" onClick={giveUp}>
              I don’t know
            </button>
          )}
        </div>
      )}
      </>
    )
  }
}
