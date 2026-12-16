import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { isGameCorrect, type GameItem, type GameTopic } from '../lib/games'
import type { FriendLists, Profile } from '../lib/friends'
import { formatRaceTime, isValidRaceTime, isValidUsername, RACE_TARGET } from '../lib/race'
import {
  addFriend,
  getFriendLists,
  getLeaderboard,
  getMyRank,
  getMyUsername,
  removeFriend,
  setMyUsername,
  submitRaceTime,
  type LeaderboardRow,
} from '../lib/social'
import { recordAnswer } from '../lib/stats'
import { useSync } from '../lib/sync'
import { AnswerDiff } from './AnswerDiff'
import { AnswerInput } from './AnswerInput'
import { GamePrompt } from './GamePrompt'

type Phase = 'ready' | 'countdown' | 'running' | 'done'

interface Finished {
  ms: number
  mistakes: number
}

/**
 * The race: answer 10 questions of a topic correctly as fast as possible. A wrong answer shows the
 * solution and skips to the next question; the clock keeps running.
 */
export function GameRace({ topic }: { topic: GameTopic }) {
  const { user } = useSync()
  const [phase, setPhase] = useState<Phase>('ready')
  const [count, setCount] = useState(3)
  const drawRef = useRef(topic.drawer())
  const [item, setItem] = useState<GameItem | null>(null)
  const [input, setInput] = useState('')
  const [correct, setCorrect] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  // The last skipped question and what was written for it.
  const [skipped, setSkipped] = useState<{ item: GameItem; given: string } | null>(null)
  const [flash, setFlash] = useState<'right' | 'wrong' | null>(null)
  const [startedAt, setStartedAt] = useState(0)
  const [now, setNow] = useState(0)
  const [finished, setFinished] = useState<Finished | null>(null)
  // Changing this reloads the leaderboard, e.g. after a saved race.
  const [boardVersion, setBoardVersion] = useState(0)
  const [username, setUsername] = useState<string | null | undefined>(undefined)

  // Load the username once signed in (undefined = still loading, null = not chosen yet).
  useEffect(() => {
    if (!user) return
    let cancelled = false
    getMyUsername()
      .then((name) => !cancelled && setUsername(name))
      .catch(() => !cancelled && setUsername(null))
    return () => {
      cancelled = true
    }
  }, [user])

  const start = () => {
    drawRef.current = topic.drawer()
    setCorrect(0)
    setMistakes(0)
    setSkipped(null)
    setFinished(null)
    setInput('')
    setCount(3)
    setPhase('countdown')
  }

  // 3, 2, 1 … then the first question and the clock start together.
  useEffect(() => {
    if (phase !== 'countdown') return
    const timer = setTimeout(() => {
      if (count > 1) {
        setCount(count - 1)
      } else {
        setItem(drawRef.current())
        const t = performance.now()
        setStartedAt(t)
        setNow(t)
        setPhase('running')
      }
    }, 700)
    return () => clearTimeout(timer)
  }, [phase, count])

  // The running clock on screen.
  useEffect(() => {
    if (phase !== 'running') return
    const timer = setInterval(() => setNow(performance.now()), 100)
    return () => clearInterval(timer)
  }, [phase])

  const submit = () => {
    if (phase !== 'running' || !item || !input.trim()) return
    const right = isGameCorrect(input, item)
    recordAnswer(right)
    setFlash(right ? 'right' : 'wrong')
    setTimeout(() => setFlash(null), 250)
    if (right) {
      const total = correct + 1
      setCorrect(total)
      if (total === RACE_TARGET) {
        setFinished({ ms: Math.round(performance.now() - startedAt), mistakes })
        setPhase('done')
        return
      }
    } else {
      setMistakes(mistakes + 1)
      setSkipped({ item, given: input })
    }
    setItem(drawRef.current())
    setInput('')
  }

  const stop = () => {
    setPhase('ready')
    setItem(null)
  }

  if (phase === 'countdown') {
    return (
      <div className="race">
        <h2>
          {topic.emoji} {topic.title}
        </h2>
        <p className="race-countdown" aria-live="assertive">
          {count}
        </p>
      </div>
    )
  }

  if (phase === 'running' && item) {
    return (
      <div className={`race ${flash ?? ''}`}>
        <div className="row space">
          <span className="pill">
            {correct} / {RACE_TARGET}
          </span>
          <span className="race-clock">{formatRaceTime(now - startedAt)}</span>
        </div>
        <div className="race-progress" aria-hidden>
          <span style={{ width: `${(correct / RACE_TARGET) * 100}%` }} />
        </div>

        <GamePrompt item={item} />

        <AnswerInput value={input} onChange={setInput} onSubmit={submit} placeholder={topic.placeholder} />

        <div className="race-skipped" aria-live="polite">
          {skipped && (
            <>
              <span className="muted">✗ Skipped: {skipped.item.prompt}</span>
              <AnswerDiff given={skipped.given} accepted={skipped.item.answers} />
            </>
          )}
        </div>

        <button className="link-btn" onClick={stop}>
          Stop race
        </button>
      </div>
    )
  }

  return (
    <div className="race">
      {finished ? (
        <RaceResult
          topic={topic.id}
          finished={finished}
          signedIn={!!user}
          username={username}
          onUsername={setUsername}
          onSaved={() => setBoardVersion((v) => v + 1)}
        />
      ) : (
        <p className="muted">
          Answer {RACE_TARGET} questions correctly, as fast as you can. A wrong answer is skipped (you see the
          solution), but the clock keeps running. Press Enter after each answer.
        </p>
      )}
      <button className="primary next" onClick={start} autoFocus>
        {finished ? 'Race again' : 'Start race'}
      </button>

      {!user ? (
        <p className="muted race-note">Sign in to save your times, add friends and see the leaderboard.</p>
      ) : username === undefined ? null : username === null ? (
        <UsernameForm onSaved={setUsername} intro="Choose a username to appear on the leaderboard." />
      ) : (
        <Leaderboard key={`${topic.id}-${boardVersion}`} topic={topic.id} me={user.id} username={username} />
      )}
    </div>
  )
}

