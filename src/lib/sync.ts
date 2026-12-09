// Keeps progress in sync with the user's account. Without an account nothing changes: progress
// lives in this browser. After signing in, local and online progress are merged, and every answer
// is uploaded shortly afterwards.

import { useSyncExternalStore } from 'react'
import type { User } from '@supabase/supabase-js'
import { asProgress, clearProgress, mergeProgress, readProgress, writeProgress } from './progress'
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

export async function signUp(email: string, password: string): Promise<{ needsConfirmation: boolean }> {
  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) throw error
  return { needsConfirmation: !data.session }
}

export async function signIn(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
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
