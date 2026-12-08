import { useState } from 'react'
import { UNITS } from './data/units'
import { Home } from './components/Home'
import { NumbersTrainer } from './components/NumbersTrainer'
import { Practice } from './components/Practice'
import { Review } from './components/Review'
import { UnitView } from './components/UnitView'

type Screen =
  | { name: 'home' }
  | { name: 'unit'; unitId: string }
  | { name: 'practice'; unitId: string }
  | { name: 'review' }
  | { name: 'numbers' }

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const home = () => setScreen({ name: 'home' })
  const unit = 'unitId' in screen ? UNITS.find((u) => u.id === screen.unitId) : undefined

  return (
    <div className="app">
      <header className="topbar">
        <button className="logo" onClick={home} aria-label="Home">
          Hej<span>Danish</span>
        </button>
      </header>

      <main>
        {screen.name === 'home' && (
          <Home
            onOpenUnit={(unitId) => setScreen({ name: 'unit', unitId })}
            onReview={() => setScreen({ name: 'review' })}
            onNumbers={() => setScreen({ name: 'numbers' })}
          />
        )}
        {screen.name === 'unit' && unit && (
          <UnitView
            unit={unit}
            onBack={home}
            onPractice={() => setScreen({ name: 'practice', unitId: unit.id })}
          />
        )}
        {screen.name === 'practice' && unit && (
          <Practice unit={unit} onExit={() => setScreen({ name: 'unit', unitId: unit.id })} />
        )}
        {screen.name === 'review' && <Review onExit={home} />}
        {screen.name === 'numbers' && <NumbersTrainer onExit={home} />}
      </main>

      <footer className="muted">Practice a little every day · progress is saved in this browser</footer>
    </div>
  )
}
