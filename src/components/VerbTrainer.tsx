import { useCallback, useEffect, useRef, useState } from 'react'
import type { Module, TrainerVerb } from '../data/verbs'
import { checkAnswer, type CheckResult } from '../lib/check'
import { randomInt } from '../lib/random'
import { recordAnswer } from '../lib/stats'
import { FORM_LABELS, formAnswers, formsOf, verbsFor, verbType, type VerbForm } from '../lib/verbs'
import { AnswerInput } from './AnswerInput'
import { Feedback } from './Feedback'
import { LearnTable } from './UnitReference'

type Mode = VerbForm | 'mix' | 'all'
type ModuleChoice = Module | 'both'

const MODULES: { id: ModuleChoice; label: string }[] = [
  { id: 1, label: 'Module 1' },
  { id: 2, label: 'Module 2' },
  { id: 4, label: 'Module 4' },
  { id: 'both', label: 'All' },
]

const MODES: { id: Mode; label: string }[] = [
  { id: 'present', label: 'Present' },
  { id: 'past', label: 'Past' },
  { id: 'perfect', label: 'Perfect' },
  { id: 'imperative', label: 'Imperative' },
  { id: 'mix', label: 'Mix' },
  { id: 'all', label: 'All forms' },
]

interface Task {
  verb: TrainerVerb
  form: VerbForm
  /** In "All forms" mode: which step of the verb this is, e.g. 2 of 4. */
  step?: { n: number; of: number }
}

/** Tasks for one round: a single form, or every form of one verb in a row. */
function makeTasks(mode: Mode, pool: TrainerVerb[], avoid: string[]): Task[] {
  let verb = pool[randomInt(0, pool.length - 1)]
  for (let i = 0; i < 10 && avoid.includes(verb.inf); i++) verb = pool[randomInt(0, pool.length - 1)]
  const forms = formsOf(verb)
  if (mode === 'all') return forms.map((form, i) => ({ verb, form, step: { n: i + 1, of: forms.length } }))
  if (mode === 'mix') return [{ verb, form: forms[randomInt(0, forms.length - 1)] }]
  // Verbs without an imperative get the past instead.
  return [{ verb, form: forms.includes(mode) ? mode : 'past' }]
}

