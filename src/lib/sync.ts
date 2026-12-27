// Keeps progress in sync with the user's account. Without an account nothing changes: progress
// lives in this browser. After signing in, local and online progress are merged, and every answer
// is uploaded shortly afterwards.

import { useSyncExternalStore } from 'react'
import type { User } from '@supabase/supabase-js'
import { asProgress, clearProgress, mergeProgress, readProgress, writeProgress } from './progress'
import { reloadMarks } from './marks'
import { reloadCards } from './srs'
import { onSave } from './storage'
import { supabase } from './supabase'

export type SyncStatus = 'signed-out' | 'syncing' | 'synced' | 'error'

interface SyncState {
  user: User | null
  status: SyncStatus
  error?: string
  /** True after following a password reset link: the user should choose a new password. */
  recovering?: boolean
}

let state: SyncState = { user: null, status: 'signed-out' }
const listeners = new Set<() => void>()

function setState(next: Partial<SyncState>) {
  state = { ...state, ...next }
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** The signed-in user and the sync status, for React components. */
export function useSync(): SyncState {
  return useSyncExternalStore(subscribe, () => state)
}

async function upload(userId: string) {
  const { error } = await supabase
    .from('progress')
    .upsert({ user_id: userId, data: readProgress(), updated_at: new Date().toISOString() })
  if (error) throw error
}

/** Downloads the account's progress, merges it with this browser's and uploads the result. */
async function pullAndMerge(user: User) {
  setState({ user, status: 'syncing', error: undefined })
  try {
    const { data, error } = await supabase.from('progress').select('data').eq('user_id', user.id).maybeSingle()
    if (error) throw error
    const merged = mergeProgress(readProgress(), asProgress(data?.data))
    writeProgress(merged)
    reloadCards()
    reloadMarks()
    await upload(user.id)
    setState({ status: 'synced' })
  } catch (e) {
    setState({ status: 'error', error: e instanceof Error ? e.message : String(e) })
  }
}

let timer: ReturnType<typeof setTimeout> | undefined

/** Uploads a moment after the last change, so a burst of answers becomes one request. */
function scheduleUpload() {
  const user = state.user
  if (!user) return
  clearTimeout(timer)
  timer = setTimeout(async () => {
    setState({ status: 'syncing' })
    try {
      await upload(user.id)
      setState({ status: 'synced', error: undefined })
    } catch (e) {
      setState({ status: 'error', error: e instanceof Error ? e.message : String(e) })
    }
  }, 1500)
}

let started = false

/** Starts listening for sign-in/out and for changes to progress. Call once at startup. */
export function startSync() {
  if (started) return
  started = true
  onSave(scheduleUpload)
  supabase.auth.onAuthStateChange((event, session) => {
    const user = session?.user ?? null
    if (!user) {
      setState({ user: null, status: 'signed-out', error: undefined, recovering: false })
      return
    }
    if (event === 'PASSWORD_RECOVERY') setState({ recovering: true })
    if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') {
      // Supabase advises against awaiting its own calls inside this callback.
      setTimeout(() => void pullAndMerge(user), 0)
    } else {
      setState({ user })
    }
  })
}

/**
 * Accounts use a username instead of an email address. Supabase needs an email, so the username is
 * turned into an address on a domain that can never receive mail (.invalid is reserved for that).
 * Nobody sees it; the username is also the name on leaderboards and in 1v1.
 */
const USERNAME_DOMAIN = 'users.hejdanish.invalid'

export function usernameEmail(username: string): string {
  return `${username.trim().toLowerCase()}@${USERNAME_DOMAIN}`
}

/** The name to show for a signed-in user: their username, or the email of an older account. */
export function displayName(user: User): string {
  const name = user.user_metadata?.username
  return typeof name === 'string' && name ? name : (user.email ?? '')
}

/** Whether the account was made with a username (and so has no email to reset the password with). */
export function hasUsernameLogin(user: User): boolean {
  return !!user.email?.endsWith(`@${USERNAME_DOMAIN}`)
}

/**
 * Creates an account with a username. The database makes the matching profile (see
 * supabase/schema.sql), and refuses the sign-up if the username is taken in any spelling.
 */
export async function signUp(username: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signUp({
    email: usernameEmail(username),
    password,
    options: { data: { username: username.trim() } },
  })
  if (!error) return
  // "User already registered", or the database refused the profile (the name exists in other case).
  if (/already registered|database error/i.test(error.message)) {
    throw new Error(`The username "${username.trim()}" is taken. Try another one.`)
  }
  throw error
}

/** Signs in with a username, or with the email address of an account made before usernames. */
export async function signIn(usernameOrEmail: string, password: string): Promise<void> {
  const name = usernameOrEmail.trim()
  const email = name.includes('@') ? name : usernameEmail(name)
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (!error) return
  if (/invalid login credentials/i.test(error.message)) throw new Error('Wrong username or password.')
  throw error
}

/**
 * Signs out. Once the progress is safely uploaded it is removed from this browser, so the next
 * person on this computer starts fresh. If the upload fails, it stays here.
 */
export async function signOut(): Promise<void> {
  clearTimeout(timer)
  let uploaded = false
  if (state.user) uploaded = await upload(state.user.id).then(() => true, () => false)
  await supabase.auth.signOut()
  if (uploaded) {
    clearProgress()
    reloadCards()
    reloadMarks()
    setState({}) // re-render with the cleared progress
  }
}

/** Deletes the account and its online progress. Progress in this browser is kept. */
export async function deleteAccount(): Promise<void> {
  const { error } = await supabase.rpc('delete_my_account')
  if (error) throw error
  await supabase.auth.signOut()
}

/** Sends an email with a link to set a new password. */
export async function resetPassword(email: string): Promise<void> {
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.href.split('#')[0] })
  if (error) throw error
}

/** After following the reset link, Supabase signs the user in; this sets the new password. */
export async function setNewPassword(password: string): Promise<void> {
  const { error } = await supabase.auth.updateUser({ password })
  if (error) throw error
  setState({ recovering: false })
}
