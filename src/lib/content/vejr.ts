// Vejret: adjective agreement (kold / koldt / kolde), weather verbs, comparisons, seasons, a forecast.

import { acceptedDanishNumbers, numberToDanish } from '../numbers'
import { cap, CITIES, pick, pickSome, randomInt } from '../random'
import { DAYS } from './tid'
import { oneOf, sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

const ADJ: Record<string, { en: string; t: string; e: string }> = {
  kold: { en: 'cold', t: 'koldt', e: 'kolde' },
  varm: { en: 'warm', t: 'varmt', e: 'varme' },
  stor: { en: 'big', t: 'stort', e: 'store' },
  lille: { en: 'small', t: 'lille', e: 'små' },
  ny: { en: 'new', t: 'nyt', e: 'nye' },
  gammel: { en: 'old', t: 'gammelt', e: 'gamle' },
  dejlig: { en: 'lovely', t: 'dejligt', e: 'dejlige' },
  grå: { en: 'grey', t: 'gråt', e: 'grå' },
  våd: { en: 'wet', t: 'vådt', e: 'våde' },
  lang: { en: 'long', t: 'langt', e: 'lange' },
  hvid: { en: 'white', t: 'hvidt', e: 'hvide' },
}

const NOUNS = [
  { da: 'dag', pl: 'dage', gender: 'en', en: 'day', enPl: 'days', adj: ['kold', 'varm', 'dejlig', 'grå', 'lang', 'våd'] },
  { da: 'vinter', pl: 'vintre', gender: 'en', en: 'winter', enPl: 'winters', adj: ['kold', 'lang', 'hvid', 'dejlig'] },
  { da: 'sommer', pl: 'somre', gender: 'en', en: 'summer', enPl: 'summers', adj: ['varm', 'dejlig', 'lang', 'våd'] },
  { da: 'jakke', pl: 'jakker', gender: 'en', en: 'jacket', enPl: 'jackets', adj: ['varm', 'ny', 'gammel', 'stor', 'lille', 'våd'] },
  { da: 'paraply', pl: 'paraplyer', gender: 'en', en: 'umbrella', enPl: 'umbrellas', adj: ['stor', 'lille', 'ny', 'gammel'] },
  { da: 'forår', pl: 'forår', gender: 'et', en: 'spring', enPl: 'springs', adj: ['kold', 'varm', 'dejlig'] },
  { da: 'efterår', pl: 'efterår', gender: 'et', en: 'autumn', enPl: 'autumns', adj: ['kold', 'våd', 'grå', 'lang'] },
  { da: 'hus', pl: 'huse', gender: 'et', en: 'house', enPl: 'houses', adj: ['stor', 'lille', 'ny', 'gammel', 'kold', 'varm', 'hvid'] },
  { da: 'tæppe', pl: 'tæpper', gender: 'et', en: 'blanket', enPl: 'blankets', adj: ['varm', 'stor', 'lille', 'ny', 'gammel'] },
  { da: 'vindue', pl: 'vinduer', gender: 'et', en: 'window', enPl: 'windows', adj: ['stor', 'lille', 'ny', 'gammel', 'våd'] },
] as const

/**
 * "Det er en ___ dag (cold)" → kold, "et ___ hus (cold)" → koldt, "___ dage (cold)" → kolde.
 * Same adjective, three forms: the noun decides.
 */
function adjectiveDrill(): GeneratedCloze {
  const noun = pick(NOUNS)
  const adjKey = pick(noun.adj)
  const adj = ADJ[adjKey]
  // Plural only where it differs from the singular (not "forår"), so the form is unambiguous.
  const plural = noun.pl !== noun.da && Math.random() < 0.33
  if (plural) {
    return {
      text: `Det er ___ ${noun.pl}.`,
      hint: `(${adj.en})`,
      en: `They are ${adj.en} ${noun.enPl}.`,
      answers: [adj.e],
    }
  }
  return {
    text: `Det er ${noun.gender} ___ ${noun.da}.`,
    hint: `(${adj.en})`,
    en: `It is a ${adj.en} ${noun.en}.`,
    answers: [noun.gender === 'et' ? adj.t : adjKey],
  }
}

const WEATHER_VERBS = [
  { now: 'regner', past: 'regnede', en: 'rains', enPast: 'rained', hint: 'rain' },
  { now: 'sner', past: 'sneede', en: 'snows', enPast: 'snowed', hint: 'snow' },
  { now: 'blæser', past: 'blæste', en: 'is windy', enPast: 'was windy', hint: 'be windy' },
] as const

/** "Det ___ i dag. (rain)" → regner, "I går ___ det. (rain)" → regnede */
function weatherVerbDrill(): GeneratedCloze {
  const v = pick(WEATHER_VERBS)
  if (Math.random() < 0.5) {
    return { text: 'Det ___ i dag.', hint: `(${v.hint})`, en: `It ${v.en} today.`, answers: [v.now] }
  }
  return { text: 'I går ___ det hele dagen.', hint: `(${v.hint})`, en: `Yesterday it ${v.enPast} all day.`, answers: [v.past] }
}

/** "Det er ___ i dag end i går. (colder)" → koldere */
function comparisonDrill(): GeneratedCloze {
  const c = pick([
    { da: 'koldere', en: 'colder' },
    { da: 'varmere', en: 'warmer' },
  ])
  const day = pick(DAYS)
  return pick([
    { text: 'Det er ___ i dag end i går.', hint: `(${c.en})`, en: `It is ${c.en} today than yesterday.`, answers: [c.da] },
    { text: `På ${day.da} bliver det ___.`, hint: `(${c.en})`, en: `On ${day.en} it will be ${c.en}.`, answers: [c.da] },
  ])
}

const SEASONS = [
  { da: 'forår', en: 'spring', definite: 'foråret', gender: 'et' },
  { da: 'sommer', en: 'summer', definite: 'sommeren', gender: 'en' },
  { da: 'efterår', en: 'autumn', definite: 'efteråret', gender: 'et' },
  { da: 'vinter', en: 'winter', definite: 'vinteren', gender: 'en' },
] as const

function seasonQuestion(): StoryQuestion {
  const i = randomInt(0, 3)
  const step = Math.random() < 0.5 ? 1 : -1
  const answer = SEASONS[(i + step + 4) % 4]
  return {
    q: `Hvilken årstid kommer ${step === 1 ? 'efter' : 'før'} ${SEASONS[i].da}?`,
    answers: [answer.da, answer.definite, `${answer.gender} ${answer.da}`],
    en: `Which season comes ${step === 1 ? 'after' : 'before'} ${SEASONS[i].en}?`,
  }
}

function degrees(t: number): string {
  return t < 0 ? `minus ${numberToDanish(-t)}` : numberToDanish(t)
}

function degreeWords(t: number): string[] {
  return t < 0 ? acceptedDanishNumbers(-t).map((w) => `minus ${w}`) : acceptedDanishNumbers(t)
}

function degreeAnswers(t: number): string[] {
  const words = degreeWords(t)
  return [...words, ...words.map((w) => `${w} grader`)]
}

/** A weekend forecast: different weather and temperature each day. */
function forecastStory(): Story {
  const { say, da, en } = storyWriter()
  const city = pick(CITIES)
  const cold = Math.random() < 0.4
  const days = [DAYS[4], DAYS[5], DAYS[6], DAYS[0]] // fredag–mandag
  // Distinct temperatures, so "the warmest day" has one answer.
  const temps = pickSome(cold ? [-4, -3, -2, -1, 1, 2, 3, 4, 5] : [9, 11, 12, 14, 15, 17, 18, 20, 22, 24], 4)
  const kinds = cold
    ? ['sol', 'sne', 'blæst', 'skyer']
    : ['sol', 'regn', 'blæst', 'skyer']
  const weather = pickSome(kinds, 4)
  const SAY: Record<string, [string, string]> = {
    sol: ['skinner solen', 'the sun shines'],
    regn: ['regner det hele dagen', 'it rains all day'],
    sne: ['sner det', 'it snows'],
    blæst: ['blæser det meget', 'it is very windy'],
    skyer: ['er det overskyet', 'it is cloudy'],
  }

  say(`Her er vejrudsigten for ${city}.`, `Here is the weather forecast for ${city}.`)
  days.forEach((d, i) => {
    const [wDa, wEn] = SAY[weather[i]]
    say(`På ${d.da} ${wDa}, og det bliver ${degrees(temps[i])} grader.`, `On ${d.en} ${wEn}, and it will be ${temps[i]} degrees.`)
  })
  say(cold ? 'Husk en varm jakke!' : 'Husk solcreme – og måske en paraply!', cold ? 'Remember a warm jacket!' : 'Remember sunscreen – and maybe an umbrella!')

  const warmest = days[temps.indexOf(Math.max(...temps))]
  const coldest = days[temps.indexOf(Math.min(...temps))]
  const questions: StoryQuestion[] = [
    ...days.map((d, i) => ({
      q: `Hvor mange grader bliver det på ${d.da}?`,
      answers: degreeAnswers(temps[i]),
      full: sentences(`Det bliver ${oneOf(degreeWords(temps[i]))} grader{| på ${d.da}}.`, `På ${d.da} bliver det ${oneOf(degreeWords(temps[i]))} grader.`),
      en: `How many degrees will it be on ${d.en}?`,
    })),
    { q: 'Hvilken dag bliver den varmeste?', answers: [warmest.da, `på ${warmest.da}`], full: sentences(`${cap(warmest.da)} {bliver|er} den varmeste{| dag}.`, `Det {bliver|er} {|på }${warmest.da}.`), en: 'Which day will be the warmest?' },
    { q: 'Hvilken dag bliver den koldeste?', answers: [coldest.da, `på ${coldest.da}`], full: sentences(`${cap(coldest.da)} {bliver|er} den koldeste{| dag}.`, `Det {bliver|er} {|på }${coldest.da}.`), en: 'Which day will be the coldest?' },
    {
      q: `Bliver det varmere eller koldere fra ${days[0].da} til ${days[1].da}?`,
      answers: [temps[1] > temps[0] ? 'varmere' : 'koldere', `det bliver ${temps[1] > temps[0] ? 'varmere' : 'koldere'}`],
      full: sentences(`Det bliver ${temps[1] > temps[0] ? 'varmere' : 'koldere'}{| fra ${days[0].da} til ${days[1].da}}.`),
      en: `Will it get warmer or colder from ${days[0].en} to ${days[1].en}?`,
    },
    {
      q: `Hvor mange grader er forskellen mellem ${days[2].da} og ${days[3].da}?`,
      answers: degreeAnswers(Math.abs(temps[2] - temps[3])),
      full: sentences(`{Forskellen|Den|Det} er ${oneOf(degreeWords(Math.abs(temps[2] - temps[3])))} grader.`),
      en: `How many degrees is the difference between ${days[2].en} and ${days[3].en}?`,
    },
  ]
  const umbrella = weather.indexOf('regn')
  if (umbrella >= 0) {
    questions.push({
      q: 'Hvilken dag skal man tage en paraply med?',
      answers: [days[umbrella].da, `på ${days[umbrella].da}`],
      full: sentences(`{Man|Du|Jeg} skal tage en paraply med på ${days[umbrella].da}.`, `På ${days[umbrella].da} skal {man|du|jeg} tage en paraply med.`, `Det {er|skal man} på ${days[umbrella].da}.`),
      en: 'Which day should you take an umbrella?',
    })
  }
  const snow = weather.indexOf('sne')
  if (snow >= 0) {
    questions.push({ q: 'Hvilken dag sner det?', answers: [days[snow].da, `på ${days[snow].da}`], full: sentences(`Det sner på ${days[snow].da}.`, `På ${days[snow].da} sner det.`, `Det {er|gør det} på ${days[snow].da}.`), en: 'Which day does it snow?' })
  }
  return { da, en, questions }
}

export const vejr: UnitContent = {
  drills: [adjectiveDrill, adjectiveDrill, adjectiveDrill, weatherVerbDrill, comparisonDrill],
  questions: [seasonQuestion],
  story: forecastStory,
}
