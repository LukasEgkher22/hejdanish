// Generated family content: structure drills (min/mit/mine, plurals, gammel/gammelt/gamle,
// mormor/faster …) and a short family story with questions you have to think about.

import { numberToDanish } from '../numbers'
import { CITIES, cap, etCount, genitive, nameDrawer, NAMES, pick, randomInt, shuffled, type Sex } from '../random'
import { sentences } from './sentences'
import type { GeneratedCloze, Story, StoryQuestion, UnitContent } from './types'

// ---------- Structure drills ----------

interface FamilyNoun {
  da: string
  en: string
  gender: 'en' | 'et'
  plural: string
  pluralEn: string
  sex?: Sex
}

const NOUNS: FamilyNoun[] = [
  { da: 'mor', en: 'mother', gender: 'en', plural: 'mødre', pluralEn: 'mothers', sex: 'f' },
  { da: 'far', en: 'father', gender: 'en', plural: 'fædre', pluralEn: 'fathers', sex: 'm' },
  { da: 'bror', en: 'brother', gender: 'en', plural: 'brødre', pluralEn: 'brothers', sex: 'm' },
  { da: 'søster', en: 'sister', gender: 'en', plural: 'søstre', pluralEn: 'sisters', sex: 'f' },
  { da: 'barn', en: 'child', gender: 'et', plural: 'børn', pluralEn: 'children' },
  { da: 'søn', en: 'son', gender: 'en', plural: 'sønner', pluralEn: 'sons', sex: 'm' },
  { da: 'datter', en: 'daughter', gender: 'en', plural: 'døtre', pluralEn: 'daughters', sex: 'f' },
  { da: 'ven', en: 'friend', gender: 'en', plural: 'venner', pluralEn: 'friends' },
  { da: 'fætter', en: 'cousin (male)', gender: 'en', plural: 'fætre', pluralEn: 'cousins (male)', sex: 'm' },
  { da: 'kusine', en: 'cousin (female)', gender: 'en', plural: 'kusiner', pluralEn: 'cousins (female)', sex: 'f' },
  { da: 'barnebarn', en: 'grandchild', gender: 'et', plural: 'børnebørn', pluralEn: 'grandchildren' },
]

const OWNERS = [
  { en: 'my', forms: { en: 'min', et: 'mit', pl: 'mine' } },
  { en: 'your', forms: { en: 'din', et: 'dit', pl: 'dine' } },
] as const

/** Nouns that sound natural in the plural with "my" (not "mine mødre"). */
const PLURAL_NOUNS = NOUNS.filter((n) => n.da !== 'mor' && n.da !== 'far')

function possessiveDrill(): GeneratedCloze {
  const plural = Math.random() < 0.35
  const noun = pick(plural ? PLURAL_NOUNS : NOUNS)
  const owner = pick(OWNERS)
  const answer = plural ? owner.forms.pl : owner.forms[noun.gender]
  const name = pick(NAMES[noun.sex ?? pick(['f', 'm'] as const)])
  const city = pick(CITIES)
  if (plural) {
    const t = pick([
      { text: `___ ${noun.plural} bor i ${city}.`, en: `${cap(owner.en)} ${noun.pluralEn} live in ${city}.` },
      { text: `Hvor gamle er ___ ${noun.plural}?`, en: `How old are ${owner.en} ${noun.pluralEn}?` },
    ])
    return { ...t, hint: `(${owner.en})`, answers: [answer] }
  }
  const t = pick([
    { text: `Det er ___ ${noun.da}.`, en: `That is ${owner.en} ${noun.en}.` },
    { text: `___ ${noun.da} hedder ${name}.`, en: `${cap(owner.en)} ${noun.en} is called ${name}.` },
    { text: `___ ${noun.da} bor i ${city}.`, en: `${cap(owner.en)} ${noun.en} lives in ${city}.` },
  ])
  return { ...t, hint: `(${owner.en})`, answers: [answer] }
}

function pluralDrill(): GeneratedCloze {
  const noun = pick(PLURAL_NOUNS)
  const n = randomInt(2, 5)
  const t = pick([
    { text: `Jeg har ${numberToDanish(n)} ___.`, en: `I have ${n} ${noun.pluralEn}.` },
    { text: `Hun har ${numberToDanish(n)} ___.`, en: `She has ${n} ${noun.pluralEn}.` },
    { text: `Vi har ${numberToDanish(n)} ___.`, en: `We have ${n} ${noun.pluralEn}.` },
  ])
  return { ...t, hint: `(${noun.pluralEn})`, answers: [noun.plural] }
}

