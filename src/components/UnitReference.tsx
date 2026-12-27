import { useState } from 'react'
import type { LearnBlock, Unit, Word } from '../data/types'
import { getMark, setMark, setMarks, type Mark } from '../lib/marks'
import { wordCategory, type Category } from '../lib/words'
import { SpeakButton } from './Speak'

/** A small table from a unit's reference material. The first row is the header. */
export function LearnTable({ block }: { block: LearnBlock }) {
  return (
    <div className="learn-block">
      <h4>{block.title}</h4>
      {block.text && <p>{block.text}</p>}
      {block.points && (
        <ul className="grammar">
          {block.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {block.table && (
        <div className="table-scroll">
          <table className="learn-table" lang="da">
            <thead>
              <tr>
                {block.table[0].map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.table.slice(1).map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

/** The grammar explanation and the reference tables of a unit. */
export function GrammarCard({ unit }: { unit: Unit }) {
  return (
    <div className="card">
      <h3>{unit.grammar.title}</h3>
      <ul className="grammar">
        {unit.grammar.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      {unit.learn?.map((b) => (
        <LearnTable key={b.title} block={b} />
      ))}
    </div>
  )
}

const CATEGORY_LABEL: Record<Category, string> = {
  new: 'New',
  once: 'Known once',
  tricky: 'Tricky',
  known: 'Well known',
}

const MARKS: Mark[] = ['once', 'tricky', 'known']

/**
 * The unit's word list with audio. With `editable`, every word can be sorted by hand into known
 * once, tricky or well known, and the list can be filtered by those categories.
 */
export function WordList({ unit, editable = false, onChange }: { unit: Unit; editable?: boolean; onChange?: () => void }) {
  const [, setVersion] = useState(0)
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const changed = () => {
    setVersion((v) => v + 1)
    onChange?.()
  }
  const categories = new Map(unit.words.map((w) => [w, wordCategory(w)]))
  const count = (c: Category) => unit.words.filter((w) => categories.get(w) === c).length
  const shown = filter === 'all' ? unit.words : unit.words.filter((w) => categories.get(w) === filter)

  const toggle = (w: Word, mark: Mark) => {
    // Clicking your own mark again takes it away, and the answers decide again.
    setMark(w, getMark(w) === mark ? null : mark)
    changed()
  }

  return (
    <>
      {editable && (
        <div className="word-filter" role="group" aria-label="Show words">
          <button className={filter === 'all' ? 'chip active' : 'chip'} onClick={() => setFilter('all')}>
            All {unit.words.length}
          </button>
          {(['new', ...MARKS] as Category[]).map((c) => (
            <button key={c} className={filter === c ? `chip active ${c}` : `chip ${c}`} onClick={() => setFilter(c)}>
              {CATEGORY_LABEL[c]} {count(c)}
            </button>
          ))}
        </div>
      )}
      <ul className={editable ? 'words editable' : 'words'}>
        {shown.map((w) => {
          const word = w.gender ? `${w.gender} ${w.da}` : w.da
          const category = categories.get(w)!
          const own = getMark(w)
          return (
            <li key={w.da}>
              <span className={`dot ${category}`} title={CATEGORY_LABEL[category]} />
              <span className="da" lang="da">
                {word}
              </span>
              <span className="en">
                {w.en}
                {w.note && <small> · {w.note}</small>}
              </span>
              <SpeakButton text={word} />
              {editable && (
                <span className="marks" role="group" aria-label={`Mark ${w.da}`}>
                  {MARKS.map((m) => (
                    <button
                      key={m}
                      className={`mark ${m}${category === m ? ' on' : ''}${own === m ? ' own' : ''}`}
                      aria-pressed={category === m}
                      title={own === m ? `${CATEGORY_LABEL[m]} (your mark – click to remove it)` : `Mark as ${CATEGORY_LABEL[m].toLowerCase()}`}
                      onClick={() => toggle(w, m)}
                    >
                      {CATEGORY_LABEL[m]}
                    </button>
                  ))}
                </span>
              )}
            </li>
          )
        })}
      </ul>
      {shown.length === 0 && <p className="muted">No words here.</p>}
      {editable && shown.length > 0 && (
        <div className="bulk-marks">
          <span className="muted">Mark all {shown.length} shown as</span>
          {MARKS.map((m) => (
            <button key={m} className="chip" onClick={() => (setMarks(shown, m), changed())}>
              {CATEGORY_LABEL[m].toLowerCase()}
            </button>
          ))}
          {shown.some((w) => getMark(w) !== null) && (
            <button className="link-btn" onClick={() => (setMarks(shown.filter((w) => getMark(w) !== null), null), changed())}>
              remove my marks
            </button>
          )}
        </div>
      )}
      <p className="legend muted">
        <span className="dot new" /> new <span className="dot once" /> known once <span className="dot tricky" /> tricky{' '}
        <span className="dot known" /> well known
      </p>
      {editable && (
        <p className="muted small">
          The app sorts words by your answers. Your own marks come first: well-known words leave the new words, the
          practice and the reviews, and tricky words come back more often. Click your mark again to remove it.
        </p>
      )}
    </>
  )
}

/** Everything to read before (or while) practising, folded away so it doesn't get in the way. */
export function ReadFirst({ unit }: { unit: Unit }) {
  return (
    <>
      <details className="tip">
        <summary>Read first: {unit.grammar.title.toLowerCase()}</summary>
        {unit.intro && <p>{unit.intro}</p>}
        <ul className="grammar">
          {unit.grammar.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        {unit.learn?.map((b) => (
          <LearnTable key={b.title} block={b} />
        ))}
      </details>
      <details className="tip">
        <summary>Show all words of this unit</summary>
        <WordList unit={unit} />
      </details>
    </>
  )
}
