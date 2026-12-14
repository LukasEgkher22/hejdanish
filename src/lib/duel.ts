// 1v1 numbers duel. Two players get the same number at the same time and may try as often as they
// like; whoever writes it correctly first gets the point. First to DUEL_WIN points wins.
//
// The players talk through a Supabase Realtime channel (broadcast messages, no database). The player
// who created the game is the referee: only their browser decides who was first and sends the next
// number, so both players always see the same game.

import type { NumberItem } from './numberExercises'
import { makeItem } from './numberRanges'

/** Points needed to win. */
export const DUEL_WIN = 5

/** No 0/O or 1/I, so codes are easy to read out loud. */
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
const CODE_LENGTH = 4

export function newDuelCode(): string {
  return Array.from({ length: CODE_LENGTH }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('')
}

/** "k7p2 " → "K7P2"; null if it can't be a game code. */
export function parseDuelCode(text: string): string | null {
  const code = text.toUpperCase().replace(/[^A-Z0-9]/g, '')
  return code.length === CODE_LENGTH && [...code].every((c) => CODE_CHARS.includes(c)) ? code : null
}

/** A number as sent between the players; both build the same exercise from it. */
export interface DuelNumber {
  value: number
  kind: NumberItem['kind']
}

export function duelNumber(item: NumberItem): DuelNumber {
  return { value: item.value, kind: item.kind }
}

export function duelItem(n: DuelNumber): NumberItem {
  return makeItem(n.value, n.kind === 'number' ? 'cardinal' : n.kind)
}

export type Scores = Record<string, number>

export type DuelMessage =
  /** Referee: the game starts after a 3-2-1. */
  | { t: 'countdown' }
  /** Referee: the next number. */
  | { t: 'round'; round: number; number: DuelNumber; scores: Scores }
  /** Referee: who got the number (null: both gave up). */
  | { t: 'point'; round: number; winner: string | null; scores: Scores }
  /** Referee: the game is over. */
  | { t: 'end'; winner: string; scores: Scores }
  /** Player: I wrote it correctly. */
  | { t: 'solved'; round: number; userId: string }
  /** Player: I give up on this number. */
  | { t: 'pass'; round: number; userId: string }

/** The referee's bookkeeping. Pure, so it can be tested without a network. */
export class Referee {
  readonly players: string[]
  scores: Scores
  round = 0
  private open = false
  private passed = new Set<string>()

  constructor(players: string[]) {
    this.players = players
    this.scores = Object.fromEntries(players.map((p) => [p, 0]))
  }

  /** Starts the next round with this number. */
  nextRound(number: DuelNumber): DuelMessage {
    this.round += 1
    this.open = true
    this.passed.clear()
    return { t: 'round', round: this.round, number, scores: { ...this.scores } }
  }

  /**
   * Handles a player's message. Returns the point to announce when the round is decided: by the
   * first correct answer, or when every player gave up. Late or repeated messages are ignored.
   */
  handle(msg: DuelMessage): DuelMessage | null {
    if ((msg.t !== 'solved' && msg.t !== 'pass') || !this.open || msg.round !== this.round) return null
    if (!this.players.includes(msg.userId)) return null
    if (msg.t === 'solved') {
      this.open = false
      this.scores[msg.userId] += 1
      return { t: 'point', round: this.round, winner: msg.userId, scores: { ...this.scores } }
    }
    this.passed.add(msg.userId)
    if (this.passed.size < this.players.length) return null
    this.open = false
    return { t: 'point', round: this.round, winner: null, scores: { ...this.scores } }
  }

  /** The end of the game once someone has enough points, otherwise null. */
  finish(): DuelMessage | null {
    const winner = this.players.find((p) => this.scores[p] >= DUEL_WIN)
    return winner ? { t: 'end', winner, scores: { ...this.scores } } : null
  }
}