function ageDrill(): GeneratedCloze {
  const plural = Math.random() < 0.35
  const noun = pick(plural ? PLURAL_NOUNS : NOUNS)
  const age = randomInt(2, 40)
  if (plural) {
    return {
      text: `Mine ${noun.plural} er ${numberToDanish(age)} og ${numberToDanish(age + randomInt(1, 5))} år ___.`,
      hint: '(old)',
      en: `My ${noun.pluralEn} are ${age} and … years old.`,
      answers: ['gamle'],
    }
  }
  const possessive = noun.gender === 'et' ? 'Mit' : 'Min'
  return {
    text: `${possessive} ${noun.da} er ${numberToDanish(age)} år ___.`,
    hint: '(old)',
    en: `My ${noun.en} is ${age} years old.`,
    answers: [noun.gender === 'et' ? 'gammelt' : 'gammel'],
  }
}

/** mor/far + mor/far/bror/søster → the Danish relationship word. */
const RELATIONS: Record<string, Record<string, { da: string; en: string }>> = {
  mor: {
    mor: { da: 'mormor', en: 'grandmother' },
    far: { da: 'morfar', en: 'grandfather' },
    søster: { da: 'moster', en: 'aunt' },
    bror: { da: 'morbror', en: 'uncle' },
  },
  far: {
    mor: { da: 'farmor', en: 'grandmother' },
    far: { da: 'farfar', en: 'grandfather' },
    søster: { da: 'faster', en: 'aunt' },
    bror: { da: 'farbror', en: 'uncle' },
  },
}

const PERSON_EN: Record<string, string> = { mor: 'mother', far: 'father', søster: 'sister', bror: 'brother' }

function relationDrill(): GeneratedCloze {
  const side = pick(['mor', 'far'] as const)
  const person = pick(['mor', 'far', 'søster', 'bror'] as const)
  const rel = RELATIONS[side][person]
  return {
    text: `Min ${side}s ${person} er min ___.`,
    hint: '',
    en: `My ${PERSON_EN[side]}'s ${PERSON_EN[person]} is my ${rel.en} (one word).`,
    answers: [rel.da],
  }
}

// ---------- Family story ----------

