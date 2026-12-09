import { useEffect, useRef, useState, type FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import { useSync } from '../lib/sync'

interface Turn {
  role: 'user' | 'assistant'
  content: string
}

const EXAMPLES = ['Hvornår bruger man "i" og "på"?', 'What is the past tense of "gå"?', 'Er det "en" eller "et" hus?']

/** Shows *Danish example* parts in italics, everything else as plain text. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*\n]+\*)/g).map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
          <i key={i} lang="da">
            {part.slice(1, -1)}
          </i>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  )
}

/**
 * A small chat for quick questions about Danish. Answers come from Google Gemini through the Supabase
 * Edge Function "ask", which keeps the API key on the server; it needs a signed-in user.
 */
export function Helper({ context, onSignIn }: { context?: string; onSignIn: () => void }) {
  const { user } = useSync()
  const [open, setOpen] = useState(false)
  const [turns, setTurns] = useState<Turn[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [turns, busy])

  const ask = async (question: string) => {
    const q = question.trim()
    if (!q || busy) return
    const next: Turn[] = [...turns, { role: 'user', content: q }]
    setTurns(next)
    setInput('')
    setError(null)
    setBusy(true)
    try {
      // The function gives up on Gemini after 25 s; this is the backstop if the request itself hangs.
      const { data, error: fnError } = await supabase.functions.invoke('ask', { body: { messages: next, context }, timeout: 40_000 })
      if (fnError) {
        // Error responses from the function carry a readable message in their JSON body.
        let message = 'The helper could not answer right now. Please try again.'
        try {
          const body = await (fnError as { context?: Response }).context?.json()
          if (body?.error) message = body.error
        } catch {
          /* keep the generic message */
        }
        throw new Error(message)
      }
      setTurns([...next, { role: 'assistant', content: data.answer as string }])
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setBusy(false)
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    void ask(input)
  }

  if (!open) {
    return (
      <button className="helper-fab" onClick={() => setOpen(true)} aria-label="Ask a question about Danish">
        💬 Spørg
      </button>
    )
  }

  return (
    <aside className="helper" aria-label="Danish helper">
      <header className="helper-head">
        <strong>Spørg om dansk</strong>
        <button className="link-btn" onClick={() => setOpen(false)} aria-label="Close">
          ✕
        </button>
      </header>

      {!user ? (
        <div className="helper-body">
          <p>Ask quick questions about Danish words and grammar. The helper needs an account, so sign in first.</p>
          <button
            className="primary"
            onClick={() => {
              setOpen(false)
              onSignIn()
            }}
          >
            Sign in
          </button>
        </div>
      ) : (
        <>
          <div className="helper-body" ref={listRef}>
            {turns.length === 0 && (
              <>
                <p className="muted">Ask anything about Danish – grammar, a word, how to say something. For example:</p>
                <div className="helper-examples">
                  {EXAMPLES.map((ex) => (
                    <button key={ex} onClick={() => void ask(ex)}>
                      {ex}
                    </button>
                  ))}
                </div>
              </>
            )}
            {turns.map((t, i) => (
              <p key={i} className={`bubble ${t.role}`}>
                {t.role === 'assistant' ? <Rich text={t.content} /> : t.content}
              </p>
            ))}
            {busy && <p className="bubble assistant muted">…</p>}
            {error && <p className="bubble error">{error}</p>}
          </div>
          <form className="helper-input" onSubmit={submit}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Your question"
              maxLength={1200}
              lang="da"
              autoFocus
            />
            <button className="primary" disabled={busy || !input.trim()}>
              Send
            </button>
          </form>
          <p className="helper-note muted">Answers are written by AI (Google Gemini) and can be wrong – check with your teacher when it matters. Questions are sent to Google, so don't write personal details.</p>
        </>
      )}
    </aside>
  )
}
