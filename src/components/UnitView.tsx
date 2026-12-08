import type { Unit } from '../data/types'
import { wordId } from '../data/units'
import { getCard, isLearned } from '../lib/srs'
import { SpeakButton } from './Speak'

interface Props {
  unit: Unit
  onPractice: () => void
  onBack: () => void
}

export function UnitView({ unit, onPractice, onBack }: Props) {
  return (
    <section className="unit">
      <button className="link-btn back" onClick={onBack}>
        ← All units
      </button>
      <header className="unit-head">
        <span className="emoji" aria-hidden>
          {unit.emoji}
        </span>
        <div>
          <h2 lang="da">{unit.title}</h2>
          <p className="muted">
            {unit.titleEn} · {unit.level}
          </p>
        </div>
      </header>

      <button className="primary wide" onClick={onPractice}>
        Start practice
      </button>

      <div className="card">
        <h3>{unit.grammar.title}</h3>
        <ul className="grammar">
          {unit.grammar.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3>Words</h3>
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
      </div>
    </section>
  )
}
