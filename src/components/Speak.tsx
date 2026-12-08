import { canSpeak, speak } from '../lib/speech'

export function SpeakButton({ text, label = 'Listen' }: { text: string; label?: string }) {
  if (!canSpeak()) return null
  return (
    <button type="button" className="icon-btn" onClick={() => speak(text)} aria-label={`${label}: ${text}`} title={label}>
      🔊
    </button>
  )
}
