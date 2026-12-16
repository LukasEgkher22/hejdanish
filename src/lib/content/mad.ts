// Mad og drikke: en/et, the definite form (-en/-et), ordering politely, prices and a café visit.

import { acceptedDanishNumbers } from '../numbers'
import { cap, CITIES, genitive, nameDrawer, pick, pickSome, randomInt } from '../random'
import { oneOf, sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

interface Food {
  da: string
  /** Definite form: "the apple" = æblet. */
  def: string
  gender: 'en' | 'et'
  en: string
}

const FOODS: Food[] = [
  { da: 'æble', def: 'æblet', gender: 'et', en: 'apple' },
  { da: 'kage', def: 'kagen', gender: 'en', en: 'cake' },
  { da: 'rundstykke', def: 'rundstykket', gender: 'et', en: 'bread roll' },
  { da: 'pølse', def: 'pølsen', gender: 'en', en: 'sausage' },
  { da: 'sandwich', def: 'sandwichen', gender: 'en', en: 'sandwich' },
  { da: 'salat', def: 'salaten', gender: 'en', en: 'salad' },
  { da: 'æg', def: 'ægget', gender: 'et', en: 'egg' },
  { da: 'øl', def: 'øllen', gender: 'en', en: 'beer' },
  { da: 'glas vand', def: 'glasset', gender: 'et', en: 'glass of water' },
  { da: 'kop kaffe', def: 'koppen', gender: 'en', en: 'cup of coffee' },
  { da: 'banan', def: 'bananen', gender: 'en', en: 'banana' },
  { da: 'brød', def: 'brødet', gender: 'et', en: 'loaf of bread' },
  { da: 'is', def: 'isen', gender: 'en', en: 'ice cream' },
  { da: 'stykke kage', def: 'stykket', gender: 'et', en: 'piece of cake' },
  { da: 'ost', def: 'osten', gender: 'en', en: 'cheese' },
  { da: 'tomat', def: 'tomaten', gender: 'en', en: 'tomato' },
]

/** English indefinite article: "an apple", "a banana". */
function aOrAn(word: string): string {
  return /^[aeiou]/.test(word) ? `an ${word}` : `a ${word}`
}

/** Nouns that read well with "the …" on their own. */
const SIMPLE = FOODS.filter((f) => !f.da.includes(' '))

/** "Jeg vil gerne have ___ æble. (a/an)" → et */
function articleDrill(): GeneratedCloze {
  const food = pick(FOODS)
  const t = pick([
    { text: `Jeg vil gerne have ___ ${food.da}.`, en: `I would like ${aOrAn(food.en)}.` },
    { text: `Kan jeg få ___ ${food.da}?`, en: `Can I have ${aOrAn(food.en)}?` },
    { text: `Hun køber ___ ${food.da}.`, en: `She buys ${aOrAn(food.en)}.` },
  ])
  return { ...t, hint: '(a / an)', answers: [food.gender] }
}

/** "___ er på bordet. (the apple)" → æblet */
function definiteDrill(): GeneratedCloze {
  const food = pick(SIMPLE)
  const t = pick([
    { text: '___ er på bordet.', en: `The ${food.en} is on the table.` },
    { text: 'Hvor er ___?', en: `Where is the ${food.en}?` },
    { text: `Jeg har købt ${food.gender} ${food.da}. ___ er meget ${food.gender === 'et' ? 'godt' : 'god'}.`, en: `I have bought ${aOrAn(food.en)}. The ${food.en} is very good.` },
    { text: 'Må jeg få ___?', en: `May I have the ${food.en}?` },
  ])
  return { ...t, hint: `(the ${food.en})`, answers: [food.def] }
}

/** Ordering politely: kan / gerne / koster. */
function orderDrill(): GeneratedCloze {
  const food = pick(FOODS)
  return pick([
    { text: `___ jeg få ${food.gender} ${food.da}?`, hint: '(can)', en: `Can I have ${aOrAn(food.en)}?`, answers: ['kan'] },
    { text: `Jeg vil ___ have ${food.gender} ${food.da}.`, hint: '', en: `I would like ${aOrAn(food.en)}.`, answers: ['gerne'] },
    { text: `Hvad ___ ${food.gender} ${food.da}?`, hint: '(costs)', en: `How much does ${aOrAn(food.en)} cost?`, answers: ['koster'] },
    { text: `Jeg vil gerne ___ ${food.gender} ${food.da}.`, hint: '(have)', en: `I would like (to have) ${aOrAn(food.en)}.`, answers: ['have'] },
  ])
}

/** "En pølse koster ___ kroner. (35)" */
function priceDrill(): GeneratedCloze {
  const food = pick(FOODS)
  const price = randomInt(4, 19) * 5
  return {
    text: `${cap(food.gender)} ${food.da} koster ___ kroner.`,
    hint: `(${price})`,
    en: `${cap(aOrAn(food.en))} costs ${price} kroner.`,
    answers: acceptedDanishNumbers(price),
  }
}

const MENU = [
  { da: 'en kop kaffe', en: 'a cup of coffee', core: ['kaffe', 'kaffen', 'en kaffe'] },
  { da: 'en kop te', en: 'a cup of tea', core: ['te', 'teen', 'en te'] },
  { da: 'et stykke kage', en: 'a piece of cake', core: ['kage', 'kagen', 'en kage', 'et stykke kage'] },
  { da: 'et rundstykke med ost', en: 'a bread roll with cheese', core: ['rundstykke', 'et rundstykke', 'rundstykke med ost'] },
  { da: 'en sandwich', en: 'a sandwich', core: ['sandwich', 'sandwichen'] },
  { da: 'et glas juice', en: 'a glass of juice', core: ['juice', 'juicen', 'en juice', 'glas juice'] },
  { da: 'en suppe', en: 'a soup', core: ['suppe', 'suppen'] },
  { da: 'en øl', en: 'a beer', core: ['øl', 'øllen'] },
]

/** Two friends at a café: read the menu, who orders what, and how much does it cost? */
function cafeStory(): Story {
  const draw = nameDrawer()
  const { say, da, en } = storyWriter()
  const A = draw('f')
  const B = draw('m')
  const items = pickSome(MENU, 4).map((m) => ({ ...m, price: randomInt(4, 13) * 5 }))
  const [a1, a2, b1] = items
  const city = pick(CITIES)

  say(`${A} og ${B} er på café i ${city}.`, `${A} and ${B} are at a café in ${city}.`)
  say(
    `På menuen står der: ${items.map((i) => `${i.da} ${i.price} kr.`).join(', ')}`,
    `The menu says: ${items.map((i) => `${i.en} ${i.price} kr.`).join(', ')}`,
  )
  say('Tjeneren: Hvad skal det være?', 'The waiter: What would you like?')
  say(`${A}: Jeg vil gerne have ${a1.da} og ${a2.da}.`, `${A}: I would like ${a1.en} and ${a2.en}.`)
  say(`${B}: Kan jeg få ${b1.da}, tak?`, `${B}: Can I have ${b1.en}, please?`)
  say(`${B} betaler for dem begge.`, `${B} pays for both of them.`)

  const kroner = (n: number) => [...acceptedDanishNumbers(n), ...acceptedDanishNumbers(n).map((w) => `${w} kroner`)]
  const questions: StoryQuestion[] = [
    ...items.map((i) => ({ q: `Hvad koster ${i.da}?`, answers: kroner(i.price), full: sentences(`{${cap(i.da)}|${i.da.startsWith('en ') ? 'Den' : 'Det'}|Det} koster ${oneOf(acceptedDanishNumbers(i.price))} kroner.`), en: `How much does ${i.en} cost?` })),
    { q: `Hvad bestiller ${B}?`, answers: [b1.da, ...b1.core], full: sentences(`{${B}|Han} {bestiller|vil {|gerne }have|skal have|får} ${oneOf([b1.da, ...b1.core])}.`), en: `What does ${B} order?` },
    { q: `Hvor meget koster ${genitive(A)} bestilling?`, answers: kroner(a1.price + a2.price), full: sentences(`{Den|Det|${genitive(A)} bestilling} koster ${oneOf(acceptedDanishNumbers(a1.price + a2.price))} kroner.`), en: `How much does ${A}'s order cost?` },
    { q: `Hvor meget skal ${B} betale i alt?`, answers: kroner(a1.price + a2.price + b1.price), full: sentences(`{${B}|Han} skal betale ${oneOf(acceptedDanishNumbers(a1.price + a2.price + b1.price))} kroner{| i alt}.`), en: `How much does ${B} have to pay in total?` },
    { q: `Hvem bestiller ${b1.da}?`, answers: [B], full: sentences(`${B} bestiller ${b1.da}.`, `Det gør ${B}.`), en: `Who orders ${b1.en}?` },
    {
      q: `Hvad bestiller ingen af dem?`,
      answers: [items[3].da, ...items[3].core],
      full: sentences(`{Ingen af dem bestiller|De bestiller ikke} ${oneOf([items[3].da, ...items[3].core])}.`),
      en: 'What does neither of them order?',
    },
  ]
  return { da, en, questions }
}

export const mad: UnitContent = {
  drills: [articleDrill, articleDrill, definiteDrill, definiteDrill, orderDrill, priceDrill],
  story: cafeStory,
}
