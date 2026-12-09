import type { LearnBlock, Unit } from '../data/types'
import { wordId } from '../data/units'
import { getCard, isLearned } from '../lib/srs'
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

/** The unit's word list with learning status and audio. */
export function WordList({ unit }: { unit: Unit }) {
  return (
    <>
      <ul className="words">
        {unit.words.map((w) => {
          const id = wordId(unit.id, w.da)
          const shown = w.gender ? `${w.gender} ${w.da}` : w.da
          const status = isLearned(id) ? 'learned' : getCard(id) ? 'learning' : 'new'
          return (
            <li key={w.da}>
              <span className={`dot ${status}`} title={status} />
              <span className="da" lang="da">
                {shown}
              </span>
              <span className="en">
                {w.en}
                {w.note && <small> · {w.note}</small>}
              </span>
              <SpeakButton text={shown} />
            </li>
          )
        })}
      </ul>
      <p className="legend muted">
        <span className="dot new" /> new <span className="dot learning" /> learning <span className="dot learned" /> learned
      </p>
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
