import type { CheckResult } from '../lib/check'
import { SpeakButton } from './Speak'

interface Props {
  result: CheckResult
  extra?: string
  /** Danish text to offer as audio, so you can hear the correct pronunciation. */
  speakText?: string
}

export function Feedback({ result, extra, speakText }: Props) {
  const title = result.verdict === 'correct' ? 'Rigtigt!' : result.verdict === 'almost' ? 'Næsten!' : 'Ikke helt.'
  return (
    <div className={`feedback ${result.verdict}`} role="status">
      <strong>{title}</strong>
      {result.verdict !== 'correct' && (
        <span>
          {' '}
          Answer: <b lang="da">{result.expected}</b>
        </span>
      )}
      {speakText && <SpeakButton text={speakText} label="Hear it" />}
      {result.hint && <p>{result.hint}</p>}
      {extra && <p className="muted">{extra}</p>}
    </div>
  )
}
