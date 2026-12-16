// Hej! Present tense, pronouns, question words, greetings and a first conversation.

import { numberToDanish } from '../numbers'
import { cap, CITIES, enPresent, nameDrawer, pick, pronouns, randomInt, SUBJECTS, type Subject } from '../random'
import { sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

export const COUNTRIES = [
  { da: 'Tyskland', lang: 'tysk', en: 'Germany', langEn: 'German' },
  { da: 'England', lang: 'engelsk', en: 'England', langEn: 'English' },
  { da: 'Spanien', lang: 'spansk', en: 'Spain', langEn: 'Spanish' },
  { da: 'Polen', lang: 'polsk', en: 'Poland', langEn: 'Polish' },
  { da: 'Frankrig', lang: 'fransk', en: 'France', langEn: 'French' },
  { da: 'Sverige', lang: 'svensk', en: 'Sweden', langEn: 'Swedish' },
  { da: 'Italien', lang: 'italiensk', en: 'Italy', langEn: 'Italian' },
  { da: 'Holland', lang: 'hollandsk', en: 'the Netherlands', langEn: 'Dutch' },
  { da: 'Norge', lang: 'norsk', en: 'Norway', langEn: 'Norwegian' },
] as const

export const JOBS = [
  { da: 'lærer', en: 'teacher' },
  { da: 'læge', en: 'doctor' },
  { da: 'ingeniør', en: 'engineer' },
  { da: 'kok', en: 'chef' },
  { da: 'sygeplejerske', en: 'nurse' },
  { da: 'programmør', en: 'programmer' },
] as const

interface VerbPattern {
  inf: string
  present: string
  /** Builds the rest of the sentence: Danish and English. */
  rest: (s: Subject) => [string, string]
  subjects?: readonly Subject[]
}

const SINGULAR = SUBJECTS.filter((s) => ['jeg', 'du', 'han', 'hun'].includes(s.da))

const VERBS: VerbPattern[] = [
  {
    inf: 'bo',
    present: 'bor',
    rest: (s) => {
      const city = pick(CITIES)
      return [`i ${city}`, `${enPresent(s, 'live')} in ${city}`]
    },
  },
  {
    inf: 'hedde',
    present: 'hedder',
    subjects: SINGULAR,
    rest: (s) => {
      const name = pick(['Anna', 'Lars', 'Sofie', 'Mikkel', 'Ida', 'Jonas'])
      return [name, `${s.be} called ${name}`]
    },
  },
  {
    inf: 'komme',
    present: 'kommer',
    rest: (s) => {
      const c = pick(COUNTRIES)
      return [`fra ${c.da}`, `${enPresent(s, 'come')} from ${c.en}`]
    },
  },
  {
    inf: 'tale',
    present: 'taler',
    rest: (s) => {
      const c = pick(COUNTRIES)
      return [c.lang, `${enPresent(s, 'speak')} ${c.langEn}`]
    },
  },
  { inf: 'lære', present: 'lærer', rest: (s) => ['dansk', `${enPresent(s, 'learn')} Danish`] },
  {
    inf: 'arbejde',
    present: 'arbejder',
    rest: (s) => {
      const job = pick(JOBS)
      return [`som ${job.da}`, `${enPresent(s, 'work')} as a ${job.en}`]
    },
  },
]

/** "Hun ___ i Odense. (at bo)" → bor. Danish verbs don't change with the person. */
function presentDrill(): GeneratedCloze {
  const verb = pick(VERBS)
  const s = pick(verb.subjects ?? SUBJECTS)
  const [restDa, restEn] = verb.rest(s)
  return {
    text: `${cap(s.da)} ___ ${restDa}.`,
    hint: `(at ${verb.inf})`,
    en: `${cap(s.en)} ${restEn}.`,
    answers: [verb.present],
  }
}

/** "___ kommer fra Spanien. (she)" → hun */
function pronounDrill(): GeneratedCloze {
  const verb = pick(VERBS)
  const s = pick(verb.subjects ?? SUBJECTS)
  const [restDa, restEn] = verb.rest(s)
  return {
    text: `___ ${verb.present} ${restDa}.`,
    hint: `(${s.en})`,
    en: `${cap(s.en)} ${restEn}.`,
    answers: [s.da],
  }
}

const QUESTION_WORDS = [
  { text: '___ hedder du?', en: 'What is your name?', answer: 'hvad', hint: '(what)' },
  { text: '___ bor du?', en: 'Where do you live?', answer: 'hvor', hint: '(where)' },
  { text: '___ kommer du fra?', en: 'Where do you come from?', answer: 'hvor', hint: '(where)' },
  { text: '___ gammel er du?', en: 'How old are you?', answer: 'hvor', hint: '(how)' },
  { text: '___ har du det?', en: 'How are you?', answer: 'hvordan', hint: '(how)' },
  { text: '___ lærer du dansk?', en: 'Why are you learning Danish?', answer: 'hvorfor', hint: '(why)' },
  { text: '___ kom du til Danmark?', en: 'When did you come to Denmark?', answer: 'hvornår', hint: '(when)' },
  { text: '___ er din lærer?', en: 'Who is your teacher?', answer: 'hvem', hint: '(who)' },
  { text: '___ sprog taler du?', en: 'Which languages do you speak?', answer: 'hvilke', hint: '(which)' },
]

function questionWordDrill(): GeneratedCloze {
  const q = pick(QUESTION_WORDS)
  return { text: q.text, hint: q.hint, en: q.en, answers: [q.answer] }
}

/** What do you say at this time of day? */
function greetingQuestion(): StoryQuestion {
  const situation = pick([
    {
      q: `Klokken er ${pick(['syv', 'otte', 'halv ni'])} om morgenen. Du møder din nabo. Hvad siger du?`,
      en: 'It is early in the morning. You meet your neighbour. What do you say?',
      answers: ['godmorgen'],
      almost: ['hej', 'goddag'],
      hint: 'In the morning, godmorgen is the most fitting.',
    },
    {
      q: `Klokken er ${pick(['et', 'to', 'tre'])} om eftermiddagen. Du møder en ny kollega. Hvad siger du?`,
      en: 'It is the afternoon. You meet a new colleague. What do you say?',
      answers: ['goddag', 'hej', 'dav'],
    },
    {
      q: `Klokken er ${pick(['syv', 'otte'])} om aftenen. Du kommer til en middag. Hvad siger du?`,
      en: 'It is the evening. You arrive at a dinner. What do you say?',
      answers: ['godaften', 'hej'],
    },
    {
      q: 'Klokken er elleve om aftenen, og du går i seng. Hvad siger du til din familie?',
      en: 'It is eleven in the evening and you are going to bed. What do you say to your family?',
      answers: ['godnat'],
    },
    {
      q: 'Du går hjem fra arbejde. Hvad siger du til dine kolleger?',
      en: 'You are going home from work. What do you say to your colleagues?',
      answers: ['farvel', 'hej hej', 'vi ses', 'hav en god aften'],
    },
  ])
  return {
    q: situation.q,
    en: situation.en,
    answers: situation.answers,
    almost: situation.almost ? { answers: situation.almost, hint: situation.hint ?? '' } : undefined,
  }
}

/** Two people meet at a party and talk about where they come from. */
function meetingStory(): Story {
  const draw = nameDrawer()
  const { say, da, en } = storyWriter()
  const aSex = pick(['f', 'm'] as const)
  const A = draw(aSex)
  const bSex = pick(['f', 'm'] as const)
  const B = draw(bSex)
  const a = pronouns(aSex)
  const b = pronouns(bSex)
  const country = pick(COUNTRIES)
  const city = pick(CITIES)
  const bCity = pick(CITIES.filter((c) => c !== city))
  const job = pick(JOBS)
  const years = randomInt(1, 9)
  const other = country.lang === 'engelsk' ? pick(['tysk', 'fransk', 'spansk']) : 'engelsk'
  const otherEn: Record<string, string> = { engelsk: 'English', tysk: 'German', fransk: 'French', spansk: 'Spanish' }

  say(`${A} og ${B} mødes til en fest i ${city}.`, `${A} and ${B} meet at a party in ${city}.`)
  say(`${B}: Hej! Jeg hedder ${B}. Hvad hedder du?`, `${B}: Hi! My name is ${B}. What is your name?`)
  say(`${A}: Hej, jeg hedder ${A}. Jeg kommer fra ${country.da}.`, `${A}: Hi, my name is ${A}. I come from ${country.en}.`)
  say(`${B}: Spændende! Bor du i ${city}?`, `${B}: Exciting! Do you live in ${city}?`)
  say(
    `${A}: Ja, jeg har boet her i ${years === 1 ? 'et' : numberToDanish(years)} år. Jeg arbejder som ${job.da}. Og du?`,
    `${A}: Yes, I have lived here for ${years} year${years > 1 ? 's' : ''}. I work as a ${job.en}. And you?`,
  )
  say(`${B}: Jeg kommer fra ${bCity}, men jeg studerer her.`, `${B}: I come from ${bCity}, but I study here.`)
  say(
    `${A}: Jeg taler ${country.lang} og ${other}, og nu lærer jeg dansk.`,
    `${A}: I speak ${country.langEn} and ${otherEn[other]}, and now I am learning Danish.`,
  )
  say(`${B}: Du taler rigtig godt dansk!`, `${B}: You speak really good Danish!`)

  const questions: StoryQuestion[] = [
    { q: `Hvor kommer ${A} fra?`, answers: [country.da, `fra ${country.da}`], full: sentences(`{${A}|${a.Sub}} {kommer|er} fra ${country.da}.`), en: `Where does ${A} come from?` },
    { q: `Hvilket sprog taler man i ${country.da}?`, answers: [country.lang], full: sentences(`{Man|De} taler ${country.lang}{| i ${country.da}}.`, `I ${country.da} taler {man|de} ${country.lang}.`), en: `Which language do people speak in ${country.en}?` },
    { q: `Hvad arbejder ${A} som?`, answers: [job.da, `som ${job.da}`, `${aSex === 'f' ? 'hun' : 'han'} er ${job.da}`], full: sentences(`{${A}|${a.Sub}} {arbejder som|er} ${job.da}.`), en: `What does ${A} work as?` },
    { q: `Hvor mange år har ${A} boet i ${city}?`, answers: [years === 1 ? 'et' : numberToDanish(years), `${years === 1 ? 'et' : numberToDanish(years)} år`], full: sentences(`{${A}|${a.Sub}} har boet {i ${city}|der} i ${years === 1 ? 'et' : numberToDanish(years)} år.`), en: `How many years has ${A} lived in ${city}?` },
    { q: `Hvor kommer ${B} fra?`, answers: [bCity, `fra ${bCity}`], full: sentences(`{${B}|${b.Sub}} {kommer|er} fra ${bCity}.`), en: `Where does ${B} come from?` },
    { q: `Hvad laver ${B} i ${city}?`, answers: ['studerer', 'han studerer', 'hun studerer', 'studere'], full: sentences(`{${B}|${b.Sub}} {studerer|læser}{| i ${city}| der}.`), en: `What does ${B} do in ${city}?` },
    { q: `Hvor mødes ${A} og ${B}?`, answers: ['til en fest', 'en fest', `til en fest i ${city}`, `i ${city}`], full: sentences(`{De|${A} og ${B}} mødes {til en fest{| i ${city}}|i ${city}}.`), en: `Where do ${A} and ${B} meet?` },
  ]
  return { da, en, questions }
}

export const hej: UnitContent = {
  drills: [presentDrill, presentDrill, pronounDrill, questionWordDrill, questionWordDrill],
  questions: [greetingQuestion],
  story: meetingStory,
}
