// Hjemme: plurals, place words (i / på / under …), "der er" vs "det er", and an apartment ad.

import { acceptedDanishNumbers, acceptedDanishOrdinals, englishOrdinal, numberToDanish, ordinalToDanish } from '../numbers'
import { cap, CITIES, genitive, nameDrawer, pick, pronouns, randomInt } from '../random'
import { oneOf, sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

const PLURALS = [
  { da: 'værelse', pl: 'værelser', en: 'rooms', places: ['lejligheden', 'huset'] },
  { da: 'stol', pl: 'stole', en: 'chairs', places: ['køkkenet', 'stuen'] },
  { da: 'seng', pl: 'senge', en: 'beds', places: ['soveværelset', 'huset'] },
  { da: 'vindue', pl: 'vinduer', en: 'windows', places: ['stuen', 'køkkenet', 'soveværelset'] },
  { da: 'dør', pl: 'døre', en: 'doors', places: ['lejligheden', 'huset'] },
  { da: 'bord', pl: 'borde', en: 'tables', places: ['stuen', 'køkkenet'] },
  { da: 'lampe', pl: 'lamper', en: 'lamps', places: ['stuen', 'soveværelset'] },
  { da: 'sofa', pl: 'sofaer', en: 'sofas', places: ['stuen'] },
  { da: 'skab', pl: 'skabe', en: 'cupboards', places: ['køkkenet', 'soveværelset'] },
  { da: 'badeværelse', pl: 'badeværelser', en: 'bathrooms', places: ['huset', 'lejligheden'], max: 3 },
]

const PLACE_EN: Record<string, string> = {
  lejligheden: 'the apartment',
  huset: 'the house',
  køkkenet: 'the kitchen',
  stuen: 'the living room',
  soveværelset: 'the bedroom',
}

/** "I stuen er der tre ___. (chairs)" → stole */
function pluralDrill(): GeneratedCloze {
  const noun = pick(PLURALS)
  const place = pick(noun.places)
  const n = randomInt(2, ('max' in noun && noun.max) || 6)
  return {
    text: `I ${place} er der ${numberToDanish(n)} ___.`,
    hint: `(${noun.en})`,
    en: `In ${PLACE_EN[place]} there are ${n} ${noun.en}.`,
    answers: [noun.pl],
  }
}

const THINGS = [
  { da: 'bogen', en: 'the book' },
  { da: 'nøglen', en: 'the key' },
  { da: 'telefonen', en: 'the phone' },
  { da: 'tasken', en: 'the bag' },
  { da: 'koppen', en: 'the cup' },
  { da: 'katten', en: 'the cat' },
]

const SPOTS = [
  { prep: 'på', en: 'on', place: 'bordet', placeEn: 'the table' },
  { prep: 'under', en: 'under', place: 'bordet', placeEn: 'the table' },
  { prep: 'på', en: 'on', place: 'sengen', placeEn: 'the bed' },
  { prep: 'under', en: 'under', place: 'sengen', placeEn: 'the bed' },
  { prep: 'i', en: 'in', place: 'skabet', placeEn: 'the cupboard' },
  { prep: 'ved siden af', en: 'next to', place: 'sofaen', placeEn: 'the sofa' },
  { prep: 'bag', en: 'behind', place: 'døren', placeEn: 'the door' },
  { prep: 'i', en: 'in', place: 'køkkenet', placeEn: 'the kitchen' },
  { prep: 'foran', en: 'in front of', place: 'vinduet', placeEn: 'the window' },
]

/** "Nøglen ligger ___ bordet. (on)" → på */
function prepositionDrill(): GeneratedCloze {
  const thing = pick(THINGS)
  const spot = pick(SPOTS)
  return {
    text: `${cap(thing.da)} er ___ ${spot.place}.`,
    hint: `(${spot.en})`,
    en: `${cap(thing.en)} is ${spot.en} ${spot.placeEn}.`,
    answers: [spot.prep],
  }
}

/** "der er" (there is) vs "det er" (it is). */
function derDetDrill(): GeneratedCloze {
  const noun = pick(PLURALS)
  const place = pick(noun.places)
  return pick([
    {
      text: `___ er to ${noun.pl} i ${place}.`,
      hint: '(there)',
      en: `There are two ${noun.en} in ${PLACE_EN[place]}.`,
      answers: ['der'],
    },
    {
      text: `Se ${place}! ___ er meget ${place === 'stuen' || place === 'lejligheden' ? 'stor' : 'stort'}.`,
      hint: '(it)',
      en: `Look at ${PLACE_EN[place]}! It is very big.`,
      answers: ['det'],
    },
    { text: '___ er en altan på tredje sal.', hint: '(there)', en: 'There is a balcony on the third floor.', answers: ['der'] },
    { text: '___ er en dejlig lejlighed.', hint: '(it)', en: 'It is a lovely apartment.', answers: ['det'] },
  ])
}

const PETS = [
  { da: 'hund', en: 'dog' },
  { da: 'kat', en: 'cat' },
]

/** Someone describes their apartment: floor, rooms, rent, balcony and neighbour. */
function apartmentStory(): Story {
  const draw = nameDrawer()
  const { say, da, en } = storyWriter()
  const nSex = pick(['f', 'm'] as const)
  const N = draw(nSex)
  const city = pick(CITIES)
  const floor = randomInt(1, 5)
  const rooms = randomInt(2, 4)
  const rent = randomInt(10, 19) * 500 // 5000–9500 kr.
  const balcony = Math.random() < 0.5
  const neighbourSex = pick(['f', 'm'] as const)
  const M = draw(neighbourSex)
  const np = pronouns(neighbourSex)
  const p = pronouns(nSex)
  const pet = pick(PETS)
  const petName = pick(['Bella', 'Max', 'Molly', 'Charlie', 'Luna', 'Rufus'])

  say(`Jeg hedder ${N}, og jeg bor i en lejlighed i ${city}.`, `My name is ${N} and I live in an apartment in ${city}.`)
  say(`Lejligheden ligger på ${ordinalToDanish(floor)} sal.`, `The apartment is on the ${englishOrdinal(floor)} floor.`)
  say(
    `Der er ${numberToDanish(rooms)} værelser, et køkken og et badeværelse.`,
    `There are ${rooms} rooms, a kitchen and a bathroom.`,
  )
  say(
    balcony ? 'Der er også en lille altan, hvor jeg drikker kaffe om morgenen.' : 'Der er ingen altan, men der er en have bag huset.',
    balcony ? 'There is also a small balcony where I drink coffee in the morning.' : 'There is no balcony, but there is a garden behind the house.',
  )
  say(`Huslejen er ${numberToDanish(rent)} kroner om måneden.`, `The rent is ${rent} kroner a month.`)
  say(
    `Min nabo hedder ${M}. ${np.Sub} har en ${pet.da}, der hedder ${petName}.`,
    `My neighbour is called ${M}. ${np.En} has a ${pet.en} called ${petName}.`,
  )

  const floorWord = ordinalToDanish(floor)
  const questions: StoryQuestion[] = [
    {
      q: `Hvilken sal bor ${N} på?`,
      answers: [`${floorWord} sal`, `på ${floorWord} sal`, ...acceptedDanishOrdinals(floor), String(floor)],
      full: sentences(`{${N}|${p.Sub}} bor på ${floorWord} sal.`),
      en: `Which floor does ${N} live on?`,
    },
    {
      q: 'Hvor mange værelser er der i lejligheden?',
      answers: [...acceptedDanishNumbers(rooms), `${numberToDanish(rooms)} værelser`],
      full: sentences(`Der er ${oneOf(acceptedDanishNumbers(rooms))} værelser{| i lejligheden}.`, `{Lejligheden|Den} har ${oneOf(acceptedDanishNumbers(rooms))} værelser.`),
      en: 'How many rooms are there in the apartment?',
    },
    {
      q: 'Hvad koster lejligheden om måneden?',
      answers: [...acceptedDanishNumbers(rent), ...acceptedDanishNumbers(rent).map((w) => `${w} kroner`)],
      full: sentences(`{Den|Lejligheden|Det} koster ${oneOf(acceptedDanishNumbers(rent))} kroner{| om måneden}.`, `Huslejen er ${oneOf(acceptedDanishNumbers(rent))} kroner{| om måneden}.`),
      en: 'How much does the apartment cost per month?',
    },
    {
      q: 'Er der en altan?',
      answers: balcony ? ['ja', 'ja der er en altan', 'ja der er'] : ['nej', 'nej der er ingen altan', 'nej der er ikke'],
      full: balcony
        ? sentences('Ja, {det er der|der er en {|lille }altan}.', 'Der er en {|lille }altan.')
        : sentences('Nej, {det er der ikke|der er {ingen|ikke {nogen|en}} altan}.', 'Der er {ingen|ikke {nogen|en}} altan.'),
      en: 'Is there a balcony?',
    },
    { q: `Hvad hedder ${genitive(N)} nabo?`, answers: [M], full: sentences(`{${np.Sub}|${genitive(N)} nabo|Naboen} hedder ${M}.`), en: `What is ${N}'s neighbour called?` },
    {
      q: `Hvad hedder naboens ${pet.da}?`,
      answers: [petName],
      full: sentences(`{Den|Naboens ${pet.da}|${genitive(M)} ${pet.da}} hedder ${petName}.`),
      en: `What is the neighbour's ${pet.en} called?`,
    },
    {
      q: `Hvilket dyr har ${M}?`,
      answers: [pet.da, `en ${pet.da}`, `${np.sub} har en ${pet.da}`],
      full: sentences(`{${M}|${np.Sub}} har en ${pet.da}{|, der hedder ${petName}}.`),
      en: `Which animal does ${M} have?`,
    },
  ]
  if (!balcony) {
    questions.push({ q: 'Hvor er haven?', answers: ['bag huset', 'den er bag huset'], full: sentences('{Den|Haven} {er|ligger} bag huset.'), en: 'Where is the garden?' })
  }
  return { da, en, questions }
}

export const hjem: UnitContent = {
  drills: [pluralDrill, pluralDrill, prepositionDrill, prepositionDrill, derDetDrill],
  story: apartmentStory,
}
