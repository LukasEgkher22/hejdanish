// How dialogues are written in the content, so they can be shown with one row per speaker.
// Stories name the speaker ("Anna: Hej!"); short gap sentences put a dash between the speakers
// ("Er du ny? – Ja, det ___ jeg.").

/** Splits "Anna: Hej!" into speaker and text; null for a sentence that nobody says. */
export function splitSpeaker(line: string): { speaker: string; text: string } | null {
  const match = /^((?:The )?\p{L}+): (.+)$/u.exec(line)
  return match && { speaker: match[1], text: match[2] }
}

/** What each speaker says. A dash inside a sentence ("ikke nogen sofa – jeg skal have en") doesn't count. */
export function splitTurns(text: string): string[] {
  return text.split(/(?<=[.?!]) – /)
}
