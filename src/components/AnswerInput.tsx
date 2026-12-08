import { useEffect, useRef } from 'react'

interface Props {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  disabled?: boolean
  placeholder?: string
  inputMode?: 'text' | 'numeric'
}

const SPECIAL = ['æ', 'ø', 'å']

/** Text field with æ/ø/å buttons for keyboards without Danish letters. */
export function AnswerInput({ value, onChange, onSubmit, disabled, placeholder, inputMode = 'text' }: Props) {
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!disabled) ref.current?.focus()
  }, [disabled])

  const insert = (letter: string) => {
    const input = ref.current
    if (!input) return
    const start = input.selectionStart ?? value.length
    const end = input.selectionEnd ?? value.length
    onChange(value.slice(0, start) + letter + value.slice(end))
    requestAnimationFrame(() => {
      input.focus()
      input.setSelectionRange(start + 1, start + 1)
    })
  }

  return (
    <form
      className="answer"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      <input
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder ?? 'Type your answer'}
        inputMode={inputMode}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        lang="da"
      />
      {inputMode === 'text' && (
        <div className="letters">
          {SPECIAL.map((l) => (
            <button key={l} type="button" onClick={() => insert(l)} disabled={disabled}>
              {l}
            </button>
          ))}
        </div>
      )}
    </form>
  )
}
