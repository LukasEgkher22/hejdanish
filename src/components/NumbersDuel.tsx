import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import type { RealtimeChannel } from '@supabase/supabase-js'
import { DUEL_WIN, duelItem, duelNumber, newDuelCode, parseDuelCode, Referee, type DuelMessage, type Scores } from '../lib/duel'
import { numberInstruction, type NumberItem } from '../lib/numberExercises'
import { numberDrawer } from '../lib/numberRanges'
import { isRaceCorrect } from '../lib/race'
import { getMyUsername } from '../lib/social'
import { recordAnswer } from '../lib/stats'
import { supabase } from '../lib/supabase'
import { useSync } from '../lib/sync'
import { AnswerInput } from './AnswerInput'
import { UsernameForm } from './NumbersRace'

interface Player {
  userId: string
  username: string
  host: boolean
  joinedAt: number
}

type View =
  | { name: 'menu' }
  | { name: 'lobby' }
  | { name: 'countdown'; count: number }
  | { name: 'playing' }
  | { name: 'point'; winner: string | null }
  | { name: 'end'; winner: string }

/** How long the result of a number stays on screen before the next one. */
const POINT_PAUSE_MS = 2200
/** A guest who finds no game under a code after this long gets told so. */
const JOIN_TIMEOUT_MS = 6000

/** The link that opens the app straight into a game. */
function inviteLink(code: string): string {
  return `${location.origin}${location.pathname}?duel=${code}`
}

/**
 * 1v1: both players get the same number and may try as often as they like; the first to write it
 * correctly gets the point. Wrong tries are not marked (that would help), the input just shakes.
 * First to DUEL_WIN points wins.
 */
export function NumbersDuel({ joinCode }: { joinCode?: string }) {
  const { user } = useSync()
  const [username, setUsername] = useState<string | null | undefined>(undefined)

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

  if (!user) {
    return (
      <div className="duel">
        <h2>1v1</h2>
        <p className="muted">
          Play the numbers against a friend, live. Sign in first (both players need an account).
          {joinCode && (
            <>
              {' '}
              Then open Numbers → 1v1 and join with the code <strong>{joinCode}</strong>.
            </>
          )}
        </p>
      </div>
    )
  }
  if (username === undefined) return <p className="muted">Loading…</p>
  if (username === null) {
    return (
      <div className="duel">
        <h2>1v1</h2>
        <UsernameForm intro="Choose a username first, so your opponent knows who you are." onSaved={setUsername} />
      </div>
    )
  }
  return <Duel me={{ id: user.id, username }} joinCode={joinCode} />
}

