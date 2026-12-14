import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { numberInstruction, type NumberItem } from '../lib/numberExercises'
import { numberDrawer } from '../lib/numberRanges'
import { formatRaceTime, isRaceCorrect, isValidRaceTime, isValidUsername, RACE_TARGET } from '../lib/race'
import {
  addFriend,
  getLeaderboard,
  getMyRank,
  getMyUsername,
  listFriends,
  removeFriend,
  setMyUsername,
  submitRaceTime,
  type LeaderboardRow,
  type Profile,
} from '../lib/social'
import { recordAnswer } from '../lib/stats'
import { useSync } from '../lib/sync'
import { AnswerDiff } from './AnswerDiff'
import { AnswerInput } from './AnswerInput'

type Phase = 'ready' | 'countdown' | 'running' | 'done'

interface Finished {
  ms: number
  mistakes: number
}

/**
 * The numbers race: write 10 numbers from the Mix correctly as fast as possible. A wrong answer
 * shows the solution and skips to the next number; the clock keeps running.
 */
export function NumbersRace() {
  const { user } = useSync()
  const [phase, setPhase] = useState<Phase>('ready')
  const [count, setCount] = useState(3)
  const drawRef = useRef(numberDrawer())
  const [item, setItem] = useState<NumberItem | null>(null)
  const [input, setInput] = useState('')
  const [correct, setCorrect] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  // The last skipped number and what was written for it.
  const [skipped, setSkipped] = useState<{ item: NumberItem; given: string } | null>(null)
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
    drawRef.current = numberDrawer()
    setCorrect(0)
    setMistakes(0)
    setSkipped(null)
    setFinished(null)
    setInput('')
    setCount(3)
    setPhase('countdown')
  }

  // 3, 2, 1 … then the first number and the clock start together.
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
    const right = isRaceCorrect(input, item)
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
        <h2>Numbers race</h2>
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

        <p className="instruction">{numberInstruction(item)}</p>
        <p className="prompt number">
          {item.display}
          {item.label && <span className="sub">{item.label}</span>}
        </p>

        <AnswerInput
          value={input}
          onChange={setInput}
          onSubmit={submit}
          placeholder={item.kind === 'ordinal' ? 'e.g. femte' : 'e.g. syvogfyrre'}
        />

        <div className="race-skipped" aria-live="polite">
          {skipped && (
            <>
              <span className="muted">✗ Skipped {skipped.item.display}</span>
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
      <h2>Numbers race</h2>
      {finished ? (
        <RaceResult
          finished={finished}
          signedIn={!!user}
          username={username}
          onUsername={setUsername}
          onSaved={() => setBoardVersion((v) => v + 1)}
        />
      ) : (
        <p className="muted">
          Write {RACE_TARGET} numbers from the Mix correctly, as fast as you can. A wrong answer is skipped (you see the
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
        <Leaderboard key={boardVersion} me={user.id} username={username} onUsername={setUsername} />
      )}
    </div>
  )
}

function RaceResult({
  finished,
  signedIn,
  username,
  onUsername,
  onSaved,
}: {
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
    submitRaceTime(finished.ms, finished.mistakes)
      .then((best) => {
        setSaved({ best })
        onSaved()
      })
      .catch((e) => setError(e instanceof Error ? e.message : String(e)))
  }, [finished, signedIn, username, valid, onSaved])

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

export function UsernameForm({
  intro,
  initial = '',
  onSaved,
  onCancel,
}: {
  intro: string
  initial?: string
  onSaved: (name: string) => void
  onCancel?: () => void
}) {
  const [name, setName] = useState(initial)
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
        {onCancel && (
          <button type="button" className="link-btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
      {error && <p className="form-message error">{error}</p>}
    </form>
  )
}

function Leaderboard({ me, username, onUsername }: { me: string; username: string; onUsername: (name: string) => void }) {
  const [scope, setScope] = useState<'friends' | 'everyone'>('friends')
  const [rows, setRows] = useState<LeaderboardRow[] | null>(null)
  const [myRank, setMyRank] = useState<{ bestMs: number; rank: number } | null>(null)
  const [friends, setFriends] = useState<Profile[]>([])
  const [error, setError] = useState<string | null>(null)
  const [editingName, setEditingName] = useState(false)

  const load = useCallback(async () => {
    try {
      const [board, rank, list] = await Promise.all([getLeaderboard(scope), getMyRank(), listFriends()])
      setRows(board)
      setMyRank(rank)
      setFriends(list)
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
  }, [scope])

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
        You race as <strong>{username}</strong>.{' '}
        {!editingName && (
          <button className="link-btn inline" onClick={() => setEditingName(true)}>
            Change
          </button>
        )}
      </p>
      {editingName && (
        <UsernameForm
          intro="New username:"
          initial={username}
          onSaved={(name) => {
            setEditingName(false)
            onUsername(name)
          }}
          onCancel={() => setEditingName(false)}
        />
      )}

      <Friends friends={friends} onChange={load} />
    </div>
  )
}

function Friends({ friends, onChange }: { friends: Profile[]; onChange: () => void }) {
  const [name, setName] = useState('')
  const [message, setMessage] = useState<{ text: string; error?: boolean } | null>(null)
  const [busy, setBusy] = useState(false)

  const add = async (e: FormEvent) => {
    e.preventDefault()
    const clean = name.trim()
    if (!isValidUsername(clean)) {
      setMessage({ text: 'Usernames have 3–20 letters, digits or _.', error: true })
      return
    }
    setBusy(true)
    try {
      const added = await addFriend(clean)
      setMessage({ text: `${added} is now on your friends list.` })
      setName('')
      onChange()
    } catch (err) {
      setMessage({ text: err instanceof Error ? err.message : String(err), error: true })
    } finally {
      setBusy(false)
    }
  }

  const remove = async (friend: Profile) => {
    try {
      await removeFriend(friend.userId)
      setMessage({ text: `${friend.username} was removed.` })
      onChange()
    } catch (err) {
      setMessage({ text: err instanceof Error ? err.message : String(err), error: true })
    }
  }

  return (
    <details className="tip friends">
      <summary>Friends ({friends.length})</summary>
      <p>Add a friend by their username. They see you on their list only if they add you too.</p>
      <form className="row" onSubmit={add}>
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
              <button className="link-btn" onClick={() => remove(f)} aria-label={`Remove ${f.username}`}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </details>
  )
}