export function VerbTrainer({ onExit }: { onExit: () => void }) {
  const [module, setModule] = useState<ModuleChoice>('both')
  const [mode, setMode] = useState<Mode>('past')
  const [irregularOnly, setIrregularOnly] = useState(false)
  const [tasks, setTasks] = useState<Task[]>(() => makeTasks('past', verbsFor('both'), []))
  const recent = useRef<string[]>([])
  const [input, setInput] = useState('')
  const [result, setResult] = useState<CheckResult | null>(null)
  const [done, setDone] = useState<{ form: VerbForm; answer: string; ok: boolean }[]>([])
  const [score, setScore] = useState({ right: 0, total: 0 })

  const task = tasks[0]

  const newRound = useCallback(() => {
    const next = makeTasks(mode, verbsFor(module, irregularOnly), recent.current.slice(-6))
    recent.current = [...recent.current, next[0].verb.inf].slice(-10)
    setTasks(next)
    setDone([])
    setInput('')
    setResult(null)
  }, [module, mode, irregularOnly])

  useEffect(() => {
    newRound()
  }, [newRound])

  const next = () => {
    if (tasks.length > 1) {
      setTasks(tasks.slice(1))
      setInput('')
      setResult(null)
    } else {
      newRound()
    }
  }

  const check = () => {
    if (result || !input.trim()) return
    const res = checkAnswer(input, formAnswers(task.verb, task.form))
    setResult(res)
    recordAnswer(res.verdict === 'correct')
    setDone((d) => [...d, { form: task.form, answer: res.expected, ok: res.verdict === 'correct' }])
    setScore((s) => ({ right: s.right + (res.verdict === 'correct' ? 1 : 0), total: s.total + 1 }))
  }

  const label = FORM_LABELS[task.form]
  const type = verbType(task.verb)
  const listed = verbsFor(module, irregularOnly)

  return (
    <section className="card practice">
      <div className="row space">
        <h2>Verb trainer</h2>
        <span className="pill">
          {score.right} / {score.total}
        </span>
      </div>

      <div className="segmented small" role="group" aria-label="Which module">
        {MODULES.map((m) => (
          <button key={m.id} className={m.id === module ? 'on' : ''} aria-pressed={m.id === module} onClick={() => setModule(m.id)}>
            {m.label}
          </button>
        ))}
      </div>
      <div className="segmented small" role="group" aria-label="Which form">
        {MODES.map((m) => (
          <button key={m.id} className={m.id === mode ? 'on' : ''} onClick={() => setMode(m.id)}>
            {m.label}
          </button>
        ))}
      </div>
      <label className="check-label">
        <input type="checkbox" checked={irregularOnly} onChange={(e) => setIrregularOnly(e.target.checked)} /> Only irregular
        verbs
      </label>

      <p className="instruction">
        Write the {label.en} ({label.da}, like <i lang="da">{label.example}</i>)
        {task.step && ` · ${task.step.n} of ${task.step.of}`}
      </p>
      <p className="prompt number" lang="da">
        at {task.verb.inf}
        <span className="sub">to {task.verb.en}</span>
      </p>

      {done.length > 0 && task.step && (
        <ul className="verb-done" lang="da">
          {done.map((d) => (
            <li key={d.form} className={d.ok ? 'ok' : 'miss'}>
              <span className="muted">{FORM_LABELS[d.form].en}:</span> {d.answer}
            </li>
          ))}
        </ul>
      )}

      <AnswerInput
        value={input}
        onChange={setInput}
        onSubmit={result ? next : check}
        disabled={!!result}
        placeholder={`e.g. ${label.example}`.replace('jeg ', '')}
      />

      {result ? (
        <>
          <Feedback
            result={result}
            given={input}
            speakText={result.expected}
            extra={tasks.length > 1 ? undefined : `${task.verb.present} – ${task.verb.past} – ${task.verb.perfect}${task.verb.imperative !== '-' ? ` – ${task.verb.imperative}!` : ''} · ${
              type === 'irregular' ? 'irregular' : `type ${type} (-${type === 1 ? 'ede/-et' : 'te/-t'})`
            }`}
          />
          <button className="primary next" onClick={next} autoFocus>
            {tasks.length > 1 ? 'Next form' : 'Next verb'}
          </button>
        </>
      ) : (
        <button className="primary next" onClick={check} disabled={!input.trim()}>
          Check
        </button>
      )}

      <details className="tip">
        <summary>How do Danish verbs work?</summary>
        <p>
          A Danish verb has the same form for every person: <i>jeg bor, du bor, hun bor, vi bor</i>. So you learn one
          form per tense.
        </p>
        <p>
          <b>Present:</b> infinitive + <i>r</i>: <i>bo → bor, arbejde → arbejder</i>. <b>Imperative:</b> the stem, usually the
          infinitive without the last <i>-e</i>: <i>skriv! læs! kom!</i>
        </p>
        <p>
          <b>Type 1</b> (most verbs): past <i>-ede</i>, perfect <i>-et</i>: <i>arbejde – arbejdede – har arbejdet</i>.{' '}
          <b>Type 2:</b> past <i>-te</i>, perfect <i>-t</i>: <i>læse – læste – har læst</i>. You can't see the type from the
          infinitive, so learn the past with each verb.
        </p>
        <p>
          <b>Irregular</b> verbs are few but common: <i>er – var – har været, har – havde – har haft, går – gik, ser – så,
          tager – tog, gør – gjorde, får – fik, ved – vidste</i>. Some verbs of movement use <i>er</i> in the perfect:{' '}
          <i>er kommet, er blevet</i>.
        </p>
      </details>

      <details className="tip">
        <summary>Show the {listed.length} verbs of this selection</summary>
        <LearnTable
          block={{
            title: 'Infinitive – present – past – present perfect – imperative',
            table: [
              ['Infinitive', 'Present', 'Past', 'Perfect', 'Imperative', 'English'],
              ...listed.map((v) => [`at ${v.inf}`, v.present, v.past, v.perfect, v.imperative, v.en]),
            ],
          }}
        />
      </details>

      <button className="link-btn back" onClick={onExit}>
        ← Back
      </button>
    </section>
  )
}