function RaceResult({
  topic,
  finished,
  signedIn,
  username,
  onUsername,
  onSaved,
}: {
  topic: string
  finished: Finished
  signedIn: boolean
  username: string | null | undefined
  onUsername: (name: string) => void
  onSaved: () => void
}) {
  const [saved, setSaved] = useState<{ best: number } | null>(null)
  const [error, setError] = useState<string | null>(null)
  const valid = isValidRaceTime(finished.ms)
  const savedFor = useRef<Finished | null>(null)

  // Save the race as soon as it can be: signed in, with a username, and a possible time.
  useEffect(() => {
    if (!signedIn || !username || !valid || savedFor.current === finished) return
    savedFor.current = finished
    submitRaceTime(topic, finished.ms, finished.mistakes)
      .then((best) => {
        setSaved({ best })
        onSaved()
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
  }, [topic, finished, signedIn, username, valid, onSaved])

  const isBest = saved && saved.best === finished.ms

  return (
    <div className="race-result">
      <p className="race-time">{formatRaceTime(finished.ms)}</p>
      <p>
        {RACE_TARGET} correct, {finished.mistakes === 0 ? 'no mistakes 🎯' : `${finished.mistakes} skipped`}
      </p>
      {!valid && <p className="muted">That was too fast to be real, so it isn't saved.</p>}
      {valid && signedIn && username === null && (
        <UsernameForm onSaved={onUsername} intro="Choose a username to save this time on the leaderboard." />
      )}
      {saved && (
        <p className={isBest ? 'form-message ok' : 'muted'}>
          {isBest ? '🏆 New personal best!' : `Your best is still ${formatRaceTime(saved.best)}.`}
        </p>
      )}
      {error && <p className="form-message error">Couldn't save the time: {error}</p>}
    </div>
  )
}

/** For accounts made with an email address before usernames existed: choose a name for the games. */
export function UsernameForm({ intro, onSaved }: { intro: string; onSaved: (name: string) => void }) {
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const save = async (e: FormEvent) => {
    e.preventDefault()
    const clean = name.trim()
    if (!isValidUsername(clean)) {
      setError('Use 3–20 letters (a–z), digits or _, without spaces or æ/ø/å.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      await setMyUsername(clean)
      onSaved(clean)
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="race-form" onSubmit={save}>
      <label>
        {intro}
        <span className="muted"> Other players see it, so don't use your real full name if you'd rather not.</span>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={20} placeholder="e.g. hygge_hans" />
      </label>
      <div className="row">
        <button className="primary" disabled={busy || !name.trim()}>
          Save username
        </button>
      </div>
      {error && <p className="form-message error">{error}</p>}
    </form>
  )
}

/** Best times in a topic, of friends or everyone, and the friends list. */
export function Leaderboard({ topic, me, username }: { topic: string; me: string; username: string }) {
  const [scope, setScope] = useState<'friends' | 'everyone'>('friends')
  const [rows, setRows] = useState<LeaderboardRow[] | null>(null)
  const [myRank, setMyRank] = useState<{ bestMs: number; rank: number } | null>(null)
  const [lists, setLists] = useState<FriendLists>({ friends: [], requests: [] })
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      const [board, rank, list] = await Promise.all([getLeaderboard(topic, scope), getMyRank(topic), getFriendLists()])
      setRows(board)
      setMyRank(rank)
      setLists(list)
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
  }, [topic, scope])

  useEffect(() => {
    let cancelled = false
    Promise.resolve().then(() => {
      if (!cancelled) void load()
    })
    return () => {
      cancelled = true
    }
  }, [load])

  const iAmListed = rows?.some((r) => r.userId === me)

  return (
    <div className="leaderboard">
      <div className="row space">
        <h3>Leaderboard</h3>
        <div className="segmented small" role="group" aria-label="Leaderboard">
          <button className={scope === 'friends' ? 'on' : ''} onClick={() => setScope('friends')}>
            Friends
          </button>
          <button className={scope === 'everyone' ? 'on' : ''} onClick={() => setScope('everyone')}>
            Everyone
          </button>
        </div>
      </div>

      {error && <p className="form-message error">{error}</p>}
      {rows === null && !error && <p className="muted">Loading…</p>}
      {rows && rows.length === 0 && (
        <p className="muted">
          {scope === 'friends' ? 'No times yet. Race, and add friends below to compare.' : 'No times yet. Be the first!'}
        </p>
      )}
      {rows && rows.length > 0 && (
        <ol className="board">
          {rows.map((r) => (
            <li key={r.userId} className={r.userId === me ? 'me' : ''}>
              <span className="rank">{r.rank <= 3 ? ['🥇', '🥈', '🥉'][r.rank - 1] : `${r.rank}.`}</span>
              <span className="name">{r.username}</span>
              <span className="time">{formatRaceTime(r.bestMs)}</span>
            </li>
          ))}
          {scope === 'everyone' && !iAmListed && myRank && (
            <li className="me">
              <span className="rank">{myRank.rank}.</span>
              <span className="name">{username}</span>
              <span className="time">{formatRaceTime(myRank.bestMs)}</span>
            </li>
          )}
        </ol>
      )}

      <p className="muted race-note">
        You play as <strong>{username}</strong>.
      </p>

      <Friends lists={lists} onChange={load} />
    </div>
  )
}

/** Friend requests, the friends list and a field to add someone; folded unless open. */
export function Friends({ lists, onChange, open }: { lists: FriendLists; onChange: () => void; open?: boolean }) {
  const { friends, requests } = lists
  const [name, setName] = useState('')
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null)
  const [busy, setBusy] = useState(false)

  const add = async (username: string) => {
    setBusy(true)
    try {
      const added = await addFriend(username)
      setMessage({
        text: added.isFriend
          ? `You and ${added.username} are now friends.`
          : `Request sent. ${added.username} shows up here once they add you back.`,
      })
      onChange()
      return true
    } catch (err) {
      setMessage({ text: err instanceof Error ? err.message : String(err), error: true })
      return false
    } finally {
      setBusy(false)
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const clean = name.trim()
    if (!isValidUsername(clean)) {
      setMessage({ text: 'Usernames have 3–20 letters, digits or _.', error: true })
      return
    }
    void add(clean).then((ok) => ok && setName(''))
  }

  const remove = async (friend: Profile, done: string) => {
    setBusy(true)
    try {
      await removeFriend(friend.userId)
      setMessage({ text: done })
      onChange()
    } catch (err) {
      setMessage({ text: err instanceof Error ? err.message : String(err), error: true })
    } finally {
      setBusy(false)
    }
  }

  return (
    <details className="tip friends" open={open}>
      <summary>
        Friends ({friends.length})
        {requests.length > 0 && (
          <strong>
            {' '}
            · {requests.length} {requests.length === 1 ? 'request' : 'requests'}
          </strong>
        )}
      </summary>
      {requests.length > 0 && (
        <>
          <h4>Friend requests</h4>
          <ul className="friend-list">
            {requests.map((r) => (
              <li key={r.userId}>
                <span>{r.username}</span>
                <span className="row">
                  <button
                    className="link-btn"
                    disabled={busy}
                    onClick={() => void add(r.username)}
                    aria-label={`Add ${r.username} back`}
                  >
                    Add back
                  </button>
                  <button
                    className="link-btn"
                    disabled={busy}
                    onClick={() => void remove(r, `Request from ${r.username} declined.`)}
                    aria-label={`Decline ${r.username}`}
                  >
                    Decline
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
      <p>Add a friend by their username. You see each other once they add you back.</p>
      <form className="row" onSubmit={submit}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Username" maxLength={20} />
        <button className="primary" disabled={busy || !name.trim()}>
          Add
        </button>
      </form>
      {message && <p className={`form-message ${message.error ? 'error' : 'ok'}`}>{message.text}</p>}
      {friends.length > 0 && (
        <ul className="friend-list">
          {friends.map((f) => (
            <li key={f.userId}>
              <span>{f.username}</span>
              <button
                className="link-btn"
                disabled={busy}
                onClick={() => void remove(f, `${f.username} was removed.`)}
                aria-label={`Remove ${f.username}`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </details>
  )
}
