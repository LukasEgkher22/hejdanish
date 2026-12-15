import { useState } from 'react'
import { UNITS } from './data/units'
import { Account } from './components/Account'
import { Games } from './components/Games'
import { Helper } from './components/Helper'
import { Home } from './components/Home'
import { Learn } from './components/Learn'
import { NumbersTrainer } from './components/NumbersTrainer'
import { Practice } from './components/Practice'
import { Review } from './components/Review'
import { UnitView } from './components/UnitView'
import { VerbTrainer } from './components/VerbTrainer'
import { parseDuelCode } from './lib/duel'
import { displayName, useSync } from './lib/sync'

/** A 1v1 invite link (?duel=K7P2) opens the games with that game. Read once, then removed from the address. */
function takeDuelCode(): string | undefined {
  const params = new URLSearchParams(location.search)
  const code = parseDuelCode(params.get('duel') ?? '')
  if (params.has('duel')) {
    params.delete('duel')
    const rest = params.toString()
    history.replaceState(null, '', location.pathname + (rest ? `?${rest}` : '') + location.hash)
  }
  return code ?? undefined
}

const DUEL_CODE = takeDuelCode()

type Screen =
  | { name: 'home' }
  | { name: 'unit'; unitId: string }
  | { name: 'learn'; unitId: string }
  | { name: 'practice'; unitId: string }
  | { name: 'review' }
  | { name: 'numbers' }
  | { name: 'games' }
  | { name: 'verbs' }
  | { name: 'account' }

export default function App() {
  const [chosenScreen, setScreen] = useState<Screen>(DUEL_CODE ? { name: 'games' } : { name: 'home' })
  const home = () => setScreen({ name: 'home' })
  // Subscribing re-renders the app when progress arrives from the account.
  const { user, status, recovering } = useSync()
  // After following a password reset link, go straight to choosing a new password.
  const screen: Screen = recovering ? { name: 'account' } : chosenScreen
  const unit = 'unitId' in screen ? UNITS.find((u) => u.id === screen.unitId) : undefined

  return (
    <div className="app">
      <header className="topbar">
        <button className="logo" onClick={home} aria-label="Home">
          Hej<span>Danish</span>
        </button>
        <button className="account-btn" onClick={() => setScreen({ name: 'account' })}>
          {user ? `${status === 'error' ? '⚠️' : status === 'syncing' ? '⟳' : '✓'} ${displayName(user)}` : 'Sign in'}
        </button>
      </header>

      <main>
        {screen.name === 'home' && (
          <Home
            onOpenUnit={(unitId) => setScreen({ name: 'unit', unitId })}
            onReview={() => setScreen({ name: 'review' })}
            onNumbers={() => setScreen({ name: 'numbers' })}
            onVerbs={() => setScreen({ name: 'verbs' })}
            onGames={() => setScreen({ name: 'games' })}
          />
        )}
        {screen.name === 'unit' && unit && (
          <UnitView
            unit={unit}
            onBack={home}
            onLearn={() => setScreen({ name: 'learn', unitId: unit.id })}
            onPractice={() => setScreen({ name: 'practice', unitId: unit.id })}
          />
        )}
        {screen.name === 'learn' && unit && (
          <Learn
            unit={unit}
            onPractice={() => setScreen({ name: 'practice', unitId: unit.id })}
            onExit={() => setScreen({ name: 'unit', unitId: unit.id })}
          />
        )}
        {screen.name === 'practice' && unit && (
          <Practice unit={unit} onExit={() => setScreen({ name: 'unit', unitId: unit.id })} />
        )}
        {screen.name === 'review' && <Review onExit={home} />}
        {screen.name === 'numbers' && <NumbersTrainer onExit={home} onGames={() => setScreen({ name: 'games' })} />}
        {screen.name === 'games' && <Games onExit={home} joinCode={DUEL_CODE} />}
        {screen.name === 'verbs' && <VerbTrainer onExit={home} />}
        {screen.name === 'account' && <Account onExit={home} />}
      </main>

      <Helper
        context={unit ? `${unit.title} (${unit.titleEn}) – ${unit.grammar.title}` : screen.name === 'verbs' ? 'the verb trainer' : screen.name === 'numbers' ? 'the numbers trainer' : undefined}
        onSignIn={() => setScreen({ name: 'account' })}
      />

      <footer className="muted">
        Practice a little every day ·{' '}
        {user ? 'progress syncs with your account' : 'progress is saved in this browser, sign in to sync it'}
      </footer>
    </div>
  )
}
