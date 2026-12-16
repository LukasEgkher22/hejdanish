// Pronominer: subject vs. object (han/ham), den/det for things, possessives (min/mit/mine,
// vores, deres …), sin/sit/sine vs. hans/hendes, reflexive sig, and a story where you work out
// who each pronoun refers to.

import { cap, CITIES, genitive, nameDrawer, pick, pronouns, randomInt, shuffled, type Sex } from '../random'
import { sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

interface Person {
  sub: string
  obj: string
  refl: string
  en: string
  enObj: string
  enRefl: string
  /** English hint that makes the person unambiguous ("you" can be one or several people). */
  hint: string
}

export const PERSONS: Person[] = [
  { sub: 'jeg', obj: 'mig', refl: 'mig', en: 'I', enObj: 'me', enRefl: 'myself', hint: 'me' },
  { sub: 'du', obj: 'dig', refl: 'dig', en: 'you', enObj: 'you', enRefl: 'yourself', hint: 'you, one person' },
  { sub: 'han', obj: 'ham', refl: 'sig', en: 'he', enObj: 'him', enRefl: 'himself', hint: 'him' },
  { sub: 'hun', obj: 'hende', refl: 'sig', en: 'she', enObj: 'her', enRefl: 'herself', hint: 'her' },
  { sub: 'vi', obj: 'os', refl: 'os', en: 'we', enObj: 'us', enRefl: 'ourselves', hint: 'us' },
  { sub: 'I', obj: 'jer', refl: 'jer', en: 'you', enObj: 'you', enRefl: 'yourselves', hint: 'you, several people' },
  { sub: 'de', obj: 'dem', refl: 'sig', en: 'they', enObj: 'them', enRefl: 'themselves', hint: 'them' },
]

/** "Kan du hjælpe ___? (him)" → ham */
function objectDrill(): GeneratedCloze {
  const p = pick(PERSONS.filter((x) => x.sub !== 'jeg' && x.sub !== 'du'))
  const city = pick(CITIES)
  const t = pick([
    { text: 'Kan du hjælpe ___?', en: `Can you help ${p.enObj}?` },
    { text: 'Jeg ringer til ___ i morgen.', en: `I will call ${p.enObj} tomorrow.` },
    { text: `Vi besøger ___ i ${city}.`, en: `We are visiting ${p.enObj} in ${city}.` },
    { text: 'Jeg så ___ i går.', en: `I saw ${p.enObj} yesterday.` },
    { text: 'Hun kan godt lide ___.', en: `She likes ${p.enObj}.` },
    { text: 'Har du en gave til ___?', en: `Do you have a present for ${p.enObj}?` },
  ])
  // "Vi besøger os" / "Hun kan godt lide hende" would change the meaning; avoid those pairs.
  if ((t.text.startsWith('Vi') && p.sub === 'vi') || (t.text.startsWith('Hun') && p.sub === 'hun')) return objectDrill()
  return { ...t, hint: `(${p.hint})`, answers: [p.obj] }
}

/** Subject or object? The same person, but the place in the sentence decides. */
function subjectOrObjectDrill(): GeneratedCloze {
  const p = pick(PERSONS.filter((x) => !['jeg', 'du'].includes(x.sub)))
  if (Math.random() < 0.5) {
    return {
      text: '___ bor i Aarhus.',
      hint: `(${p.en === 'you' ? p.hint : p.en})`,
      en: `${cap(p.en)} live${['he', 'she'].includes(p.en) ? 's' : ''} in Aarhus.`,
      answers: [p.sub],
    }
  }
  // "Jeg venter på os" makes no sense, so "us" waits for someone else here.
  if (p.sub === 'vi') return { text: 'Hun venter på ___.', hint: '(us)', en: 'She is waiting for us.', answers: ['os'] }
  return { text: 'Jeg venter på ___.', hint: `(${p.hint})`, en: `I am waiting for ${p.enObj}.`, answers: [p.obj] }
}

const THINGS = [
  { da: 'bilen', gender: 'en', en: 'the car', adj: 'ny', adjEn: 'new' },
  { da: 'huset', gender: 'et', en: 'the house', adj: 'gammelt', adjEn: 'old' },
  { da: 'bogen', gender: 'en', en: 'the book', adj: 'spændende', adjEn: 'exciting' },
  { da: 'æblet', gender: 'et', en: 'the apple', adj: 'rødt', adjEn: 'red' },
  { da: 'kaffen', gender: 'en', en: 'the coffee', adj: 'varm', adjEn: 'hot' },
  { da: 'vejret', gender: 'et', en: 'the weather', adj: 'dejligt', adjEn: 'lovely' },
  { da: 'cyklen', gender: 'en', en: 'the bike', adj: 'blå', adjEn: 'blue' },
  { da: 'køleskabet', gender: 'et', en: 'the fridge', adj: 'tomt', adjEn: 'empty' },
] as const

/**
 * Replace the noun with a pronoun: people → han/hun/de, things → den (en-word) or det (et-word).
 * "Bilen er ny. ___ er rød." → den
 */
function replaceDrill(): GeneratedCloze {
  const draw = nameDrawer()
  const kind = randomInt(0, 3)
  if (kind === 0) {
    const sex = pick(['f', 'm'] as const)
    const name = draw(sex)
    const pr = pronouns(sex)
    const city = pick(CITIES)
    const job = pick([
      ['lærer', 'a teacher'],
      ['læge', 'a doctor'],
      ['studerende', 'a student'],
      ['kok', 'a chef'],
    ])
    return {
      text: `${name} kommer fra ${city}. ___ er ${job[0]}.`,
      hint: '',
      en: `${name} comes from ${city}. ${pr.En} is ${job[1]}.`,
      answers: [pr.sub],
    }
  }
  if (kind === 1) {
    const [a, b] = [draw('f'), draw('m')]
    const city = pick(CITIES)
    return {
      text: `${a} og ${b} er gift. ___ bor i ${city}.`,
      hint: '',
      en: `${a} and ${b} are married. They live in ${city}.`,
      answers: ['de'],
    }
  }
  const thing = pick(THINGS)
  const pronoun = thing.gender === 'en' ? 'den' : 'det'
  if (kind === 2) {
    return {
      text: `Se ${thing.da}! ___ er ${thing.adj}.`,
      hint: `(it: ${thing.da} is an ${thing.gender}-word)`,
      en: `Look at ${thing.en}! It is ${thing.adjEn}.`,
      answers: [pronoun],
    }
  }
  return {
    text: `Hvor er ${thing.da}? Jeg kan ikke finde ___.`,
    hint: '(it)',
    en: `Where is ${thing.en}? I can't find it.`,
    answers: [pronoun],
  }
}

const OWNERS = [
  { en: 'my', en_: 'min', et: 'mit', pl: 'mine' },
  { en: 'your, one person', en_: 'din', et: 'dit', pl: 'dine' },
  { en: 'his', en_: 'hans', et: 'hans', pl: 'hans' },
  { en: 'her', en_: 'hendes', et: 'hendes', pl: 'hendes' },
  { en: 'our', en_: 'vores', et: 'vores', pl: 'vores' },
  { en: 'your, several people', en_: 'jeres', et: 'jeres', pl: 'jeres' },
  { en: 'their', en_: 'deres', et: 'deres', pl: 'deres' },
] as const

const OWNED = [
  { da: 'bil', gender: 'en', pl: 'biler', en: 'car', enPl: 'cars' },
  { da: 'hus', gender: 'et', pl: 'huse', en: 'house', enPl: 'houses' },
  { da: 'cykel', gender: 'en', pl: 'cykler', en: 'bike', enPl: 'bikes' },
  { da: 'barn', gender: 'et', pl: 'børn', en: 'child', enPl: 'children' },
  { da: 'lejlighed', gender: 'en', pl: 'lejligheder', en: 'apartment', enPl: 'apartments' },
  { da: 'køkken', gender: 'et', pl: 'køkkener', en: 'kitchen', enPl: 'kitchens' },
  { da: 'nøgle', gender: 'en', pl: 'nøgler', en: 'key', enPl: 'keys' },
] as const

/** "Det er ___ hus. (our)" → vores. min/mit/mine change with the noun; hans/vores/deres don't. */
function possessiveDrill(): GeneratedCloze {
  const owner = pick(OWNERS)
  const thing = pick(OWNED)
  const enOwner = owner.en.split(',')[0]
  if (Math.random() < 0.3) {
    return {
      text: `Det er ___ ${thing.pl}.`,
      hint: `(${owner.en})`,
      en: `They are ${enOwner} ${thing.enPl}.`,
      answers: [owner.pl],
    }
  }
  return {
    text: `Det er ___ ${thing.da}.`,
    hint: `(${owner.en})`,
    en: `That is ${enOwner} ${thing.en}.`,
    answers: [thing.gender === 'en' ? owner.en_ : owner.et],
  }
}

/**
 * sin/sit/sine when it belongs to the subject itself, hans/hendes when it is someone else's.
 * "Peter ringer til ___ mor. (his own)" → sin
 */
function reflexivePossessiveDrill(): GeneratedCloze {
  const draw = nameDrawer()
  const sex = pick(['f', 'm'] as const)
  const name = draw(sex)
  const other = draw(sex === 'f' ? 'm' : 'f')
  const pr = pronouns(sex)
  const thing = pick([
    { da: 'mor', gender: 'en', en: 'mother', verb: 'ringer til', verbEn: 'calls' },
    { da: 'bil', gender: 'en', en: 'car', verb: 'vasker', verbEn: 'washes' },
    { da: 'hus', gender: 'et', en: 'house', verb: 'maler', verbEn: 'paints' },
    { da: 'børn', gender: 'pl', en: 'children', verb: 'henter', verbEn: 'picks up' },
    { da: 'cykel', gender: 'en', en: 'bike', verb: 'reparerer', verbEn: 'repairs' },
  ] as const)
  const own = thing.gender === 'en' ? 'sin' : thing.gender === 'et' ? 'sit' : 'sine'
  if (Math.random() < 0.6) {
    return {
      text: `${name} ${thing.verb} ___ ${thing.da}.`,
      hint: `(${pr.enHis} own)`,
      en: `${name} ${thing.verbEn} ${pr.enHis} (own) ${thing.en}.`,
      answers: [own],
    }
  }
  // Someone else's: hans/hendes about the other person.
  const op = pronouns(sex === 'f' ? 'm' : 'f')
  return {
    text: `${name} kender ${other}. ${name} ${thing.verb} ___ ${thing.da}.`,
    hint: `(${op.enHis}: ${other}'s)`,
    en: `${name} knows ${other}. ${name} ${thing.verbEn} ${op.enHis} (${other}'s) ${thing.en}.`,
    answers: [op.his],
  }
}

/** "Han vasker ___. (himself)" → sig. Reflexive verbs: vaske sig, glæde sig, sætte sig, skynde sig. */
function reflexiveDrill(): GeneratedCloze {
  const p = pick(PERSONS)
  const third = p.en === 'he' || p.en === 'she'
  const verb = pick([
    { da: 'vasker', rest: '', en: third ? `washes ${p.enRefl}` : `wash ${p.enRefl}` },
    { da: 'glæder', rest: ' til weekenden', en: third ? 'looks forward to the weekend' : 'look forward to the weekend' },
    { da: 'sætter', rest: ' ved bordet', en: third ? 'sits down at the table' : 'sit down at the table' },
    { da: 'skynder', rest: '', en: third ? 'hurries' : 'hurry' },
  ])
  return {
    text: `${cap(p.sub)} ${verb.da} ___${verb.rest}.`,
    hint: `(${p.enRefl})`,
    en: `${cap(p.en)} ${verb.en}.`,
    answers: [p.refl],
  }
}

// ---------- Questions ----------

/** "Hvad er objektformen af 'han'?" → ham */
function formQuestion(): StoryQuestion {
  const p = pick(PERSONS.filter((x) => x.sub !== 'du' && x.sub !== 'I'))
  if (Math.random() < 0.5) {
    return {
      q: `Hvad er objektformen af "${p.sub}"? (Jeg ser …)`,
      answers: [p.obj],
      en: `What is the object form of "${p.sub}"? (I see …)`,
    }
  }
  return {
    q: `Hvad er subjektformen af "${p.obj}"? (… bor her)`,
    answers: [p.sub],
    en: `What is the subject form of "${p.obj}"? (… live(s) here)`,
  }
}

/** "Hvilket pronomen bruger man om 'huset'?" → det */
function denDetQuestion(): StoryQuestion {
  const thing = pick(THINGS)
  return {
    q: `Hvilket pronomen bruger man om "${thing.da}": den eller det?`,
    answers: [thing.gender === 'en' ? 'den' : 'det'],
    en: `Which pronoun do you use for "${thing.da}" (${thing.en}): den or det?`,
  }
}

// ---------- Story: who is who? ----------

/**
 * Two neighbours and a sister. Every question quotes a sentence and asks who or what one of
 * its pronouns refers to, so you have to follow the text.
 */
function neighboursStory(): Story {
  const draw = nameDrawer()
  const { say, da, en } = storyWriter()
  const aSex: Sex = pick(['f', 'm'])
  const bSex: Sex = aSex === 'f' ? 'm' : 'f'
  const A = draw(aSex)
  const B = draw(bSex)
  const C = draw(aSex) // B's sibling has the same sex as A: the text decides who "hun"/"han" is.
  const a = pronouns(aSex)
  const b = pronouns(bSex)
  const c = pronouns(aSex)
  const sibling = aSex === 'f' ? ['søster', 'sister'] : ['bror', 'brother']
  const city = pick(CITIES)
  const box = pick([
    { da: 'en tung kasse', def: 'kassen', gender: 'en', en: 'a heavy box' },
    { da: 'et stort skab', def: 'skabet', gender: 'et', en: 'a big cupboard' },
    { da: 'en ny sofa', def: 'sofaen', gender: 'en', en: 'a new sofa' },
    { da: 'et gammelt bord', def: 'bordet', gender: 'et', en: 'an old table' },
  ] as const)
  const it = box.gender === 'en' ? 'den' : 'det'
  const bring = pick([
    { da: 'en kage', en: 'a cake' },
    { da: 'nogle boller', en: 'some buns' },
    { da: 'en flaske vin', en: 'a bottle of wine' },
  ])

  const s1 = `${A} og ${B} er naboer i ${city}.`
  const s2 = `I går mødte ${a.sub} ${b.obj} på trappen.`
  const s3 = `${b.Sub} bar på ${box.da}, og ${A} hjalp ${b.obj} med ${it}.`
  const s4 = `Bagefter inviterede ${B} ${a.obj} på kaffe.`
  const s5 = `${genitive(B)} ${sibling[0]}, ${C}, kom også.`
  const s6 = `${c.Sub} havde ${bring.da} med til dem.`
  const s7 = `De sad i ${b.his} køkken og snakkede hele eftermiddagen.`
  say(s1, `${A} and ${B} are neighbours in ${city}.`)
  say(s2, `Yesterday ${a.en} met ${b.enObj} on the stairs.`)
  say(s3, `${b.En} was carrying ${box.en}, and ${A} helped ${b.enObj} with it.`)
  say(s4, `Afterwards ${B} invited ${a.enObj} for coffee.`)
  say(s5, `${B}'s ${sibling[1]}, ${C}, came too.`)
  say(s6, `${c.En} brought ${bring.en} for them.`)
  say(s7, `They sat in ${b.enHis} kitchen and talked all afternoon.`)

  const both = (x: string, y: string) => [`${x} og ${y}`, `${y} og ${x}`]
  const questions: StoryQuestion[] = [
    { q: `"${s2}" Hvem er "${b.obj}"?`, answers: [B], full: sentences(`{Det|"${cap(b.obj)}"} er ${B}.`), en: `Who is "${b.obj}" in this sentence?` },
    { q: `"${s3}" Hvad er "${it}"?`, answers: [box.def, box.da, box.da.replace(/^(en|et) /, '')], full: sentences(`{Det|"${cap(it)}"} er {${box.def}|${box.da}}.`), en: `What is "${it}"?` },
    { q: `"${s4}" Hvem er "${a.obj}"?`, answers: [A], full: sentences(`{Det|"${cap(a.obj)}"} er ${A}.`), en: `Who is "${a.obj}"?` },
    { q: `"${s6}" Hvem er "${c.sub}"?`, answers: [C], full: sentences(`{Det|"${c.Sub}"} er ${C}.`), en: `Who is "${c.sub}"?` },
    { q: `"${s6}" Hvem er "dem"?`, answers: both(A, B), full: sentences(`{Det|"Dem"} er {${A} og ${B}|${B} og ${A}}.`), en: 'Who are "dem" (them)?' },
    {
      q: `"${s7}" Hvis køkken sad de i?`,
      answers: [B, `${genitive(B)}`, `${genitive(B)} køkken`, `i ${genitive(B)} køkken`],
      full: sentences(`De sad i ${genitive(B)} køkken.`, `Det {er|var} ${genitive(B)}{| køkken}.`),
      en: 'Whose kitchen did they sit in?',
    },
    { q: `"${s7}" Hvor mange personer er "de"?`, answers: ['tre', 'tre personer'], full: sentences('{De|Det|Der} er tre{| personer}.'), en: 'How many people are "de" (they)?' },
    {
      q: `Hvad havde ${C} med?`,
      answers: [bring.da, bring.da.replace(/^(en|et|nogle) /, '')],
      full: sentences(`{${C}|${c.Sub}} havde ${bring.da} med{| til dem}.`),
      en: `What did ${C} bring?`,
    },
  ]
  return { da, en, questions: shuffled(questions) }
}

export const pronomen: UnitContent = {
  drills: [
    objectDrill,
    subjectOrObjectDrill,
    replaceDrill,
    replaceDrill,
    possessiveDrill,
    possessiveDrill,
    reflexivePossessiveDrill,
    reflexiveDrill,
  ],
  questions: [formQuestion, denDetQuestion],
  story: neighboursStory,
}
