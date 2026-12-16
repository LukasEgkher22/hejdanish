// Usernames, friends and the game leaderboards (one per topic), stored in Supabase (see supabase/schema.sql).
// Everything here needs a signed-in user. Other users only ever see usernames and race times.

import { splitFriends, type FriendLists } from './friends'
import { supabase } from './supabase'

export interface LeaderboardRow {
  userId: string
  username: string
  bestMs: number
  mistakes: number
  rank: number
}

async function currentUserId(): Promise<string> {
  const { data } = await supabase.auth.getSession()
  const id = data.session?.user.id
  if (!id) throw new Error('Please sign in first.')
  return id
}

/** The signed-in user's username, or null if they haven't chosen one yet. */
export async function getMyUsername(): Promise<string | null> {
  const userId = await currentUserId()
  const { data, error } = await supabase.from('profiles').select('username').eq('user_id', userId).maybeSingle()
  if (error) throw error
  return data?.username ?? null
}

/** Chooses or changes the signed-in user's username. */
export async function setMyUsername(username: string): Promise<void> {
  const userId = await currentUserId()
  const { error } = await supabase.from('profiles').upsert({ user_id: userId, username })
  if (error) {
    // 23505: the unique index on lower(username).
    if (error.code === '23505') throw new Error(`The username "${username}" is taken. Try another one.`)
    throw error
  }
}

/** My friends (we both added each other) and the people waiting for me to add them back. */
export async function getFriendLists(): Promise<FriendLists> {
  const userId = await currentUserId()
  const { data, error } = await supabase
    .from('friends')
    .select(
      'user_id, friend_id, adder:profiles!friends_user_id_fkey(username), added:profiles!friends_friend_id_fkey(username)',
    )
    .or(`user_id.eq.${userId},friend_id.eq.${userId}`)
  if (error) throw error
  const profile = (id: unknown, p: unknown) => ({
    userId: id as string,
    username: (p as { username: string } | null)?.username ?? '?',
  })
  const rows = (data ?? []).map((row) => ({
    from: profile(row.user_id, row.adder),
    to: profile(row.friend_id, row.added),
  }))
  return splitFriends(rows, userId)
}

/**
 * Adds someone by username (case doesn't matter). If they already added me we are friends now,
 * otherwise they get a request. Returns their username as they spell it.
 */
export async function addFriend(username: string): Promise<{ username: string; isFriend: boolean }> {
  const userId = await currentUserId()
  const { data: found, error } = await supabase
    .from('profiles')
    .select('user_id, username')
    .ilike('username', username.replace(/[\\%_]/g, (c) => `\\${c}`))
    .maybeSingle()
  if (error) throw error
  if (!found) throw new Error(`Nobody is called "${username}". Check the spelling.`)
  if (found.user_id === userId) throw new Error("That's you!")
  const { error: addError } = await supabase.from('friends').insert({ user_id: userId, friend_id: found.user_id })
  if (addError && addError.code !== '23505') throw addError
  const { data: back, error: backError } = await supabase
    .from('friends')
    .select('user_id')
    .eq('user_id', found.user_id)
    .eq('friend_id', userId)
    .maybeSingle()
  if (backError) throw backError
  return { username: found.username, isFriend: back !== null }
}

/**
 * Ends a friendship or declines a request. Deletes both directions, so a removed friend doesn't
 * come back as a request.
 */
export async function removeFriend(friendId: string): Promise<void> {
  const userId = await currentUserId()
  const { error } = await supabase
    .from('friends')
    .delete()
    .or(`and(user_id.eq.${userId},friend_id.eq.${friendId}),and(user_id.eq.${friendId},friend_id.eq.${userId})`)
  if (error) throw error
}

/**
 * Saves a finished race. The database keeps only the best time per user and topic and refuses
 * impossible times. Returns the best time after this race.
 */
export async function submitRaceTime(topic: string, ms: number, mistakes: number): Promise<number> {
  const { data, error } = await supabase.rpc('submit_race_time', { game_topic: topic, ms: Math.round(ms), wrong: mistakes })
  if (error) throw error
  return data as number
}

const TOP = 50

/**
 * The fastest times: of everyone (top 50), or of the user and their friends. Ties share a rank.
 */
export async function getLeaderboard(topic: string, scope: 'friends' | 'everyone'): Promise<LeaderboardRow[]> {
  let query = supabase
    .from('race_scores')
    .select('user_id, best_ms, mistakes, profile:profiles(username)')
    .eq('topic', topic)
    .order('best_ms', { ascending: true })
    .limit(TOP)
  if (scope === 'friends') {
    const userId = await currentUserId()
    const { friends } = await getFriendLists()
    query = query.in('user_id', [userId, ...friends.map((f) => f.userId)])
  }
  const { data, error } = await query
  if (error) throw error
  let rank = 0
  let previous = -1
  return (data ?? []).map((row, i) => {
    if (row.best_ms !== previous) rank = i + 1
    previous = row.best_ms
    return {
      userId: row.user_id as string,
      username: (row.profile as unknown as { username: string } | null)?.username ?? '?',
      bestMs: row.best_ms as number,
      mistakes: row.mistakes as number,
      rank,
    }
  })
}

/** The user's own best time in a topic and their rank among everyone, or null without a saved race. */
export async function getMyRank(topic: string): Promise<{ bestMs: number; rank: number } | null> {
  const userId = await currentUserId()
  const { data, error } = await supabase
    .from('race_scores')
    .select('best_ms')
    .eq('user_id', userId)
    .eq('topic', topic)
    .maybeSingle()
  if (error) throw error
  if (!data) return null
  const { count, error: countError } = await supabase
    .from('race_scores')
    .select('user_id', { count: 'exact', head: true })
    .eq('topic', topic)
    .lt('best_ms', data.best_ms)
  if (countError) throw countError
  return { bestMs: data.best_ms as number, rank: (count ?? 0) + 1 }
}
