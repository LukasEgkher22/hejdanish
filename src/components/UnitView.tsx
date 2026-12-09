import type { Unit } from '../data/types'
import { GrammarCard, WordList } from './UnitReference'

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

      {unit.intro && <p className="unit-intro">{unit.intro}</p>}

      <div className="unit-steps">
        <a className="button" href="#learn">
          📖 1. Read first
        </a>
        <button className="primary" onClick={onPractice}>
          ✍️ 2. Start practice
        </button>
      </div>

      <div id="learn">
        <GrammarCard unit={unit} />
      </div>

      <div className="card">
        <h3>Words</h3>
        <WordList unit={unit} />
      </div>

      <button className="primary wide" onClick={onPractice}>
        Start practice
      </button>
    </section>
  )
}
