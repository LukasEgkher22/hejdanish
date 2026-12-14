import { useState, type FormEvent } from 'react'
import { isValidUsername } from '../lib/race'
import { AccountFriends } from './AccountFriends'
import {
  deleteAccount,
  displayName,
  hasUsernameLogin,
  resetPassword,
  setNewPassword,
  signIn,
  signOut,
  signUp,
  useSync,
} from '../lib/sync'

type Mode = 'sign-in' | 'sign-up' | 'forgot'

/** Sign up / sign in to sync progress across devices. The app works the same without an account. */
export function Account({ onExit }: { onExit: () => void }) {
  const { user, status, error, recovering } = useSync()
  const [mode, setMode] = useState<Mode>('sign-in')
  // A username, or for older accounts (and password resets) an email address.
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)

  const run = async (action: () => Promise<string | void>) => {
    setBusy(true)
    setMessage(null)
    try {
      const text = await action()
      if (text) setMessage({ kind: 'ok', text })
    } catch (e) {
      setMessage({ kind: 'error', text: e instanceof Error ? e.message : String(e) })
    } finally {
      setBusy(false)
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (mode === 'sign-up') {
      if (!isValidUsername(name.trim())) {
        setMessage({ kind: 'error', text: 'Use 3–20 letters (a–z), digits or _, without spaces or æ/ø/å.' })
        return
      }
      void run(() => signUp(name, password))
    } else if (mode === 'sign-in') {
      void run(() => signIn(name, password))
    } else {
      void run(async () => {
        await resetPassword(name.trim())
        return 'If there is an account for this address, you will get an email with a link to choose a new password.'
      })
    }
  }

  if (user && recovering) {
    return (
      <section className="card account">
        <h2>Choose a new password</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            void run(async () => {
              await setNewPassword(password)
              return 'Your password has been changed.'
            })
          }}
        >
          <label>
            New password
            <input type="password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
          </label>
          <button className="primary" disabled={busy}>
            Save password
          </button>
        </form>
        {message && <p className={`form-message ${message.kind}`}>{message.text}</p>}
      </section>
    )
  }

  if (user) {
    return (
      <section className="card account">
        <h2>Your account</h2>
        <p>
          Signed in as <b>{displayName(user)}</b>.
        </p>
        <p className="muted">
          {status === 'syncing' && 'Syncing your progress…'}
          {status === 'synced' && '✓ Your progress is saved to your account and syncs across your devices.'}
          {status === 'error' && `Could not sync right now (${error}). Your progress is still saved in this browser.`}
        </p>
        <div className="row">
          <button onClick={() => void run(signOut)} disabled={busy}>
            Sign out
          </button>
          <button className="link-btn" onClick={onExit}>
            Back to learning
          </button>
        </div>
        <AccountFriends />
        <details className="tip">
          <summary>Change password</summary>
          {hasUsernameLogin(user) && (
            <p>There is no email address behind your account, so write your password down somewhere safe.</p>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              void run(async () => {
                await setNewPassword(password)
                setPassword('')
                return 'Your password has been changed.'
              })
            }}
          >
            <label>
              New password
              <input type="password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
              <small className="muted">At least 8 characters.</small>
            </label>
            <button disabled={busy}>Save new password</button>
          </form>
        </details>
        <details className="tip">
          <summary>Delete my account</summary>
          <p>This deletes your account and the progress saved online. Progress in this browser stays.</p>
          <button
            className="danger"
            disabled={busy}
            onClick={() => {
              if (window.confirm('Delete your account and your online progress? This cannot be undone.')) void run(deleteAccount)
            }}
          >
            Delete my account
          </button>
        </details>
        {message && <p className={`form-message ${message.kind}`}>{message.text}</p>}
        <Privacy />
      </section>
    )
  }

  return (
    <section className="card account">
      <h2>{mode === 'sign-up' ? 'Create an account' : mode === 'forgot' ? 'Forgot your password?' : 'Sign in'}</h2>
      <p className="muted">
        An account is optional. It saves your progress online, so you can continue on another device. Your progress
        so far in this browser is kept and added to your account.
      </p>
      {mode === 'forgot' && (
        <p>
          Accounts made with a username have no email address, so their password can't be reset: if you've forgotten
          it, create a new account. Older accounts made with an email address can get a reset link here.
        </p>
      )}
      <form onSubmit={submit}>
        {mode === 'forgot' ? (
          <label>
            Email
            <input type="email" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="email" />
          </label>
        ) : (
          <label>
            Username
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={mode === 'sign-up' ? 20 : 254}
            />
            {mode === 'sign-up' ? (
              <small className="muted">
                3–20 letters, digits or _. Other players see it on leaderboards and in 1v1.
              </small>
            ) : (
              <small className="muted">Made your account with an email address? Sign in with that instead.</small>
            )}
          </label>
        )}
        {mode !== 'forgot' && (
          <label>
            Password
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'sign-up' ? 'new-password' : 'current-password'}
            />
            {mode === 'sign-up' && (
              <small className="muted">At least 8 characters. There is no email to reset it with, so keep it safe.</small>
            )}
          </label>
        )}
        <button className="primary" disabled={busy}>
          {mode === 'sign-up' ? 'Create account' : mode === 'forgot' ? 'Send reset link' : 'Sign in'}
        </button>
      </form>
      {message && <p className={`form-message ${message.kind}`}>{message.text}</p>}
      <p className="switch">
        {mode === 'sign-in' ? (
          <>
            New here?{' '}
            <button className="link-btn" onClick={() => setMode('sign-up')}>
              Create an account
            </button>{' '}
            ·{' '}
            <button className="link-btn" onClick={() => setMode('forgot')}>
              Forgot password?
            </button>
          </>
        ) : (
          <>
            Already have an account?{' '}
            <button className="link-btn" onClick={() => setMode('sign-in')}>
              Sign in
            </button>
          </>
        )}
      </p>
      <Privacy />
    </section>
  )
}

function Privacy() {
  return (
    <details className="tip">
      <summary>What is stored?</summary>
      <p>
        Only your username, your password (encrypted, we cannot read it) and your learning progress: which words you
        have practised, when they are due again, and your streak and number of answers. No email address is needed
        (older accounts made with one keep it, and it is never shown). Data is stored with Supabase in the EU. You can
        delete your account and everything in it at any time on this page.
      </p>
      <p>
        Your username and your best game times are shown to other signed-in players on the leaderboards and in 1v1,
        and your friends list is saved.
      </p>
      <p>
        If you use the helper (💬 Spørg), your questions are sent to Google Gemini to be answered, and Google may use
        them to improve its models. Only the question and the unit you are on are sent, not your username.
      </p>
    </details>
  )
}
