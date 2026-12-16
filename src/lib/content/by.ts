// I byen: the imperative, places with the definite form, transport, and following directions.

import { acceptedDanishNumbers } from '../numbers'
import { cap, pick, pickSome, randomInt } from '../random'
import { oneOf, sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

const PLACES = [
  { da: 'station', def: 'stationen', gender: 'en', en: 'station' },
  { da: 'apotek', def: 'apoteket', gender: 'et', en: 'pharmacy' },
  { da: 'bager', def: 'bageren', gender: 'en', en: 'bakery' },
  { da: 'supermarked', def: 'supermarkedet', gender: 'et', en: 'supermarket' },
  { da: 'museum', def: 'museet', gender: 'et', en: 'museum' },
  { da: 'kirke', def: 'kirken', gender: 'en', en: 'church' },
  { da: 'bibliotek', def: 'biblioteket', gender: 'et', en: 'library' },
  { da: 'skole', def: 'skolen', gender: 'en', en: 'school' },
  { da: 'bank', def: 'banken', gender: 'en', en: 'bank' },
  { da: 'park', def: 'parken', gender: 'en', en: 'park' },
  { da: 'hospital', def: 'hospitalet', gender: 'et', en: 'hospital' },
  { da: 'café', def: 'caféen', gender: 'en', en: 'café' },
] as const

const SIDES = [
  { da: 'venstre', en: 'left' },
  { da: 'højre', en: 'right' },
] as const

/** Imperatives with a fitting rest of the sentence. */
function imperativeDrill(): GeneratedCloze {
  const place = pick(PLACES)
  const side = pick(SIDES)
  const options = [
    { inf: 'dreje', imp: 'drej', rest: `til ${side.da} ved ${place.def}`, en: `Turn ${side.en} at the ${place.en}!` },
    { inf: 'gå', imp: 'gå', rest: `ligeud forbi ${place.def}`, en: `Go straight on past the ${place.en}!` },
    { inf: 'tage', imp: 'tag', rest: 'bussen til centrum', en: 'Take the bus to the centre!' },
    { inf: 'køre', imp: 'kør', rest: `langsomt ved ${place.def}`, en: `Drive slowly by the ${place.en}!` },
    { inf: 'vente', imp: 'vent', rest: `foran ${place.def}`, en: `Wait in front of the ${place.en}!` },
    { inf: 'stoppe', imp: 'stop', rest: 'ved lyskrydset', en: 'Stop at the traffic lights!' },
    { inf: 'spørge', imp: 'spørg', rest: 'en politibetjent', en: 'Ask a police officer!' },
    { inf: 'komme', imp: 'kom', rest: 'med mig', en: 'Come with me!' },
    { inf: 'krydse', imp: 'kryds', rest: 'gaden her', en: 'Cross the street here!' },
    { inf: 'følge', imp: 'følg', rest: 'skiltene', en: 'Follow the signs!' },
  ]
  const o = pick(options)
  return { text: `___ ${o.rest}!`, hint: `(at ${o.inf})`, en: o.en, answers: [o.imp] }
}

/** "Undskyld, hvor ligger ___? (the library)" → biblioteket */
function placeDrill(): GeneratedCloze {
  const place = pick(PLACES)
  const t = pick([
    { text: 'Undskyld, hvor ligger ___?', en: `Excuse me, where is the ${place.en}?` },
    { text: 'Er det langt til ___?', en: `Is it far to the ${place.en}?` },
    { text: '___ ligger på højre side.', en: `The ${place.en} is on the right.` },
  ])
  return { ...t, hint: `(the ${place.en})`, answers: [place.def] }
}

const TRANSPORT = [
  { da: 'bus', def: 'bussen', en: 'bus' },
  { da: 'tog', def: 'toget', en: 'train' },
  { da: 'metro', def: 'metroen', en: 'metro' },
  { da: 'færge', def: 'færgen', en: 'ferry' },
  { da: 'taxa', def: 'taxaen', en: 'taxi' },
]

/** "Jeg tager ___ til arbejde. (the train)" → toget, or the verbs cykler / går / kører. */
function transportDrill(): GeneratedCloze {
  const where = pick([
    { da: 'arbejde', en: 'work' },
    { da: 'skole', en: 'school' },
    { da: 'byen', en: 'town' },
  ])
  if (Math.random() < 0.6) {
    const t = pick(TRANSPORT)
    return { text: `Jeg tager ___ til ${where.da}.`, hint: `(the ${t.en})`, en: `I take the ${t.en} to ${where.en}.`, answers: [t.def] }
  }
  const v = pick([
    { da: 'cykler', en: 'cycle' },
    { da: 'går', en: 'walk' },
    { da: 'kører', en: 'drive' },
  ])
  return { text: `Jeg ___ til ${where.da}.`, hint: `(${v.en})`, en: `I ${v.en} to ${where.en}.`, answers: [v.da] }
}

/** Directions from one place to another, with questions about the way. */
function routeStory(): Story {
  const { say, da, en } = storyWriter()
  const [start, target, landmark, nextTo, opposite] = pickSome(PLACES, 5)
  const metres = randomInt(2, 8) * 50
  const turn = pick(SIDES)
  const side = pick(SIDES)

  say(`Du står foran ${start.def}. Du vil gerne til ${target.def}.`, `You are standing in front of the ${start.en}. You want to go to the ${target.en}.`)
  say(`Gå ligeud i ${acceptedDanishNumbers(metres)[0]} meter.`, `Go straight ahead for ${metres} metres.`)
  say(`Drej til ${turn.da} ved ${landmark.def}.`, `Turn ${turn.en} at the ${landmark.en}.`)
  say('Gå lidt videre.', 'Walk a little further.')
  say(
    `${cap(target.def)} ligger på ${side.da} side, ved siden af ${nextTo.def}.`,
    `The ${target.en} is on the ${side.en}, next to the ${nextTo.en}.`,
  )
  say(`Over for ${target.def} ligger ${opposite.def}.`, `Opposite the ${target.en} is the ${opposite.en}.`)

  const placeAnswers = (p: (typeof PLACES)[number]) => [p.def, `${p.gender} ${p.da}`, p.da]
  const questions: StoryQuestion[] = [
    {
      q: 'Hvor mange meter skal man gå ligeud?',
      answers: [...acceptedDanishNumbers(metres), ...acceptedDanishNumbers(metres).map((w) => `${w} meter`)],
      full: sentences(`{Man|Du|Jeg} skal gå {ligeud i |}${oneOf(acceptedDanishNumbers(metres))} meter{| ligeud}.`),
      en: 'How many metres do you have to walk straight ahead?',
    },
    {
      q: `Skal man dreje til venstre eller til højre ved ${landmark.def}?`,
      answers: [`til ${turn.da}`, turn.da],
      full: sentences(`{Man|Du|Jeg} skal dreje til ${turn.da}{| ved ${landmark.def}}.`),
      en: `Do you turn left or right at the ${landmark.en}?`,
    },
    {
      q: `Hvad ligger ved siden af ${target.def}?`,
      answers: placeAnswers(nextTo),
      full: sentences(`{${cap(nextTo.def)}|${cap(nextTo.gender)} ${nextTo.da}} ligger ved siden af ${target.def}.`, `Ved siden af ${target.def} ligger ${nextTo.def}.`, `Det {er|gør} ${nextTo.def}.`),
      en: `What is next to the ${target.en}?`,
    },
    {
      q: `Hvad ligger over for ${target.def}?`,
      answers: placeAnswers(opposite),
      full: sentences(`{${cap(opposite.def)}|${cap(opposite.gender)} ${opposite.da}} ligger over for ${target.def}.`, `Over for ${target.def} ligger ${opposite.def}.`, `Det {er|gør} ${opposite.def}.`),
      en: `What is opposite the ${target.en}?`,
    },
    {
      q: `På hvilken side ligger ${target.def}?`,
      answers: [side.da, `på ${side.da} side`, `${side.da} side`, `til ${side.da}`],
      full: sentences(`{${cap(target.def)}|${target.gender === 'en' ? 'Den' : 'Det'}} ligger {på ${side.da} side|til ${side.da}}.`),
      en: `Which side is the ${target.en} on?`,
    },
    {
      q: 'Hvor starter man?',
      answers: [`foran ${start.def}`, `ved ${start.def}`, ...placeAnswers(start)],
      full: sentences(`{Man|Du|Jeg} {starter|står} {foran|ved} ${start.def}.`),
      en: 'Where do you start?',
    },
  ]
  return { da, en, questions }
}

export const by: UnitContent = {
  drills: [imperativeDrill, imperativeDrill, placeDrill, transportDrill, transportDrill],
  story: routeStory,
}