function Duel({ me, joinCode }: { me: { id: string; username: string }; joinCode?: string }) {
  const [code, setCode] = useState<string | null>(null)
  const [isHost, setIsHost] = useState(false)
  const [players, setPlayers] = useState<Player[]>([])
  const [view, setView] = useState<View>({ name: 'menu' })
  const [error, setError] = useState<string | null>(null)
  const [codeInput, setCodeInput] = useState(joinCode ?? '')
  const [copied, setCopied] = useState(false)

  const [round, setRound] = useState(0)
  const [item, setItem] = useState<NumberItem | null>(null)
  const [scores, setScores] = useState<Scores>({})
  const [input, setInput] = useState('')
  const [solved, setSolved] = useState(false)
  const [passed, setPassed] = useState(false)
  const [shake, setShake] = useState(0)

  const channelRef = useRef<RealtimeChannel | null>(null)
  const refereeRef = useRef<Referee | null>(null)
  const drawRef = useRef(numberDrawer())

  const send = (msg: DuelMessage) => {
    void channelRef.current?.send({ type: 'broadcast', event: 'msg', payload: msg })
  }

  // The referee (the player who created the game) sends the next number, or the end.
  const nextRound = () => {
    const referee = refereeRef.current
    if (!referee) return
    send(referee.finish() ?? referee.nextRound(duelNumber(drawRef.current())))
  }

  // Every message goes through here, also the ones this player sent (broadcast self).
  const onMessage = (msg: DuelMessage) => {
    switch (msg.t) {
      case 'countdown':
        setView({ name: 'countdown', count: 3 })
        if (isHost) setTimeout(nextRound, 2100)
        break
      case 'round':
        setRound(msg.round)
        setItem(duelItem(msg.number))
        setScores(msg.scores)
        setInput('')
        setSolved(false)
        setPassed(false)
        setView({ name: 'playing' })
        break
      case 'point':
        setScores(msg.scores)
        setView({ name: 'point', winner: msg.winner })
        if (isHost) setTimeout(nextRound, POINT_PAUSE_MS)
        break
      case 'end':
        setScores(msg.scores)
        setView({ name: 'end', winner: msg.winner })
        break
      case 'solved':
      case 'pass':
        if (isHost) {
          const point = refereeRef.current?.handle(msg)
          if (point) send(point)
        }
        break
    }
  }

  // The channel calls the latest version of onMessage, with the current state.
  const onMessageRef = useRef(onMessage)
  useLayoutEffect(() => {
    onMessageRef.current = onMessage
  })

  // Join the game's channel: presence shows who is in the game, broadcast carries the messages.
  useEffect(() => {
    if (!code) return
    const channel = supabase.channel(`duel-${code}`, {
      config: { broadcast: { self: true }, presence: { key: me.id } },
    })
    channelRef.current = channel
    channel
      .on('presence', { event: 'sync' }, () => {
        const list = Object.values(channel.presenceState<Player>())
          .map((metas) => metas[0])
          .filter(Boolean)
          .sort((a, b) => a.joinedAt - b.joinedAt)
        setPlayers(list)
      })
      .on('broadcast', { event: 'msg' }, ({ payload }) => onMessageRef.current(payload as DuelMessage))
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') {
          void channel.track({ userId: me.id, username: me.username, host: isHost, joinedAt: Date.now() })
        } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          setError("Couldn't connect to the game. Check your internet connection and try again.")
        }
      })
    return () => {
      channelRef.current = null
      void supabase.removeChannel(channel)
    }
  }, [code, isHost, me.id, me.username])

  const host = players.find((p) => p.host)
  const inGame = players.slice(0, 2)
  const opponent = inGame.find((p) => p.userId !== me.id)
  const amPlaying = inGame.some((p) => p.userId === me.id)

  // A guest who finds no game (or a full one) under the code is told so.
  useEffect(() => {
    if (!code || isHost) return
    const timer = setTimeout(() => {
      if (!host) leave("There's no game with the code " + code + '. Check the code with your friend.')
    }, JOIN_TIMEOUT_MS)
    return () => clearTimeout(timer)
  })

  // The 3-2-1 on screen; the referee's first number ends it.
  useEffect(() => {
    if (view.name !== 'countdown' || view.count <= 1) return
    const timer = setTimeout(() => setView({ name: 'countdown', count: view.count - 1 }), 700)
    return () => clearTimeout(timer)
  }, [view])

  const opponentLeft = code !== null && view.name !== 'menu' && view.name !== 'lobby' && view.name !== 'end' && !opponent

  const create = () => {
    setError(null)
    setIsHost(true)
    setCode(newDuelCode())
    setView({ name: 'lobby' })
  }

  const join = (e: FormEvent) => {
    e.preventDefault()
    const parsed = parseDuelCode(codeInput)
    if (!parsed) {
      setError('A game code has 4 letters or digits, e.g. K7P2.')
      return
    }
    setError(null)
    setIsHost(false)
    setCode(parsed)
    setView({ name: 'lobby' })
  }

  function leave(message: string | null = null) {
    setCode(null)
    setPlayers([])
    setView({ name: 'menu' })
    setError(message)
    refereeRef.current = null
  }

  const start = () => {
    if (!isHost || inGame.length < 2) return
    refereeRef.current = new Referee(inGame.map((p) => p.userId))
    drawRef.current = numberDrawer()
    send({ t: 'countdown' })
  }

  const submit = () => {
    if (view.name !== 'playing' || !item || solved || !input.trim()) return
    const right = isRaceCorrect(input, item)
    recordAnswer(right)
    if (right) {
      setSolved(true)
      send({ t: 'solved', round, userId: me.id })
    } else {
      // No marking: the opponent might still be working on it. Just a shake.
      setShake((s) => s + 1)
    }
  }

  const pass = () => {
    setPassed(true)
    send({ t: 'pass', round, userId: me.id })
  }

  const copyLink = async () => {
    if (!code) return
    try {
      await navigator.clipboard.writeText(inviteLink(code))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* the link is shown anyway */
    }
  }

  const nameOf = (userId: string | null) =>
    userId === me.id ? 'You' : (players.find((p) => p.userId === userId)?.username ?? 'Your opponent')

  const scoreBar = opponent && (
    <div className="duel-score">
      <span className="me">
        You <strong>{scores[me.id] ?? 0}</strong>
      </span>
      <span className="muted">first to {DUEL_WIN}</span>
      <span>
        <strong>{scores[opponent.userId] ?? 0}</strong> {opponent.username}
      </span>
    </div>
  )

  if (view.name === 'menu') {
    return (
      <div className="duel">
        <h2>1v1</h2>
        <p className="muted">
          Both of you get the same number. Try as often as you like: whoever writes it correctly first gets the point.
          First to {DUEL_WIN} wins.
        </p>
        <button className="primary" onClick={create}>
          Create a game
        </button>
        <form className="duel-join" onSubmit={join}>
          <label htmlFor="duel-code">or join a friend's game:</label>
          <input
            id="duel-code"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value)}
            placeholder="Code, e.g. K7P2"
            maxLength={6}
            autoCapitalize="characters"
          />
          <button className="primary" disabled={!codeInput.trim()}>
            Join
          </button>
        </form>
        {error && <p className="form-message error">{error}</p>}
      </div>
    )
  }

  if (view.name === 'lobby') {
    return (
      <div className="duel">
        <h2>1v1</h2>
        {isHost ? (
          <>
            <p>Send your friend this code or the link:</p>
            <p className="duel-code">{code}</p>
            <p className="duel-link">
              <code>{code && inviteLink(code)}</code>{' '}
              <button className="link-btn inline" onClick={copyLink}>
                {copied ? 'Copied ✓' : 'Copy link'}
              </button>
            </p>
          </>
        ) : (
          <p>
            Game <strong>{code}</strong>
          </p>
        )}
        <ul className="duel-players">
          {inGame.map((p) => (
            <li key={p.userId}>
              {p.userId === me.id ? `${p.username} (you)` : p.username}
              {p.host && <span className="muted"> · created the game</span>}
            </li>
          ))}
          {inGame.length < 2 && <li className="muted">Waiting for your friend to join…</li>}
        </ul>
        {isHost ? (
          <button className="primary" onClick={start} disabled={inGame.length < 2}>
            Start
          </button>
        ) : (
          host && <p className="muted">Waiting for {host.username} to start…</p>
        )}
        <button className="link-btn back" onClick={() => leave()}>
          Leave game
        </button>
        {error && <p className="form-message error">{error}</p>}
      </div>
    )
  }

  if (code && !isHost && players.length > 2 && !amPlaying) {
    return (
      <div className="duel">
        <h2>1v1</h2>
        <p>That game already has two players.</p>
        <button className="primary" onClick={() => leave()}>
          Back
        </button>
      </div>
    )
  }

  if (opponentLeft) {
    return (
      <div className="duel">
        <h2>1v1</h2>
        {scoreBar}
        <p>Your opponent left the game.</p>
        <button className="primary" onClick={() => leave()}>
          Back
        </button>
      </div>
    )
  }

  if (view.name === 'countdown') {
    return (
      <div className="duel">
        {scoreBar}
        <p className="race-countdown" aria-live="assertive">
          {view.count}
        </p>
      </div>
    )
  }

  if (view.name === 'end') {
    const won = view.winner === me.id
    return (
      <div className="duel">
        {scoreBar}
        <p className="duel-result">{won ? '🏆 Du vandt! You won!' : `${nameOf(view.winner)} won. Næste gang!`}</p>
        {isHost ? (
          <button className="primary" onClick={start} disabled={inGame.length < 2}>
            Play again
          </button>
        ) : (
          <p className="muted">Waiting for {host?.username ?? 'the other player'} to start a new game…</p>
        )}
        <button className="link-btn back" onClick={() => leave()}>
          Leave game
        </button>
      </div>
    )
  }

  // Playing, or showing who got the last number.
  return (
    <div className="duel">
      {scoreBar}
      {item && (
        <>
          <p className="instruction">{numberInstruction(item)}</p>
          <p className="prompt number">
            {item.display}
            {item.label && <span className="sub">{item.label}</span>}
          </p>
        </>
      )}

      {view.name === 'point' && item ? (
        <div className={`duel-point ${view.winner === me.id ? 'won' : view.winner ? 'lost' : ''}`} role="status">
          <strong>
            {view.winner === me.id ? 'Your point!' : view.winner ? `${nameOf(view.winner)} was faster.` : 'Skipped.'}
          </strong>{' '}
          {item.display} = <span lang="da">{item.say}</span>
        </div>
      ) : (
        <>
          <div key={shake} className={shake ? 'shake' : ''}>
            <AnswerInput
              value={input}
              onChange={setInput}
              onSubmit={submit}
              disabled={solved}
              placeholder={item?.kind === 'ordinal' ? 'e.g. femte' : 'e.g. syvogfyrre'}
            />
          </div>
          <p className="muted duel-status" aria-live="polite">
            {solved
              ? '✓ Correct! Waiting for the result…'
              : passed
                ? `You gave up on this one. If ${opponent?.username ?? 'your opponent'} gives up too, it's skipped – you can still try.`
                : 'Not right? Just try again.'}
          </p>
          {!solved && !passed && (
            <button className="link-btn" onClick={pass}>
              Give up on this number
            </button>
          )}
        </>
      )}
    </div>
  )
}