/** A short first-person family story and some questions that need a bit of thinking. */
function familyStory(): Story {
  const draw = nameDrawer()
  const da: string[] = []
  const en: string[] = []
  const say = (d: string, e: string) => {
    da.push(d)
    en.push(e)
  }

  // The narrator
  const nSex = pick(['f', 'm'] as const)
  const N = draw(nSex)
  const nAge = randomInt(28, 45)
  const nHis = nSex === 'f' ? 'hendes' : 'hans'
  const city = pick(CITIES)
  const city2 = pick(CITIES.filter((c) => c !== city))
  say(`Hej! Jeg hedder ${N}, og jeg er ${numberToDanish(nAge)} år gammel.`, `Hi! My name is ${N} and I am ${nAge} years old.`)

  // Partner
  const pSex: Sex = nSex === 'f' ? 'm' : 'f'
  const P = draw(pSex)
  if (Math.random() < 0.5) {
    say(`Jeg bor i ${city} sammen med min kæreste, ${P}.`, `I live in ${city} with my partner, ${P}.`)
  } else {
    const spouse = pSex === 'm' ? ['mand', 'husband'] : ['kone', 'wife']
    say(`Jeg bor i ${city} sammen med min ${spouse[0]}, ${P}.`, `I live in ${city} with my ${spouse[1]}, ${P}.`)
  }

  // Children
  const kidCount = pick([0, 1, 2, 2])
  const kids = Array.from({ length: kidCount }, () => {
    const sex = pick(['f', 'm'] as const)
    return { sex, name: draw(sex), age: 0 }
  })
  const ages = shuffled([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
  kids.forEach((k, i) => (k.age = ages[i]))
  if (kidCount === 0) {
    say('Vi har ingen børn endnu.', "We don't have any children yet.")
  } else if (kidCount === 1) {
    const k = kids[0]
    const [word, wordEn, pron, pronEn] = k.sex === 'f' ? ['datter', 'daughter', 'Hun', 'She'] : ['søn', 'son', 'Han', 'He']
    say(`Vi har en ${word}, ${k.name}. ${pron} er ${etCount(k.age)} år.`, `We have a ${wordEn}, ${k.name}. ${pronEn} is ${k.age}.`)
  } else {
    const [a, b] = kids
    say(
      `Vi har to børn, ${a.name} og ${b.name}. ${a.name} er ${etCount(a.age)} år, og ${b.name} er ${etCount(b.age)}.`,
      `We have two children, ${a.name} and ${b.name}. ${a.name} is ${a.age} and ${b.name} is ${b.age}.`,
    )
  }

  // Parents
  const M = draw('f')
  const F = draw('m')
  say(`Min mor hedder ${M}, og min far hedder ${F}. De bor i ${city2}.`, `My mother is called ${M} and my father is called ${F}. They live in ${city2}.`)

  // A grandparent, described through a parent: you have to work out who it is.
  const side = pick(['mor', 'far'] as const)
  const gSex = pick(['f', 'm'] as const)
  const G = draw(gSex)
  const gAge = randomInt(74, 96)
  const parentName = side === 'mor' ? M : F
  const gWord = gSex === 'f' ? 'mor' : 'far'
  const gRel = RELATIONS[side][gWord].da
  say(
    `${genitive(parentName)} ${gWord} hedder ${G}, og ${gSex === 'f' ? 'hun' : 'han'} er ${numberToDanish(gAge)} år.`,
    `${parentName}'s ${PERSON_EN[gWord]} is called ${G}, and ${gSex === 'f' ? 'she' : 'he'} is ${gAge}.`,
  )

  // A sibling with a child
  const sSex = pick(['f', 'm'] as const)
  const S = draw(sSex)
  const diff = randomInt(1, 8)
  const older = Math.random() < 0.5
  const sAge = older ? nAge + diff : nAge - diff
  const [sWord, sWordEn, sPron, sPronEn] = sSex === 'f' ? ['søster', 'sister', 'Hun', 'She'] : ['bror', 'brother', 'Han', 'He']
  say(
    `Jeg har en ${sWord}, der hedder ${S}. ${sPron} er ${etCount(diff)} år ${older ? 'ældre' : 'yngre'} end mig.`,
    `I have a ${sWordEn} called ${S}. ${sPronEn} is ${diff} year${diff > 1 ? 's' : ''} ${older ? 'older' : 'younger'} than me.`,
  )
  const cSex = pick(['f', 'm'] as const)
  const C = draw(cSex)
  say(
    `${S} har en ${cSex === 'f' ? 'datter' : 'søn'}, der hedder ${C}.`,
    `${S} has a ${cSex === 'f' ? 'daughter' : 'son'} called ${C}.`,
  )

  // ---------- Questions ----------
  const pool: StoryQuestion[] = []
  const withOwner = (rel: string, owner: string, pron: string) => [rel, `${pron} ${rel}`, `${genitive(owner)} ${rel}`]

  pool.push({
    q: `Hvor gammel er ${S}?`,
    answers: [numberToDanish(sAge), `${sPron.toLowerCase()} er ${numberToDanish(sAge)}`, `${sPron.toLowerCase()} er ${numberToDanish(sAge)} år`],
    full: sentences(`{${S}|${sPron}} er ${numberToDanish(sAge)}{ år| år gammel|}.`),
    en: `How old is ${S}?`,
  })
  pool.push({
    q: `Hvad hedder ${genitive(S)} far?`,
    answers: [F, `han hedder ${F}`],
    full: sentences(`{Han|${genitive(S)} far} hedder ${F}.`),
    en: `What is ${S}'s father called?`,
  })
  pool.push({
    q: `Hvad er ${G} for ${N}?`,
    answers: withOwner(gRel, N, nHis),
    full: sentences(`{${G}|${gSex === 'f' ? 'Hun' : 'Han'}} er {${nHis}|${genitive(N)}} ${gRel}.`),
    en: `What is ${G} to ${N}?`,
    almost: {
      answers: [gSex === 'f' ? 'bedstemor' : 'bedstefar', `${nHis} ${gSex === 'f' ? 'bedstemor' : 'bedstefar'}`],
      hint: `Be precise: ${G} is ${genitive(parentName)} ${gWord}, so ${gRel}.`,
    },
  })
  const auntUncle = RELATIONS[sSex === 'f' ? 'mor' : 'far'][nSex === 'f' ? 'søster' : 'bror'].da
  pool.push({
    q: `Hvad er ${N} for ${C}?`,
    answers: withOwner(auntUncle, C, cSex === 'f' ? 'hendes' : 'hans'),
    full: sentences(`{${N}|${nSex === 'f' ? 'Hun' : 'Han'}} er {${cSex === 'f' ? 'hendes' : 'hans'}|${genitive(C)}} ${auntUncle}.`),
    en: `What is ${N} to ${C}?`,
    almost: {
      answers: [nSex === 'f' ? 'tante' : 'onkel'],
      hint: `Be precise: ${C}'s ${sSex === 'f' ? 'mother' : 'father'} is ${genitive(N)} ${sWord}, so ${auntUncle}.`,
    },
  })
  const cGrandma = sSex === 'f' ? 'mormor' : 'farmor'
  pool.push({
    q: `Hvad hedder ${genitive(C)} ${cGrandma}?`,
    answers: [M, `hun hedder ${M}`],
    full: sentences(`{Hun|${genitive(C)} ${cGrandma}} hedder ${M}.`),
    en: `What is ${C}'s grandmother (${cGrandma}) called?`,
  })
  pool.push({
    q: `Hvor bor ${genitive(N)} forældre?`,
    answers: [`i ${city2}`, city2, `de bor i ${city2}`],
    full: sentences(`{De|${genitive(N)} forældre} bor i ${city2}.`),
    en: `Where do ${N}'s parents live?`,
  })
  pool.push({
    q: `Hvor mange børn har ${N}?`,
    answers:
      kidCount === 0
        ? ['ingen', `${nHis === 'hendes' ? 'hun' : 'han'} har ingen børn`, 'nul']
        : kidCount === 1
          ? ['et', 'et barn', 'en']
          : ['to', 'to børn'],
    full: sentences(`{${N}|${nSex === 'f' ? 'Hun' : 'Han'}} har ${['{ingen|ikke nogen} børn', `{et barn|en ${kids[0]?.sex === 'f' ? 'datter' : 'søn'}}`, 'to børn'][kidCount]}.`),
    en: `How many children does ${N} have?`,
  })
  if (kidCount > 0) {
    const k = kids[0]
    const kidGrandma = nSex === 'f' ? 'mormor' : 'farmor'
    pool.push({
      q: `Hvad er ${M} for ${k.name}?`,
      answers: withOwner(kidGrandma, k.name, k.sex === 'f' ? 'hendes' : 'hans'),
      full: sentences(`{${M}|Hun} er {${k.sex === 'f' ? 'hendes' : 'hans'}|${genitive(k.name)}} ${kidGrandma}.`),
      en: `What is ${M} to ${k.name}?`,
      almost: { answers: ['bedstemor'], hint: `Be precise: ${M} is ${genitive(k.name)} ${nSex === 'f' ? 'mother' : 'father'}'s mother, so ${kidGrandma}.` },
    })
    const cousin = cSex === 'f' ? 'kusine' : 'fætter'
    pool.push({
      q: `Hvad er ${C} for ${k.name}?`,
      answers: withOwner(cousin, k.name, k.sex === 'f' ? 'hendes' : 'hans'),
      full: sentences(`{${C}|${cSex === 'f' ? 'Hun' : 'Han'}} er {${k.sex === 'f' ? 'hendes' : 'hans'}|${genitive(k.name)}} ${cousin}.`),
      en: `What is ${C} to ${k.name}?`,
    })
  }
  if (kidCount === 2) {
    const [a, b] = kids
    const oldest = a.age > b.age ? a.name : b.name
    pool.push({
      q: `Hvem er ældst, ${a.name} eller ${b.name}?`,
      answers: [oldest, `${oldest} er ældst`],
      full: sentences(`${oldest} er ældst.`, `Det er ${oldest}.`),
      en: `Who is the oldest, ${a.name} or ${b.name}?`,
    })
  }

  return { da, en, questions: pool }
}

export const familie: UnitContent = {
  drills: [possessiveDrill, possessiveDrill, pluralDrill, ageDrill, relationDrill, relationDrill],
  story: familyStory,
}
