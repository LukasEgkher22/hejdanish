// Generated drills for the Danish to Go 1 grammar units (prepositions, verbs, nouns, adjectives,
// short answers and word order, countries, time expressions, money and addresses).

import { ADJECTIVES, COUNTRIES, NOUNS, VERBS } from '../../data/dtg1Lists'
import { acceptedDanishNumbers, numberToDanish } from '../numbers'
import { nameDrawer, pick, randomInt, type Sex, pronouns } from '../random'
import { DAYS } from './tid'
import { oneOf, sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

// ---------- Prepositions ----------

interface PrepItem {
  prep: string
  place: string
  en: string
  why: string
}

const LIVE_PLACES: PrepItem[] = [
  ...['Frankrig', 'Japan', 'Danmark', 'Tyskland', 'Polen', 'Spanien', 'Filippinerne'].map((p) => ({
    prep: 'i',
    place: p,
    en: p,
    why: p === 'Filippinerne' ? 'an island nation counts as a country: i' : 'countries take i',
  })),
  ...['Århus', 'Odense', 'Ringsted', 'Sydney', 'Mumbai', 'Ribe'].map((p) => ({ prep: 'i', place: p, en: p, why: 'towns and cities take i' })),
  ...['Bornholm', 'Fyn', 'Sjælland', 'Kreta', 'Mallorca', 'Ærø', 'Island'].map((p) => ({ prep: 'på', place: p, en: p, why: 'islands take på' })),
  ...['Amager', 'Frederiksberg', 'Christianshavn', 'Islands Brygge', 'Østerbro', 'Nørrebro', 'Vesterbro'].map((p) => ({
    prep: 'på',
    place: p,
    en: p,
    why: 'these Copenhagen areas take på',
  })),
  ...['centrum', 'indre by', 'Valby', 'Vanløse', 'Brønshøj', 'Sydhavnen'].map((p) => ({ prep: 'i', place: p, en: p, why: 'these Copenhagen areas take i' })),
]

const GO_PLACES: PrepItem[] = [
  ...['arbejde', 'café', 'bar', 'restaurant', 'biblioteket', 'museum', 'posthuset', 'kursus'].map((p) => ({ prep: 'på', place: p, en: p, why: 'på + places you go to for a purpose' })),
  ...['tennis', 'fodbold', 'fitness', 'dans', 'dansk', 'møde', 'fest', 'fødselsdag', 'koncert'].map((p) => ({ prep: 'til', place: p, en: p, why: 'til + activities and events' })),
  ...['biografen', 'teatret', 'byen', 'svømmehallen', 'kiosken', 'supermarkedet', 'Netto'].map((p) => ({ prep: 'i', place: p, en: p, why: 'i + these buildings and shops' })),
]

const WORK_PLACES: PrepItem[] = [
  ...['Novo Nordisk', 'Lego', 'Mærsk', 'Vestas', 'Danske Bank', 'DSB', 'Magasin', 'Københavns Lufthavn'].map((p) => ({
    prep: 'i',
    place: p,
    en: p,
    why: 'companies, shops, banks: i',
  })),
  ...['DTU', 'CBS', 'Københavns Universitet', 'Rigshospitalet', 'Politiken', 'Studieskolen', 'et kontor', 'en tegnestue'].map((p) => ({
    prep: 'på',
    place: p,
    en: p,
    why: 'schools, universities, hospitals, newspapers, offices: på',
  })),
]

const PEOPLE_PLACES = [
  { da: 'lægen', en: 'the doctor' },
  { da: 'tandlægen', en: 'the dentist' },
  { da: 'frisøren', en: 'the hairdresser' },
  { da: 'bageren', en: 'the baker' },
  { da: 'min mor', en: 'my mother' },
  { da: 'Peter', en: 'Peter' },
]

function livePrepDrill(): GeneratedCloze {
  const p = pick(LIVE_PLACES)
  const sub = pick([
    { da: 'Jeg bor', en: 'I live' },
    { da: 'Hun bor', en: 'She lives' },
    { da: 'Vi har et sommerhus', en: 'We have a summer house' },
    { da: 'Han arbejder', en: 'He works' },
  ])
  return { text: `${sub.da} ___ ${p.place}.`, hint: '(i or på?)', en: `${sub.en} in/on ${p.en}. Rule: ${p.why}.`, answers: [p.prep] }
}

function goPrepDrill(): GeneratedCloze {
  const p = pick(GO_PLACES)
  const t = pick([
    { da: 'Jeg skal', en: 'I am going to' },
    { da: 'I går var jeg', en: 'Yesterday I was at' },
    { da: 'Hun har været', en: 'She has been at' },
  ])
  return { text: `${t.da} ___ ${p.place}.`, hint: '(på, til or i?)', en: `Rule: ${p.why}.`, answers: [p.prep] }
}

function workPrepDrill(): GeneratedCloze {
  const p = pick(WORK_PLACES)
  const verb = /universitet|DTU|CBS|Studieskolen/.test(p.place)
    ? pick([
        { da: 'Jeg læser', en: 'I study' },
        { da: 'Hun går', en: 'She goes' },
      ])
    : pick([
        { da: 'Jeg arbejder', en: 'I work' },
        { da: 'Min mand arbejder', en: 'My husband works' },
      ])
  return { text: `${verb.da} ___ ${p.place}.`, hint: '(i or på?)', en: `${verb.en} at ${p.en}. Rule: ${p.why}.`, answers: [p.prep] }
}

function hosTilDrill(): GeneratedCloze {
  const p = pick(PEOPLE_PLACES)
  const isPerson = p.da === 'min mor' || p.da === 'Peter'
  return pick([
    { text: `Jeg var ___ ${p.da} i går.`, hint: '(at)', en: `I was at ${p.en}'s yesterday.`, answers: ['hos'] },
    { text: `Jeg skal ___ ${p.da} i morgen.`, hint: '(to)', en: `I am going to ${p.en}'s tomorrow.`, answers: ['til'] },
    ...(isPerson
      ? [
          { text: `Jeg var hjemme ___ ${p.da} i weekenden.`, hint: '(at)', en: `I was at ${p.en}'s at the weekend.`, answers: ['hos'] },
          { text: `Jeg skal hjem ___ ${p.da} på lørdag.`, hint: '(to)', en: `I am going to ${p.en}'s on Saturday.`, answers: ['til'] },
        ]
      : []),
  ])
}

function prepQuestion(): StoryQuestion {
  const p = pick([...LIVE_PLACES, ...WORK_PLACES])
  const other = p.prep === 'i' ? 'på' : 'i'
  const [a, b] = Math.random() < 0.5 ? [p.prep, other] : [other, p.prep]
  return {
    q: `Hedder det "${a} ${p.place}" eller "${b} ${p.place}"?`,
    answers: [`${p.prep} ${p.place}`, p.prep],
    en: `Which is right: "${a} ${p.place}" or "${b} ${p.place}"?`,
    almost: undefined,
  }
}

/** A week in someone's calendar: where were they, where are they going? */
function weekPrepStory(): Story {
  const { say, da, en } = storyWriter()
  const name = nameDrawer()
  const sex: Sex = Math.random() < 0.5 ? 'f' : 'm'
  const n = name(sex)
  const p = pronouns(sex)
  const home = pick(LIVE_PLACES.filter((x) => x.why.includes('Copenhagen')))
  const work = pick(WORK_PLACES)
  const sport = pick(GO_PLACES.filter((x) => x.prep === 'til' && ['tennis', 'fodbold', 'fitness', 'dans'].includes(x.place)))
  const evening = pick(GO_PLACES.filter((x) => x.prep === 'i' && ['biografen', 'teatret', 'byen'].includes(x.place)))
  const doctor = pick(PEOPLE_PLACES.slice(0, 3))

  say(`${n} bor ${home.prep} ${home.place} i København.`, `${n} lives in ${home.en} in Copenhagen.`)
  say(`${p.Sub} arbejder ${work.prep} ${work.place}.`, `${p.En} works at ${work.en}.`)
  say(`Om mandagen går ${p.sub} til ${sport.place}.`, `On Mondays ${p.en} goes to ${sport.en}.`)
  say(`I tirsdags var ${p.sub} hos ${doctor.da}.`, `Last Tuesday ${p.en} was at ${doctor.en}'s.`)
  say(`På fredag skal ${p.sub} ${evening.prep} ${evening.place} med en kollega.`, `On Friday ${p.en} is going to ${evening.en} with a colleague.`)
  say(`I weekenden skal ${p.sub} hjem til sin mor.`, `At the weekend ${p.en} is going to ${p.enHis} mother's.`)

  return {
    da,
    en,
    questions: [
      { q: `Hvor bor ${n}?`, answers: [`${home.prep} ${home.place}`, home.place, `${p.sub} bor ${home.prep} ${home.place}`], full: sentences(`{${n}|${p.Sub}} bor ${home.prep} ${home.place}{| i København}.`), en: `Where does ${n} live?` },
      { q: `Hvor arbejder ${p.sub}?`, answers: [`${work.prep} ${work.place}`, `${p.sub} arbejder ${work.prep} ${work.place}`], full: sentences(`{${p.Sub}|${n}} arbejder ${work.prep} ${work.place}.`), en: `Where does ${p.en} work?` },
      { q: `Hvad går ${p.sub} til om mandagen?`, answers: [sport.place, `til ${sport.place}`, `${p.sub} går til ${sport.place}`], full: sentences(`{${p.Sub}|${n}} går til ${sport.place}{| om mandagen}.`, `Om mandagen går {${p.sub}|${n}} til ${sport.place}.`), en: `What does ${p.en} do on Mondays?` },
      { q: `Hvor var ${p.sub} i tirsdags?`, answers: [`hos ${doctor.da}`, `${p.sub} var hos ${doctor.da}`], full: sentences(`{${p.Sub}|${n}} var hos ${doctor.da}{| i tirsdags}.`, `I tirsdags var {${p.sub}|${n}} hos ${doctor.da}.`), en: `Where was ${p.en} last Tuesday?`, almost: { answers: [`til ${doctor.da}`], hint: 'No movement – use hos.' } },
      { q: `Hvor skal ${p.sub} hen på fredag?`, answers: [`${evening.prep} ${evening.place}`, `${p.sub} skal ${evening.prep} ${evening.place}`], full: sentences(`{${p.Sub}|${n}} skal {|på fredag }${evening.prep} ${evening.place}{| på fredag}{| med en kollega}.`, `På fredag skal {${p.sub}|${n}} ${evening.prep} ${evening.place}{| med en kollega}.`), en: `Where is ${p.en} going on Friday?` },
      { q: `Hvor skal ${p.sub} hen i weekenden?`, answers: ['hjem til sin mor', 'til sin mor', 'hjem til hendes mor', 'hjem til hans mor', 'til sin mor'], full: sentences(`{${p.Sub}|${n}} skal {hjem |}til sin mor{| i weekenden}.`, `I weekenden skal {${p.sub}|${n}} {hjem |}til sin mor.`), en: `Where is ${p.en} going at the weekend?` },
    ],
  }
}

// ---------- Verbs ----------

const NO_PAST_DRILL = new Set(['koste', 'synes', 'regne', 'sne', 'lyde', 'smutte', 'glæde sig'])

/** "I går ___ jeg. (læse)" etc. The sentence tells the tense. */
function verbFormDrill(): GeneratedCloze {
  const v = pick(VERBS.filter((x) => !NO_PAST_DRILL.has(x.inf) && !x.inf.includes(' ')))
  const s = pick([
    { da: 'jeg', en: 'I' },
    { da: 'hun', en: 'she' },
    { da: 'vi', en: 'we' },
  ])
  switch (randomInt(0, 3)) {
    case 0:
      return { text: `I går ___ ${s.da} ikke.`, hint: `(${v.inf}, past)`, en: `Past tense of at ${v.inf} (to ${v.en}).`, answers: [v.past] }
    case 1: {
      const [aux, part] = v.perfect.split(' ')
      return {
        text: `${s.da === 'jeg' ? 'Jeg' : s.da === 'hun' ? 'Hun' : 'Vi'} ${aux} ikke ___ i dag.`,
        hint: `(${v.inf}, present perfect)`,
        en: `Present perfect of at ${v.inf} (to ${v.en}): ${aux} + participle.`,
        answers: [part],
      }
    }
    case 2: {
      const w = pick(VERBS.filter((x) => ['arbejde', 'cykle', 'læse', 'træne', 'skrive', 'spille', 'studere', 'snakke', 'sejle', 'chatte', 'komme', 'gå'].includes(x.inf)))
      return { text: `Om mandagen ___ ${s.da}.`, hint: `(${w.inf}, present)`, en: `On Mondays ${s.en} ${w.en}${s.en === 'she' ? 's' : ''}.`, answers: [w.present] }
    }
    default:
      return { text: '___!', hint: `(${v.inf}, imperative)`, en: `Imperative of at ${v.inf} (to ${v.en}): usually the infinitive without the last -e.`, answers: v.imperative === '-' ? [v.inf] : [v.imperative] }
  }
}

function verbFormQuestion(): StoryQuestion {
  const v = pick(VERBS.filter((x) => x.imperative !== '-'))
  return pick([
    { q: `Hvad er datid af "${v.inf}"?`, answers: [v.past], en: `What is the past tense of "${v.inf}" (to ${v.en})?` },
    { q: `Hvad er førnutid af "${v.inf}"?`, answers: [v.perfect], en: `What is the present perfect of "${v.inf}" (to ${v.en})?` },
    { q: `Hvad er nutid af "${v.inf}"?`, answers: [v.present], en: `What is the present tense of "${v.inf}" (to ${v.en})?` },
  ])
}

/** Modal + infinitive: "Jeg kan ikke ___ i dag. (komme)" */
function modalDrill(): GeneratedCloze {
  const v = pick(VERBS.filter((x) => !x.inf.includes(' ') && !['have', 'koste', 'regne', 'sne', 'lyde', 'synes'].includes(x.inf)))
  const m = pick([
    { da: 'kan', en: 'can' },
    { da: 'vil', en: 'wants to' },
    { da: 'skal', en: 'has to' },
    { da: 'må', en: 'may' },
  ])
  return { text: `Hun ${m.da} ___ i morgen.`, hint: `(${v.inf})`, en: `After ${m.da} comes the infinitive, without "at".`, answers: [v.inf] }
}

// ---------- Nouns ----------

const REGULAR_NOUNS = NOUNS

const THINGS = NOUNS.filter((n) =>
  ['bil', 'bog', 'bord', 'cykel', 'computer', 'kop', 'lampe', 'sofa', 'stol', 'telefon', 'ur', 'hus', 'lejlighed', 'køkken', 'kamera', 'tæppe', 'pose', 'kuglepen', 'blyant', 'værelse', 'båd', 'have'].includes(n.da),
)

function definiteDrill(): GeneratedCloze {
  const n = pick(THINGS)
  return {
    text: `Vi har ${n.gender} ${n.da}. ___ er ny.`.replace(' er ny', n.gender === 'et' ? ' er nyt' : ' er ny'),
    hint: `(the ${n.en.split(' / ')[0]})`,
    en: `We have a ${n.en.split(' / ')[0]}. The ${n.en.split(' / ')[0]} is new.`,
    answers: [n.definite[0].toUpperCase() + n.definite.slice(1)],
  }
}

function pluralDrill(): GeneratedCloze {
  const n = pick(REGULAR_NOUNS.filter((x) => x.plural !== x.da || Math.random() < 0.3))
  const k = randomInt(2, 6)
  return {
    text: `Der er ${numberToDanish(k)} ___ her.`,
    hint: `(${k} × ${n.da})`,
    en: `There are ${k} ${n.en.split(' / ')[0]}(s) here.`,
    answers: [n.plural],
  }
}

function genderQuestion(): StoryQuestion {
  const n = pick(REGULAR_NOUNS)
  return pick([
    { q: `Hedder det "en ${n.da}" eller "et ${n.da}"?`, answers: [`${n.gender} ${n.da}`, n.gender], en: `Is it "en ${n.da}" or "et ${n.da}"? (${n.en})` },
    { q: `Hvad er flertal af "${n.gender} ${n.da}"?`, answers: [n.plural, `to ${n.plural}`], en: `What is the plural of "${n.gender} ${n.da}" (${n.en})?` },
    { q: `Hvad er bestemt form af "${n.gender} ${n.da}"?`, answers: [n.definite], en: `What is the definite form of "${n.gender} ${n.da}" (${n.en})?` },
  ])
}

const UNCOUNTABLE = [
  { da: 'vin', unit: 'en flaske', en: 'a bottle of wine' },
  { da: 'vand', unit: 'et glas', en: 'a glass of water' },
  { da: 'mælk', unit: 'en liter', en: 'a litre of milk' },
  { da: 'mel', unit: 'et kilo', en: 'a kilo of flour' },
  { da: 'kaffe', unit: 'en kop', en: 'a cup of coffee' },
  { da: 'pesto', unit: 'et glas', en: 'a jar of pesto' },
  { da: 'kage', unit: 'et stykke', en: 'a piece of cake' },
]

function containerDrill(): GeneratedCloze {
  const u = pick(UNCOUNTABLE)
  const [art, cont] = u.unit.split(' ')
  return { text: `Jeg vil gerne have ${art} ___ ${u.da}.`, hint: `(${u.en})`, en: `I would like ${u.en}.`, answers: [cont] }
}

// ---------- Adjectives ----------

/** Nouns with adjectives that make sense for them, so the drill never asks for "a cold chair". */
const ADJ_PAIRS: Record<string, string[]> = {
  bil: ['stor', 'lille', 'ny', 'gammel', 'dyr', 'billig', 'hurtig', 'grim', 'praktisk'],
  hus: ['stor', 'lille', 'ny', 'gammel', 'dyr', 'billig', 'smuk', 'grim', 'moderne', 'hyggelig', 'kold', 'varm'],
  lejlighed: ['stor', 'lille', 'ny', 'gammel', 'dyr', 'billig', 'moderne', 'hyggelig'],
  køkken: ['stor', 'lille', 'ny', 'gammel', 'moderne', 'praktisk', 'hyggelig'],
  by: ['stor', 'lille', 'gammel', 'smuk', 'hyggelig', 'kedelig', 'dyr', 'international', 'historisk'],
  have: ['stor', 'lille', 'smuk', 'dejlig', 'hyggelig'],
  stol: ['ny', 'gammel', 'dyr', 'billig', 'komfortabel', 'grim', 'moderne'],
  sofa: ['stor', 'lille', 'ny', 'gammel', 'dyr', 'billig', 'komfortabel', 'grim'],
  café: ['lille', 'ny', 'hyggelig', 'dyr', 'billig', 'typisk'],
  restaurant: ['ny', 'dyr', 'billig', 'god', 'dårlig', 'berømt', 'international'],
  museum: ['stor', 'lille', 'ny', 'gammel', 'interessant', 'berømt', 'kedelig', 'spændende'],
  kamera: ['ny', 'gammel', 'dyr', 'billig', 'god', 'praktisk'],
  cykel: ['ny', 'gammel', 'dyr', 'billig', 'hurtig', 'praktisk'],
  værelse: ['stor', 'lille', 'kold', 'varm', 'hyggelig', 'moderne'],
  park: ['stor', 'lille', 'smuk', 'dejlig', 'berømt'],
}
const ADJ_NOUNS = NOUNS.filter((n) => n.da in ADJ_PAIRS)

function adjectiveFormDrill(): GeneratedCloze {
  const n = pick(ADJ_NOUNS)
  const a = pick(ADJECTIVES.filter((x) => ADJ_PAIRS[n.da].includes(x.n)))
  switch (randomInt(0, 2)) {
    case 0:
      return { text: `Det er ${n.gender} ___ ${n.da}.`, hint: `(${a.en})`, en: `It is a ${a.en} ${n.en}. ${n.gender}-word → ${n.gender === 'et' ? 't-form' : 'no ending'}.`, answers: [n.gender === 'et' ? a.t : a.n] }
    case 1:
      return { text: `${n.definite[0].toUpperCase()}${n.definite.slice(1)} er ___.`, hint: `(${a.en})`, en: `The ${n.en} is ${a.en}. ${n.gender}-word → ${n.gender === 'et' ? 't-form' : 'no ending'}.`, answers: [n.gender === 'et' ? a.t : a.n] }
    default:
      return { text: `Der er mange ___ ${n.plural} her.`, hint: `(${a.en})`, en: `There are many ${a.en} ${n.en}s here. Plural → e-form.`, answers: [a.plural] }
  }
}

function adjectiveQuestion(): StoryQuestion {
  const a = pick(ADJECTIVES)
  return pick([
    { q: `Hvad er t-formen af "${a.n}"?`, answers: [a.t], en: `What is the t-form of "${a.n}" (${a.en})?` },
    { q: `Hvad er flertal af "${a.n}"?`, answers: [a.plural], en: `What is the plural form of "${a.n}" (${a.en})?` },
  ])
}

// ---------- Short answers and word order ----------

const SA_VERBS = [
  { q: 'Kan', rest: 'tale tysk', short: 'kan', past: false },
  { q: 'Vil', rest: 'have kaffe', short: 'vil', past: false },
  { q: 'Skal', rest: 'på arbejde i morgen', short: 'skal', past: false },
  { q: 'Må', rest: 'få din adresse', short: 'må', past: false },
  { q: 'Har', rest: 'en bil', short: 'har', past: false },
  { q: 'Er', rest: 'gift', short: 'er', past: false },
  { q: 'Var', rest: 'på arbejde i går', short: 'var', past: true },
  { q: 'Havde', rest: 'travlt i går', short: 'havde', past: true },
  { q: 'Bor', rest: 'i Århus', short: 'gør', past: false },
  { q: 'Studerer', rest: 'matematik', short: 'gør', past: false },
  { q: 'Går', rest: 'til dansk', short: 'gør', past: false },
  { q: 'Kommer', rest: 'til festen', short: 'gør', past: false },
  { q: 'Boede', rest: 'i Berlin', short: 'gjorde', past: true },
  { q: 'Arbejdede', rest: 'i weekenden', short: 'gjorde', past: true },
  { q: 'Så', rest: 'filmen', short: 'gjorde', past: true },
] as const

const SA_PEOPLE = [
  { q: 'du', a: 'jeg' },
  { q: 'I', a: 'vi' },
  { q: 'Peter', a: 'han' },
  { q: 'Maria', a: 'hun' },
  { q: 'dine forældre', a: 'de' },
] as const

/** Full short answer: type "det gør jeg". */
function shortAnswerQuestion(): StoryQuestion {
  const v = pick(SA_VERBS)
  const s = pick(SA_PEOPLE.filter((x) => !(v.q === 'Må' && x.q === 'I')))
  const yes = Math.random() < 0.5
  const ans = `${yes ? 'ja' : 'nej'} det ${v.short} ${s.a}${yes ? '' : ' ikke'}`
  return {
    q: `${v.q} ${s.q} ${v.rest}? (${yes ? 'ja' : 'nej'})`,
    answers: [ans, ans.replace(/^(ja|nej) /, '$1, ')],
    en: `Answer with a short answer (${yes ? 'yes' : 'no'}).`,
  }
}

function shortAnswerVerbDrill(): GeneratedCloze {
  const v = pick(SA_VERBS)
  const s = pick(SA_PEOPLE)
  return { text: `${v.q} ${s.q} ${v.rest}? – Ja, det ___ ${s.a}.`, hint: '(short answer)', en: 'Short answer: repeat kan/vil/skal/må/har/er, otherwise gør (past: gjorde).', answers: [v.short] }
}

/** Inversion: two gaps, verb + subject. */
function inversionDrill(): GeneratedCloze {
  const start = pick([
    { da: 'I dag', en: 'Today' },
    { da: 'I morgen', en: 'Tomorrow' },
    { da: 'Om aftenen', en: 'In the evenings' },
    { da: 'Nogle gange', en: 'Sometimes' },
    { da: 'På arbejde', en: 'At work' },
    { da: 'Måske', en: 'Maybe' },
  ])
  const s = pick([
    { da: 'jeg', en: 'I' },
    { da: 'vi', en: 'we' },
    { da: 'Maria', en: 'Maria' },
  ])
  const v = pick([
    { da: 'taler', rest: 'dansk', en: 'speak(s) Danish' },
    { da: 'spiser', rest: 'pizza', en: 'eat(s) pizza' },
    { da: 'tager', rest: 'bussen', en: 'take(s) the bus' },
    { da: 'har', rest: 'travlt', en: 'is/are busy' },
  ])
  return { text: `${start.da} ___ ${v.rest}.`, hint: `(${s.en} + ${v.da})`, en: `${start.en} … The sentence starts with "${start.da}", so the verb comes before the subject.`, answers: [`${v.da} ${s.da}`] }
}

/** Where does the adverb go? "Han ___ tale russisk. (kan + ikke)" → kan ikke */
function adverbDrill(): GeneratedCloze {
  const adv = pick([
    { da: 'ikke', en: 'not' },
    { da: 'også', en: 'also' },
    { da: 'altid', en: 'always' },
    { da: 'aldrig', en: 'never' },
  ])
  if (Math.random() < 0.5) {
    const modalAdv = pick([
      { da: 'ikke', en: 'not' },
      { da: 'også', en: 'also' },
      { da: 'godt', en: '(really) can' },
      { da: 'kun', en: 'only' },
      { da: 'heller ikke', en: 'not … either' },
    ])
    const subj = pick(['Han', 'Vi', 'Min mor'])
    return { text: `${subj} ___ tale russisk.`, hint: `(kan + ${modalAdv.da})`, en: `Verb 1 (kan), then the adverb (${modalAdv.en}), then verb 2 (tale).`, answers: [`kan ${modalAdv.da}`] }
  }
  return { text: 'Om søndagen ___ ___ til fodbold.', hint: `(går + vi + ${adv.da})`, en: `On Sundays we (${adv.en}) go to football. Verb – subject – adverb.`, answers: [`går vi ${adv.da}`] }
}

// ---------- Countries ----------

function countryDrill(): GeneratedCloze {
  const c = pick(COUNTRIES)
  switch (randomInt(0, 2)) {
    case 0:
      return { text: `Han kommer fra ${c.da}. Han er ___.`, hint: '(nationality)', en: `He comes from ${c.en}.`, answers: [c.person] }
    case 1:
      return { text: `I ${c.da} taler man ___.`, hint: '(language)', en: `What language do they speak in ${c.en}?`, answers: [c.lang] }
    default:
      return { text: `Hun er ${c.person}. Hun kommer fra ___.`, hint: '(country)', en: `She is from ${c.en}.`, answers: [c.da] }
  }
}

function countryQuestion(): StoryQuestion {
  const c = pick(COUNTRIES)
  return pick([
    { q: `Hvad hedder en person fra ${c.da}?`, answers: [c.person, `en ${c.person}`], en: `What do you call a person from ${c.en}?` },
    { q: `Hvilket sprog taler man i ${c.da}?`, answers: [c.lang, `man taler ${c.lang}`], en: `Which language do they speak in ${c.en}?` },
  ])
}

// ---------- Time expressions ----------

function dayExpressionDrill(): GeneratedCloze {
  const d = pick(DAYS)
  return pick([
    { text: `Jeg var hos lægen i ___.`, hint: `(last ${d.en})`, en: `I was at the doctor's last ${d.en}.`, answers: [`${d.da}s`] },
    { text: `Vi ses ___ ${d.da}.`, hint: `(next ${d.en})`, en: `See you on ${d.en}.`, answers: ['på'] },
    { text: `Hun går til yoga om ___.`, hint: `(every ${d.en})`, en: `She does yoga on ${d.en}s.`, answers: [`${d.da}en`] },
  ])
}

function periodDrill(): GeneratedCloze {
  return pick([
    { text: 'Vi var i Spanien i ___ uge.', hint: '(last)', en: 'We were in Spain last week.', answers: ['sidste'] },
    { text: 'Jeg skal på kursus i ___ måned.', hint: '(next)', en: 'I am going on a course next month.', answers: ['næste'] },
    { text: 'Hvad skal du lave i ___ uge?', hint: '(this)', en: 'What are you doing this week?', answers: ['denne'] },
    { text: '___ år var vi på Bornholm.', hint: '(last)', en: 'Last year we were on Bornholm.', answers: ['sidste'] },
    { text: 'Vi skal giftes ___ år!', hint: '(next)', en: 'We are getting married next year!', answers: ['næste'] },
  ])
}

function iSidenDrill(): GeneratedCloze {
  if (Math.random() < 0.5) {
    const n = randomInt(2, 11)
    const u = pick([
      { da: 'år', en: 'years' },
      { da: 'måneder', en: 'months' },
      { da: 'uger', en: 'weeks' },
      { da: 'timer', en: 'hours' },
    ])
    return { text: `Jeg har arbejdet her ___ ${numberToDanish(n)} ${u.da}.`, hint: '(for)', en: `I have worked here for ${n} ${u.en}.`, answers: ['i'] }
  }
  const since = pick([
    { da: String(randomInt(2005, 2025)), en: '' },
    { da: 'januar', en: 'January' },
    { da: 'klokken ni', en: "nine o'clock" },
    { da: 'i sommer', en: 'the summer' },
  ])
  return { text: `Jeg har arbejdet her ___ ${since.da}.`, hint: '(since)', en: `I have worked here since ${since.en || since.da}.`, answers: ['siden'] }
}

function halfDrill(): GeneratedCloze {
  const u = pick([
    { da: 'time', g: 'en', en: 'hour' },
    { da: 'dag', g: 'en', en: 'day' },
    { da: 'uge', g: 'en', en: 'week' },
    { da: 'måned', g: 'en', en: 'month' },
    { da: 'år', g: 'et', en: 'year' },
    { da: 'minut', g: 'et', en: 'minute' },
  ])
  switch (randomInt(0, 2)) {
    case 0:
      return { text: `Det tager ___ ${u.da}.`, hint: '(1½)', en: `It takes one and a half ${u.en}s.`, answers: [u.g === 'et' ? 'halvandet' : 'halvanden'] }
    case 1:
      return { text: `Det tager to ___ ${u.da}.`, hint: '(2½: to … halv/halvt)', en: `It takes two and a half ${u.en}s.`, answers: [u.g === 'et' ? 'et halvt' : 'en halv'] }
    default:
      return u.da === 'uge' || u.da === 'måned'
        ? { text: `Det tager to ___.`, hint: `(2 ${u.en}s)`, en: `It takes two ${u.en}s.`, answers: [u.da === 'uge' ? 'uger' : 'måneder'] }
        : { text: `Det tager ___ ${u.da}.`, hint: '(½)', en: `It takes half a${u.en === 'hour' ? 'n' : ''} ${u.en}.`, answers: [u.g === 'et' ? 'et halvt' : 'en halv'] }
  }
}

function partOfDayQuestion(): StoryQuestion {
  const h = randomInt(0, 23)
  const part =
    h >= 4 && h < 9 ? 'om morgenen' : h >= 9 && h < 12 ? 'om formiddagen' : h >= 12 && h < 18 ? 'om eftermiddagen' : h >= 18 ? 'om aftenen' : 'om natten'
  return {
    q: `Klokken er ${String(h).padStart(2, '0')}.00. Er det om morgenen, formiddagen, eftermiddagen, aftenen eller natten?`,
    answers: [part, part.replace('om ', ''), `det er ${part}`],
    en: `It is ${h}:00. Which part of the day is it?`,
  }
}

// ---------- Money and addresses ----------

function priceQuestion(): StoryQuestion {
  const kr = randomInt(11, 99)
  const half = Math.random() < 0.3
  const words = acceptedDanishNumbers(kr)
  return {
    q: `Hvordan siger man ${kr}${half ? ',50' : ''} kr.?`,
    answers: half ? words.flatMap((w) => [`${w} en halv krone`, `${w} en halv`]) : words.flatMap((w) => [`${w} kroner`, w]),
    en: `How do you say ${kr}${half ? '.50' : ''} kr. in Danish?`,
  }
}

function kosterBliverDrill(): GeneratedCloze {
  const n = pick(['en sandwich', 'en kop kaffe', 'et glas vin', 'en lampe', 'en stol'])
  return pick([
    { text: `Hvad ___ ${n}?`, hint: '(price of one thing)', en: `How much is ${n}?`, answers: ['koster'] },
    { text: `Det ___ ${randomInt(60, 400)} kroner i alt.`, hint: '(the total)', en: 'That comes to … kroner in total.', answers: ['bliver'] },
  ])
}

function changeStory(): Story {
  const { say, da, en } = storyWriter()
  const name = nameDrawer()
  const sex: Sex = Math.random() < 0.5 ? 'f' : 'm'
  const n = name(sex)
  const p = pronouns(sex)
  const items = [
    { da: 'en kop kaffe', price: randomInt(30, 45) },
    { da: 'et stykke kage', price: randomInt(35, 55) },
    { da: 'en sandwich', price: randomInt(55, 85) },
  ]
  const total = items.reduce((s, i) => s + i.price, 0)
  const pays = pick(['kontant', 'med dankort'])
  const paid = 200
  const street = pick(['Nørrebrogade', 'Vesterbrogade', 'Amagerbrogade', 'Østerbrogade'])
  const no = randomInt(2, 120)
  const floor = randomInt(1, 5)
  const side = pick([
    { short: 'th.', da: 'til højre' },
    { short: 'tv.', da: 'til venstre' },
  ])
  const floorWords = ['', 'første', 'anden', 'tredje', 'fjerde', 'femte']

  say(`${n} er på café på ${street}.`, `${n} is at a café on ${street}.`)
  items.forEach((i) => say(`${i.da[0].toUpperCase()}${i.da.slice(1)} koster ${i.price} kroner.`, `${i.da} costs ${i.price} kroner.`))
  say(`Tjeneren: Det bliver ${total} kroner. Skal det være kontant eller med dankort?`, `The waiter: That comes to ${total} kroner. Cash or card?`)
  if (pays === 'kontant') {
    say(`${n} betaler kontant med en tohundredkroneseddel.`, `${n} pays cash with a 200-krone note.`)
  } else {
    say(`${n} betaler med dankort, og det skal være på beløbet.`, `${n} pays by card, the exact amount.`)
  }
  say(`Bagefter går ${n} hjem. ${n} bor på ${street} ${no}, ${floor}. ${side.short}`, `Afterwards ${n} goes home. ${n} lives at ${street} ${no}, floor ${floor} ${side.da === 'til højre' ? 'right' : 'left'}.`)

  const qs: StoryQuestion[] = [
    { q: 'Hvad bliver det i alt?', answers: [...acceptedDanishNumbers(total), ...acceptedDanishNumbers(total).map((w) => `${w} kroner`), `${total} kroner`], full: sentences(`Det {bliver|koster} ${oneOf(acceptedDanishNumbers(total))} kroner{| i alt}.`), en: 'What is the total?' },
    { q: `Hvordan betaler ${n}?`, answers: pays === 'kontant' ? ['kontant', 'med kontanter'] : ['med dankort', 'dankort', 'med kort'], full: pays === 'kontant' ? sentences(`{${n}|${p.Sub}} betaler {kontant|med kontanter}.`) : sentences(`{${n}|${p.Sub}} betaler med {dankort|kort}.`), en: `How does ${n} pay?` },
    { q: `Hvilken sal bor ${n} på?`, answers: [floorWords[floor], `${floorWords[floor]} sal`, `på ${floorWords[floor]} sal`, `på ${floorWords[floor]}`], full: sentences(`{${n}|${p.Sub}} bor på ${floorWords[floor]} sal{| ${side.da}}.`), en: `Which floor does ${n} live on?` },
    { q: `Bor ${n} til højre eller til venstre?`, answers: [side.da], full: sentences(`{${n}|${p.Sub}} bor ${side.da}.`), en: `Does ${n} live on the right or on the left?` },
  ]
  if (pays === 'kontant') {
    const change = paid - total
    qs.push({
      q: `Hvor mange penge får ${n} tilbage?`,
      answers: [...acceptedDanishNumbers(change), ...acceptedDanishNumbers(change).map((w) => `${w} kroner`), `${change} kroner`, String(change)],
      full: sentences(`{${n}|${p.Sub}} får ${oneOf(acceptedDanishNumbers(change))} kroner tilbage.`),
      en: `How much change does ${n} get back?`,
    })
  }
  return { da, en, questions: qs }
}

function addressQuestion(): StoryQuestion {
  return pick([
    { q: 'Hvad betyder "st." i en adresse?', answers: ['stuen'], en: 'What does "st." mean in an address?' },
    { q: 'Hvad betyder "kl." i en adresse?', answers: ['kælderen', 'kælder'], en: 'What does "kl." mean in an address?' },
    { q: 'Hvad betyder "mf." i en adresse?', answers: ['midtfor'], en: 'What does "mf." mean in an address?' },
    { q: 'Hvad betyder "th." i en adresse?', answers: ['til højre'], en: 'What does "th." mean in an address?' },
    { q: 'Hvad betyder "tv." i en adresse?', answers: ['til venstre'], en: 'What does "tv." mean in an address?' },
    { q: 'Hvad hedder "-" på dansk?', answers: ['bindestreg'], en: 'What is "-" called in Danish?' },
    { q: 'Hvad hedder "/" på dansk?', answers: ['skråstreg'], en: 'What is "/" called in Danish?' },
    { q: 'Hvad hedder "." på dansk?', answers: ['punktum'], en: 'What is "." called in Danish?' },
  ])
}

function postcodeQuestion(): StoryQuestion {
  const a = randomInt(10, 99)
  const b = randomInt(10, 99)
  return {
    q: `Hvordan siger man postnummeret ${a}${b}?`,
    answers: acceptedDanishNumbers(a).flatMap((x) => acceptedDanishNumbers(b).map((y) => `${x} ${y}`)),
    en: `How do you say the postcode ${a}${b}? (in pairs)`,
  }
}

// ---------- Export ----------

export const dtg1Praep: UnitContent = {
  sessionWords: 4,
  drills: [livePrepDrill, livePrepDrill, goPrepDrill, goPrepDrill, workPrepDrill, hosTilDrill],
  questions: [prepQuestion],
  story: weekPrepStory,
}

export const dtg1Verber: UnitContent = {
  sessionWords: 5,
  drills: [verbFormDrill, verbFormDrill, verbFormDrill, modalDrill],
  questions: [verbFormQuestion],
}

export const dtg1Substantiver: UnitContent = {
  sessionWords: 6,
  drills: [definiteDrill, pluralDrill, pluralDrill, containerDrill],
  questions: [genderQuestion],
}

export const dtg1Adjektiver: UnitContent = {
  sessionWords: 4,
  drills: [adjectiveFormDrill, adjectiveFormDrill, adjectiveFormDrill],
  questions: [adjectiveQuestion],
}

export const dtg1Ordstilling: UnitContent = {
  sessionWords: 3,
  drills: [shortAnswerVerbDrill, shortAnswerVerbDrill, inversionDrill, adverbDrill],
  questions: [shortAnswerQuestion],
}

export const dtg1Lande: UnitContent = {
  sessionWords: 5,
  drills: [countryDrill, countryDrill],
  questions: [countryQuestion],
}

export const dtg1Tid: UnitContent = {
  sessionWords: 4,
  drills: [dayExpressionDrill, periodDrill, iSidenDrill, halfDrill],
  questions: [partOfDayQuestion],
}

export const dtg1Penge: UnitContent = {
  sessionWords: 4,
  drills: [kosterBliverDrill],
  questions: [priceQuestion, addressQuestion, postcodeQuestion],
  story: changeStory,
}
