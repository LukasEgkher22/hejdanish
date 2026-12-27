# Hej Danish 🇩🇰

A smart Danish trainer for beginners (A1–A2). It mixes short daily exercises with spaced repetition, so the words you struggle with come back more often and the ones you know well get out of the way.

I built it because I'm learning Danish myself and wanted something that checks my answers properly, including the tricky parts like Danish numbers and en/et.

## Features

- **Danish to Go 1 (A1)**: six units that follow the parts of the course book *Danish to Go 1* (Studieskolen): introductions and languages, family and housing, work and studies, café and shopping, free time and transport, plans and places. They practise the book's grammar with generated drills (short answers, *i/på*, *hos/til*, *hjem/hjemme*, past tense, word order, *nogen/noget/nogle*, the definite form) and end with a short story, whose questions are answered in full sentences. All sentences are written for this app.
- **Danish to Go 2 (A2)**: six units, one per chapter of *Danish to Go 2*, shown as their own group below Danish to Go 1: background and neighbourhood, work and education, old and new things, media and music, free time and travel, body and mood. Each has generated drills for the chapter's grammar and a story whose questions need some thinking (who is who, arithmetic, reasons). A second group, *Danish to Go 2 · Grammar and vocabulary*, adds units built on the book's resource pages: subordinate clauses and indirect questions, der/som and den/det/de, comparison, modal verbs, så and gerne/hellere/helst, kender/ved and tror/synes, and sig/sin with bliver/får.
- **Danish to Go 4 (B1)**: six units for the chapters of *Danish to Go 4* (module 4; module 3 is not in the app yet) and a group of grammar units: the passive, al/hel, være/blive and have/få, the infinitive with or without at, and conjunctions with jo/da. Sessions get harder step by step: words, then gap sentences, then a word bank where you type the words from a box into a text, then a word bank where you also change their form, and a story at the end.
- **Your own word marks**: on every unit page you can mark words as known once, tricky or well known, and filter the list by these groups. Well-known words leave the new words, the practice and the reviews; tricky ones come back first. Marks are saved with your account.
- **Grammar and vocabulary**: eight units built on the course's reference material: prepositions (*i/på/til/hos*, places, activities, workplaces), verbs, nouns, adjectives, short answers and word order, countries and languages, time expressions, money and addresses. Every unit opens with a short explanation and tables to read first; the same reference can be opened at the bottom of every practice session.
- **Verb trainer**: present, past, present perfect and imperative of the verbs of both modules. Choose module 1, module 2 or both, then one form at a time or all forms of a verb in a row, optionally only the irregular ones. The verbs are in `src/data/verbs.ts`; a test fails if a verb from a unit's word list is missing there.
- **Earlier topic units**, now merged into the matching Danish to Go part (greetings, family, home, work, food, free time, weather, the city, time), so nothing is asked twice; pronouns, question words, numbers and jobs are units of their own in the grammar section. Earlier topics covered: greetings, numbers, family, food, home, time, the city, work, free time and weather. Each unit has vocabulary, a short grammar focus and fill-in-the-gap sentences.
- **Generated content in every unit**, so sessions don't repeat: structure drills with new words, names and numbers each time (*min/mit/mine*, *en/et*, the definite form, plurals, past vs. present tense, *kold/koldt/kolde* …) and a short story at the end (a café visit, an apartment, a weekly schedule, directions, a weather forecast …) with questions you have to think about.
- **Everything is typed, nothing is multiple choice**, so you have to recall the word instead of ruling options out:
  - write the Danish word for an English one (nouns with *en*/*et*),
  - fill in the gap in a Danish sentence,
  - answer a Danish question in Danish, e.g. *I dag er det torsdag. Hvad dag er det i morgen?* Some are written per unit, others are generated (days, months, clock times, sums, seasons).
- **Forgiving answer checking**: ignores case and punctuation, points out a missing or wrong *en*/*et*, recognises `ae/oe/aa` instead of `æ/ø/å` and single typos and explains what was off.
- **Spaced repetition** with [FSRS](https://github.com/open-spaced-repetition/ts-fsrs), the algorithm used by Anki. Every answer updates when a word is due again.
- **Numbers trainer** that generates any number from 0 to 9999, years and ordinals (1st–31st), or a mix of all of them, and checks the Danish spelling, including the twenty-based tens like *halvtreds* and *halvfems*. The numbers unit generates its exercises too, so it never repeats itself.
- **Learn new words**, five at a time: each word fades out while you type it – copy it, fill in the missing letters, then write it from memory. Finished words go into the spaced repetition.
- **Games** (🎮): pick a topic – numbers, verbs, pronouns, question words or the words of a unit – and **race** (answer 10 correctly as fast as you can; wrong answers are skipped) or play **1v1** live against a friend (same question for both, unlimited tries, first correct answer gets the point, first to 5 wins). Every topic has its own leaderboard (friends or everyone); add friends by username (they get a request, and you see each other once they add you back). 1v1 runs on Supabase Realtime.
- **Accounts with a username and password**, no email needed. The username is also your name in the games.
- **Danish helper**: a small chat (💬 Spørg) for quick questions about grammar and words, answered by Google Gemini (free tier). It knows which unit you are on. It needs an account and has a daily limit; the API key stays on the server (Supabase Edge Function `ask`).
- **Audio** to hear the correct answer, using the browser's built-in Danish speech synthesis.
- **Progress** (streak, words learned, accuracy) saved in the browser, and optionally in an account that syncs it across devices.

## Tech

- React 19 + TypeScript, built with Vite
- `ts-fsrs` for scheduling reviews
- Vitest for unit tests of the number generator and answer checker
- Progress is stored in `localStorage`; with an account it also syncs to [Supabase](https://supabase.com) (sign-up with email and password, row level security so every user only sees their own data, see `supabase/schema.sql`)
- Hosted on GitHub Pages: every push to `main` is tested, built and published by `.github/workflows/deploy.yml`

## Use it

Open **https://lukasegkher22.github.io/hejdanish/** in any browser. No installation needed. Create an account if you want your progress on more than one device.

## Getting started

```bash
npm install
npm run dev      # start the app on http://localhost:5173
npm test         # run the unit tests (scripts/test.mjs works around a Windows drive-letter issue in Vitest)
npm run build    # production build in dist/
```

For good pronunciation, install a Danish voice on your device (Windows: Settings → Time & language → Speech → Add voices → Dansk).

## Setting up the Danish helper

The helper runs as a Supabase Edge Function, so the Gemini API key never reaches the website. It uses the free tier of the Gemini API, so it costs nothing.

1. In the Supabase dashboard, run the new part of `supabase/schema.sql` (the `chat_usage` table) in the SQL editor.
2. Create a free API key at https://aistudio.google.com/apikey (no payment details needed) and store it as a secret, then deploy the function:

```bash
npx supabase login
npx supabase link --project-ref mutzikukztwiqrayjkyt
npx supabase secrets set GEMINI_API_KEY=your-key
npx supabase functions deploy ask
```

The model, the daily limits (40 questions per user, 300 for all users together) and the tutor instructions are at the top of `supabase/functions/ask/index.ts`.

## Project structure

```
src/
  data/        units and vocabulary (original content); dtg1.ts follows Danish to Go 1, dtg2.ts Danish to Go 2
  lib/
    numbers.ts   Danish number words, 0–9999 and years
    check.ts     answer checking and feedback
    srs.ts       spaced repetition (FSRS)
    exercises.ts builds a practice session from a unit
    questions.ts picks questions and drills for a session
    deck.ts      fixed gap sentences and questions as a deck: each in twice, right answers leave
    synonyms.ts  another Danish word for the same English gets a second try
    numberExercises.ts generated numbers for the trainer
    content/     generated content per unit: structure drills, questions and a short story
                 (dtg1.ts / dtg2.ts: the Danish to Go 1 and 2 units; sentences.ts: patterns for full-sentence answers)
    dialog.ts    how dialogues are written and split into speakers
    speech.ts    text-to-speech
  components/  screens: home, unit, practice, review, numbers trainer
```

## Roadmap

- [x] v1: units, exercises, spaced repetition, numbers trainer, audio
- [ ] v2: AI tutor that corrects free-text sentences and generates new exercises (a first step: the Danish helper chat, via a Supabase Edge Function)
- [ ] v3: progress dashboard (weak words and grammar topics) and speaking practice with speech recognition
- [x] Deploy to GitHub Pages, with optional accounts to sync progress
