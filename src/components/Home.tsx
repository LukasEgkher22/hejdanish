import { UNITS, wordId } from '../data/units'
import { dueIds, isLearned } from '../lib/srs'
import { hasDanishVoice } from '../lib/speech'
import { getStats } from '../lib/stats'
import { allWords } from '../lib/words'

interface Props {
  onOpenUnit: (id: string) => void
  onReview: () => void
  onNumbers: () => void
}

export function Home({ onOpenUnit, onReview, onNumbers }: Props) {
  const words = allWords()
  const due = dueIds(words.map((w) => w.id)).length
  const learned = words.filter((w) => isLearned(w.id)).length
  const stats = getStats()
  const accuracy = stats.answered ? Math.round((stats.correct / stats.answered) * 100) : 0

  return (
    <>
      <section className="stats">
        <div>
          <b>{stats.streak}</b>
          <span>day streak 🔥</span>
        </div>
        <div>
          <b>
            {learned}/{words.length}
          </b>
          <span>words learned</span>
        </div>
        <div>
          <b>{accuracy}%</b>
          <span>correct</span>
        </div>
      </section>

      <section className="actions">
        <button className="primary" onClick={onReview} disabled={due === 0}>
          {due > 0 ? `Review ${due} word${due === 1 ? '' : 's'}` : 'No reviews due'}
        </button>
        <button onClick={onNumbers}>🔢 Numbers trainer</button>
      </section>

      {!hasDanishVoice() && (
        <p className="notice">
          Tip: your device has no Danish voice installed, so audio may sound off. On Windows, add Danish under
          Settings → Time &amp; language → Speech.
        </p>
      )}

      <h2 className="section-title">Units</h2>
      <section className="units">
        {UNITS.map((u) => {
          const total = u.words.length
          const done = u.words.filter((w) => isLearned(wordId(u.id, w.da))).length
          return (
            <button key={u.id} className="unit-tile" onClick={() => onOpenUnit(u.id)}>
              <span className="emoji" aria-hidden>
                {u.emoji}
              </span>
              <span className="title" lang="da">
                {u.title}
              </span>
              <span className="muted">{u.titleEn}</span>
              <span className="bar">
                <span style={{ width: `${(done / total) * 100}%` }} />
              </span>
              <span className="level">{u.level}</span>
            </button>
          )
        })}
      </section>
    </>
  )
}
