import { useCallback, useEffect, useState } from 'react'
import { getMyUsername, listFriends, type Profile } from '../lib/social'
import { Friends, UsernameForm } from './GameRace'

/** Friends on the account page: see, add and remove them. Needs a username (older email accounts choose one here). */
export function AccountFriends() {
  const [username, setUsername] = useState<string | null | undefined>(undefined)
  const [friends, setFriends] = useState<Profile[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    try {
      const name = await getMyUsername()
      setUsername(name)
      setFriends(name ? await listFriends() : [])
      setError(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
  }, [])

  useEffect(() => {
    let cancelled = false
    Promise.resolve().then(() => {
      if (!cancelled) void load()
    })
    return () => {
      cancelled = true
    }
  }, [load])

  return (
    <div className="account-friends">
      <h3>Friends</h3>
      {error && <p className="form-message error">{error}</p>}
      {username === undefined && !error && <p className="muted">Loading…</p>}
      {username === null && (
        <UsernameForm intro="Choose a username to add friends and play games." onSaved={() => void load()} />
      )}
      {username && friends && (
        <>
          <p className="muted">
            Your friends show up on the Friends leaderboards in 🎮 Games. Send them your username: <strong>{username}</strong>
          </p>
          <Friends friends={friends} onChange={() => void load()} open />
        </>
      )}
    </div>
  )
}
