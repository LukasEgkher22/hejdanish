import type { CheckResult } from '../lib/check'
import { AnswerDiff } from './AnswerDiff'
import { SpeakButton } from './Speak'

interface Props {
  result: CheckResult
  extra?: string
  /** Danish text to offer as audio, so you can hear the correct pronunciation. */
  speakText?: string
  /** What the learner typed: a wrong answer is shown with the differing letters marked. */
  given?: string
}

export function Feedback({ result, extra, speakText, given }: Props) {
  if (result.withHint) {
    return (
      <div className="feedback almost" role="status">
        <strong>Right, with a hint.</strong> <b lang="da">{result.expected}</b>
        {speakText && <SpeakButton text={speakText} label="Hear it" />}
        {result.hint && <p>{result.hint}</p>}
        {extra && <p className="muted">{extra}</p>}
      </div>
    )
  }
  const title = result.verdict === 'correct' ? 'Rigtigt!' : result.verdict === 'almost' ? 'Næsten!' : 'Ikke helt.'
  return (
    <div className={`feedback ${result.verdict}`} role="status">
      <strong>{title}</strong>
      {result.verdict !== 'correct' && given?.trim() ? (
        <AnswerDiff given={given} accepted={[result.expected]} />
      ) : result.verdict !== 'correct' && (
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
