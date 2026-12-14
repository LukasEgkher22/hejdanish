import { markDifferences, type Segment } from '../lib/check'

/** Shows a wrong answer next to the right one, with the letters that differ marked on both sides. */
export function AnswerDiff({ given, accepted }: { given: string; accepted: string[] }) {
  if (!given.trim()) return null
  const diff = markDifferences(given, accepted)
  return (
    <span className="answer-diff">
      <span className="diff-line">
        <span className="diff-label">You wrote</span> <Marked segments={diff.given} kind="wrong" />
      </span>
      <span className="diff-line">
        <span className="diff-label">Right</span> <Marked segments={diff.expected} kind="missing" />
      </span>
    </span>
  )
}

function Marked({ segments, kind }: { segments: Segment[]; kind: 'wrong' | 'missing' }) {
  return (
    <span lang="da" className="diff-text">
      {segments.map((s, i) =>
        s.differs ? (
          <mark key={i} className={`diff-${kind}`}>
            {s.text}
          </mark>
        ) : (
          <span key={i}>{s.text}</span>
        ),
      )}
    </span>
  )
}
