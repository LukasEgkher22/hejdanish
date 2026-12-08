// Reads Danish text aloud with the browser's built-in speech synthesis.

let danishVoice: SpeechSynthesisVoice | null = null

function pickVoice(): SpeechSynthesisVoice | null {
  if (!('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices()
  return voices.find((v) => v.lang === 'da-DK') ?? voices.find((v) => v.lang.startsWith('da')) ?? null
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  danishVoice = pickVoice()
  window.speechSynthesis.onvoiceschanged = () => {
    danishVoice = pickVoice()
  }
}

export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

/** True if the device has a real Danish voice (otherwise the default voice is used). */
export function hasDanishVoice(): boolean {
  return danishVoice !== null
}

export function speak(text: string, rate = 0.9): void {
  if (!canSpeak()) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'da-DK'
  utterance.rate = rate
  if (danishVoice) utterance.voice = danishVoice
  window.speechSynthesis.speak(utterance)
}
