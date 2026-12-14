import type { GameItem } from '../lib/games'

/** The question of a game: instruction, prompt and the small help under it. */
export function GamePrompt({ item }: { item: GameItem }) {
  return (
    <>
      <p className="instruction">{item.instruction}</p>
      <p className={`prompt ${item.big ? 'number' : 'game-prompt'}`} lang={item.danishPrompt ? 'da' : 'en'}>
        {item.prompt}
        {item.sub && <span className="sub">{item.sub}</span>}
      </p>
    </>
  )
}
