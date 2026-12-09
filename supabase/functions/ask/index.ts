// Edge Function "ask": the in-app Danish helper. The browser sends the question (and the unit the
// learner is working on); this function adds the tutor instructions, calls the Claude API with the
// secret key stored in Supabase, and returns the answer. The key never reaches the website.
//
// Only signed-in users can call it (Supabase checks the JWT before this code runs). Every user may ask
// DAILY_LIMIT questions a day, and all users together GLOBAL_DAILY_LIMIT, counted in the table
// public.chat_usage (see supabase/schema.sql). At about $0.0003 per question with Haiku, the global
// limit keeps the helper at roughly 10 cents a day at most.
//
// Deploy:   supabase functions deploy ask
// Secret:   supabase secrets set ANTHROPIC_API_KEY=sk-ant-...

import { createClient } from 'npm:@supabase/supabase-js@2'

const MODEL = 'claude-haiku-5-5'
const ANTHROPIC_VERSION = '2026-10-21'
/** Questions per user per day. */
const DAILY_LIMIT = 20
/** Questions per day for all users together: a hard ceiling on what the helper can cost per day. */
const GLOBAL_DAILY_LIMIT = 300
const MAX_TURNS = 10
const MAX_CHARS = 1200

const SYSTEM = `You are the friendly Danish helper inside HejDanish, a web app for adult beginners (A1–A2) who learn Danish with the course book "Danish to Go".
- Answer short questions about Danish: grammar, words, pronunciation, spelling, en/et, word order, and how to say something.
- Keep answers short (usually 2–6 sentences). Explain in simple English, unless the learner writes in Danish or asks for Danish; then answer in easy Danish.
- Always give one or two short Danish example sentences, marked with *asterisks*, with an English translation.
- If the learner's own Danish has a mistake, show the corrected sentence and explain the one most important fix.
- If you are unsure (for example about a rare word or a regional use), say so instead of guessing.
- Stay on learning Danish and life in Denmark. For anything else, say kindly that you can only help with Danish.`

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })
}

interface Turn {
  role: 'user' | 'assistant'
  content: string
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return json({ error: 'Use POST.' }, 405)

  const apiKey = Deno.env.get('ANTHROPIC_API_KEY')
  if (!apiKey) return json({ error: 'The helper is not set up yet (missing ANTHROPIC_API_KEY).' }, 500)

  // Who is asking? The JWT was already verified by Supabase; this reads the user behind it.
  const url = Deno.env.get('SUPABASE_URL')!
  const userClient = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, {
    global: { headers: { Authorization: req.headers.get('Authorization') ?? '' } },
  })
  const { data: userData } = await userClient.auth.getUser()
  const user = userData.user
  if (!user) return json({ error: 'Please sign in to use the helper.' }, 401)

  let body: { messages?: Turn[]; context?: string }
  try {
    body = await req.json()
  } catch {
    return json({ error: 'Invalid request.' }, 400)
  }
  const messages = (body.messages ?? [])
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
  if (!messages.length || messages[messages.length - 1].role !== 'user') return json({ error: 'Ask a question first.' }, 400)
  // The API wants the conversation to start with the user.
  while (messages[0].role !== 'user') messages.shift()

  // Daily limit per user. The table is only reachable with the service role key, so users can't reset it.
  const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const today = new Date().toISOString().slice(0, 10)
  const { data: usage } = await admin.from('chat_usage').select('count').eq('user_id', user.id).eq('day', today).maybeSingle()
  const used = usage?.count ?? 0
  if (used >= DAILY_LIMIT) {
    return json({ error: `That's ${DAILY_LIMIT} questions today – the helper is back tomorrow. Vi ses i morgen!` }, 429)
  }
  const { data: allToday } = await admin.from('chat_usage').select('count').eq('day', today)
  const usedByAll = (allToday ?? []).reduce((sum: number, row: { count: number }) => sum + row.count, 0)
  if (usedByAll >= GLOBAL_DAILY_LIMIT) {
    return json({ error: 'The helper has answered all the questions it can for today. It is back tomorrow – vi ses i morgen!' }, 429)
  }
  await admin.from('chat_usage').upsert({ user_id: user.id, day: today, count: used + 1 })

  const context = typeof body.context === 'string' && body.context.trim() ? `\n\nThe learner is currently working on: ${body.context.slice(0, 600)}` : ''

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': apiKey, 'anthropic-version': ANTHROPIC_VERSION, 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODEL, max_tokens: 600, system: SYSTEM + context, messages, metadata: { user_id: user.id } }),
  })
  if (!res.ok) {
    console.error('Claude API error', res.status, await res.text())
    return json({ error: 'The helper could not answer right now. Please try again in a moment.' }, 502)
  }
  const data = await res.json()
  const answer = (data.content ?? [])
    .filter((b: { type: string }) => b.type === 'text')
    .map((b: { text: string }) => b.text)
    .join('\n')
    .trim()
  return json({ answer, remaining: DAILY_LIMIT - used - 1 })
})
