import { useState } from 'react'
import type { Unit } from '../data/types'
import { learnCounts, ROUND_SIZE } from '../lib/learn'
import { GrammarCard, WordList } from './UnitReference'

interface Props {
  unit: Unit
  onLearn: () => void
  onPractice: () => void
  onBack: () => void
}

export function UnitView({ unit, onLearn, onPractice, onBack }: Props) {
  // Marking words changes the counts and the learn button.
  const [, setMarked] = useState(0)
  const { total, fresh, tricky } = learnCounts(unit)
  const learnLabel =
    fresh > 0
      ? `Learn ${Math.min(ROUND_SIZE, fresh)} new word${fresh === 1 ? '' : 's'}`
      : tricky > 0
        ? `Repeat ${Math.min(ROUND_SIZE, tricky)} tricky word${tricky === 1 ? '' : 's'}`
        : 'All words learned'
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
        <button className="primary" onClick={onLearn} disabled={fresh + tricky === 0}>
          🌱 2. {learnLabel}
        </button>
        <button onClick={onPractice}>✍️ 3. Start practice</button>
      </div>

      <div id="learn">
        <GrammarCard unit={unit} />
      </div>

      <div className="card">
        <h3>Words</h3>
        <p className="muted">
          {total - fresh} of {total} words done once or marked
          {tricky > 0 && ` · ${tricky} tricky`}
        </p>
        <WordList unit={unit} editable onChange={() => setMarked((n) => n + 1)} />
      </div>

      <button className="primary wide" onClick={onPractice}>
        Start practice
      </button>
    </section>
  )
}
