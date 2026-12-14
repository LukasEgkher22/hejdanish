import { useState } from 'react'
import { GAME_TOPICS, topicById, WORD_TOPICS } from '../lib/games'
import { GameDuel } from './GameDuel'
import { GameRace } from './GameRace'

type Mode = 'race' | 'duel'

/**
 * Games: pick a topic (numbers, verbs, pronouns, or the words of a unit), then race against the
 * clock or play 1v1 against a friend. Every topic has its own leaderboard.
 * joinCode: opened through a 1v1 invite link.
 */
export function Games({ onExit, joinCode }: { onExit: () => void; joinCode?: string }) {
  const [mode, setMode] = useState<Mode>(joinCode ? 'duel' : 'race')
  const [topicId, setTopicId] = useState(GAME_TOPICS[0].id)
  const topic = topicById(topicId) ?? GAME_TOPICS[0]
  const isWords = topicId.startsWith('words-')

  return (
    <section className="card practice games">
      <h2>🎮 Games</h2>

      <div className="segmented" role="group" aria-label="Game">
        <button className={mode === 'race' ? 'on' : ''} onClick={() => setMode('race')}>
          🏁 Race
        </button>
        <button className={mode === 'duel' ? 'on' : ''} onClick={() => setMode('duel')}>
          ⚔️ 1v1
        </button>
      </div>

      <div className="topic-picker" role="group" aria-label="Topic">
        {GAME_TOPICS.map((t) => (
          <button key={t.id} className={t.id === topicId ? 'on' : ''} onClick={() => setTopicId(t.id)}>
            {t.emoji} {t.title}
          </button>
        ))}
        <select
          className={isWords ? 'on' : ''}
          value={isWords ? topicId : ''}
          onChange={(e) => e.target.value && setTopicId(e.target.value)}
          aria-label="Words of a unit"
        >
          <option value="">📚 Words of a unit…</option>
          {WORD_TOPICS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.emoji} {t.title}
            </option>
          ))}
        </select>
      </div>
      <p className="muted topic-description">{topic.description}</p>

      {mode === 'race' ? <GameRace key={topic.id} topic={topic} /> : <GameDuel topic={topic} joinCode={joinCode} />}

      <button className="link-btn back" onClick={onExit}>
        ← Back
      </button>
    </section>
  )
}
