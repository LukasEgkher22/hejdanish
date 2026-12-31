// Generated drills and stories for the "Danish to Go 1" units (dtg1-p1 … dtg1-p6).
// The grammar follows the book; every sentence and story is written for this app.

import { acceptedDanishNumbers, acceptedDanishOrdinals, numberToDanish } from '../numbers'
import { MONTHS } from '../numberExercises'
import { aOrAn, cap, genitive, nameDrawer, pick, pickSome, pronouns, randomInt, type Sex } from '../random'
import { clockAnswers, DAYS, timeToDanish } from './tid'
import { oneOf, sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

// ---------- Shared word lists ----------

const PLACES_DK = [
  { da: 'København', en: 'Copenhagen' },
  { da: 'Århus', en: 'Aarhus' },
  { da: 'Odense', en: 'Odense' },
  { da: 'Ålborg', en: 'Aalborg' },
  { da: 'Ribe', en: 'Ribe' },
  { da: 'Skagen', en: 'Skagen' },
  { da: 'Roskilde', en: 'Roskilde' },
  { da: 'Esbjerg', en: 'Esbjerg' },
] as const

/** Places with their preposition: towns and countries take i, islands (and many Copenhagen areas) take på. */
const PREP_PLACES = [
  { da: 'Bornholm', prep: 'på', en: 'Bornholm', why: 'Bornholm is an island' },
  { da: 'Mallorca', prep: 'på', en: 'Mallorca', why: 'Mallorca is an island' },
  { da: 'Rømø', prep: 'på', en: 'Rømø', why: 'Rømø is an island' },
  { da: 'Ærø', prep: 'på', en: 'Ærø', why: 'Ærø is an island' },
  { da: 'Fyn', prep: 'på', en: 'Funen', why: 'Fyn is an island' },
  { da: 'Sjælland', prep: 'på', en: 'Zealand', why: 'Sjælland is an island' },
  { da: 'Island', prep: 'på', en: 'Iceland', why: 'Iceland is an island' },
  { da: 'Østerbro', prep: 'på', en: 'Østerbro', why: 'Copenhagen areas like Østerbro take på' },
  { da: 'Nørrebro', prep: 'på', en: 'Nørrebro', why: 'Copenhagen areas like Nørrebro take på' },
  { da: 'Vesterbro', prep: 'på', en: 'Vesterbro', why: 'Copenhagen areas like Vesterbro take på' },
  { da: 'Amager', prep: 'på', en: 'Amager', why: 'Amager is an island' },
  { da: 'Frederiksberg', prep: 'på', en: 'Frederiksberg', why: 'Frederiksberg takes på' },
  { da: 'Valby', prep: 'i', en: 'Valby', why: 'Valby takes i' },
  { da: 'Ribe', prep: 'i', en: 'Ribe', why: 'towns take i' },
  { da: 'Odense', prep: 'i', en: 'Odense', why: 'towns take i' },
  { da: 'Århus', prep: 'i', en: 'Aarhus', why: 'towns take i' },
  { da: 'Jylland', prep: 'i', en: 'Jutland', why: 'Jylland is not an island: i Jylland' },
  { da: 'Spanien', prep: 'i', en: 'Spain', why: 'countries take i' },
  { da: 'Tyskland', prep: 'i', en: 'Germany', why: 'countries take i' },
  { da: 'Paris', prep: 'i', en: 'Paris', why: 'cities take i' },
  { da: 'Thailand', prep: 'i', en: 'Thailand', why: 'countries take i' },
] as const

// ---------- P1: short answers, languages, the time ----------

const SHORT_ANSWER_SUBJECTS = [
  { q: 'du', a: 'jeg', en: 'you', enA: 'I' },
  { q: 'han', a: 'han', en: 'he', enA: 'he' },
  { q: 'hun', a: 'hun', en: 'she', enA: 'she' },
  { q: 'I', a: 'vi', en: 'you (plural)', enA: 'we' },
] as const

/** Questions with the verb they need in the short answer. "gør" stands in for most verbs. */
const SHORT_ANSWER_VERBS = [
  { q: 'Kan', rest: 'tale tysk', short: 'kan', en: 'Can {s} speak German?' },
  { q: 'Kan', rest: 'forstå svensk', short: 'kan', en: 'Can {s} understand Swedish?' },
  { q: 'Er', rest: 'gift', short: 'er', en: 'Are/Is {s} married?' },
  { q: 'Er', rest: 'dansker', short: 'er', en: 'Are/Is {s} Danish?' },
  { q: 'Har', rest: 'børn', short: 'har', en: 'Do/Does {s} have children?' },
  { q: 'Har', rest: 'en cykel', short: 'har', en: 'Do/Does {s} have a bike?' },
  { q: 'Vil', rest: 'have en kop kaffe', short: 'vil', en: 'Do/Does {s} want a cup of coffee?' },
  { q: 'Bor', rest: 'i København', short: 'gør', en: 'Do/Does {s} live in Copenhagen?' },
  { q: 'Taler', rest: 'fransk', short: 'gør', en: 'Do/Does {s} speak French?' },
  { q: 'Arbejder', rest: 'i weekenden', short: 'gør', en: 'Do/Does {s} work at weekends?' },
  { q: 'Kommer', rest: 'fra Polen', short: 'gør', en: 'Do/Does {s} come from Poland?' },
  { q: 'Cykler', rest: 'på arbejde', short: 'gør', en: 'Do/Does {s} cycle to work?' },
] as const

/** "Kan du tale tysk? Ja, det ___ jeg." → kan; "Bor du i København? Nej, det ___ jeg ikke." → gør */
function shortAnswerDrill(): GeneratedCloze {
  const v = pick(SHORT_ANSWER_VERBS)
  const s = pick(SHORT_ANSWER_SUBJECTS)
  const yes = Math.random() < 0.5
  const third = s.enA === 'he' || s.enA === 'she'
  const aux: Record<string, string> = {
    kan: 'can',
    vil: third ? 'does' : 'do',
    er: s.enA === 'I' ? 'am' : third ? 'is' : 'are',
    har: third ? 'does' : 'do',
    gør: third ? 'does' : 'do',
  }
  const question = v.en.replace('{s}', s.en).replace('Are/Is', third ? 'Is' : 'Are').replace('Do/Does', third ? 'Does' : 'Do')
  return {
    text: `${v.q} ${s.q} ${v.rest}? – ${yes ? 'Ja' : 'Nej'}, det ___ ${s.a}${yes ? '' : ' ikke'}.`,
    hint: '(short answer)',
    en: `${question} – ${yes ? 'Yes' : 'No'}, ${s.enA} ${aux[v.short]}${yes ? '' : ' not'}.`.replace('can not', 'cannot'),
    answers: [v.short],
  }
}

const LANGUAGES = [
  { country: 'Tyskland', person: 'tysker', lang: 'tysk', langEn: 'German', en: 'Germany' },
  { country: 'Frankrig', person: 'franskmand', lang: 'fransk', langEn: 'French', en: 'France' },
  { country: 'England', person: 'englænder', lang: 'engelsk', langEn: 'English', en: 'England' },
  { country: 'Spanien', person: 'spanier', lang: 'spansk', langEn: 'Spanish', en: 'Spain' },
  { country: 'Polen', person: 'polak', lang: 'polsk', langEn: 'Polish', en: 'Poland' },
  { country: 'Kina', person: 'kineser', lang: 'kinesisk', langEn: 'Chinese', en: 'China' },
  { country: 'Sverige', person: 'svensker', lang: 'svensk', langEn: 'Swedish', en: 'Sweden' },
  { country: 'Norge', person: 'nordmand', lang: 'norsk', langEn: 'Norwegian', en: 'Norway' },
  { country: 'Italien', person: 'italiener', lang: 'italiensk', langEn: 'Italian', en: 'Italy' },
  { country: 'Portugal', person: 'portugiser', lang: 'portugisisk', langEn: 'Portuguese', en: 'Portugal' },
  { country: 'Holland', person: 'hollænder', lang: 'hollandsk', langEn: 'Dutch', en: 'the Netherlands' },
  { country: 'Danmark', person: 'dansker', lang: 'dansk', langEn: 'Danish', en: 'Denmark' },
] as const

/** "Hun kommer fra Frankrig. Hun er ___." → franskmand, or the language. */
function nationalityDrill(): GeneratedCloze {
  const l = pick(LANGUAGES)
  const name = nameDrawer()
  const sex: Sex = Math.random() < 0.5 ? 'f' : 'm'
  const p = pronouns(sex)
  const n = name(sex)
  if (Math.random() < 0.5) {
    return {
      text: `${n} kommer fra ${l.country}. ${p.Sub} er ___.`,
      hint: '(nationality)',
      en: `${n} comes from ${l.en}. ${p.En} is from ${l.en}.`,
      answers: [l.person],
    }
  }
  return {
    text: `${n} kommer fra ${l.country}, så ${p.sub} taler ___.`,
    hint: '(language)',
    en: `${n} comes from ${l.en}, so ${p.en} speaks ${l.langEn}.`,
    answers: [l.lang],
  }
}

/** "Jeg taler dansk, og jeg taler ___ engelsk." → også; negative → heller */
function ogsaaHellerDrill(): GeneratedCloze {
  const [a, b] = pickSome(LANGUAGES, 2)
  if (Math.random() < 0.5) {
    return {
      text: `Jeg kan tale ${a.lang}, og jeg kan ___ tale ${b.lang}.`,
      hint: '(also)',
      en: `I can speak ${a.langEn}, and I can also speak ${b.langEn}.`,
      answers: ['også'],
    }
  }
  return {
    text: `Jeg kan ikke tale ${a.lang}, og jeg kan ___ ikke tale ${b.lang}.`,
    hint: '(not … either)',
    en: `I can't speak ${a.langEn}, and I can't speak ${b.langEn} either.`,
    answers: ['heller'],
  }
}

/** "Hvad er klokken? (14:45)" → kvart i tre */
function clockQuestion(): StoryQuestion {
  const h = randomInt(1, 23)
  const m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55])
  const forms = timeToDanish(h, m)
  return {
    q: `Hvad er klokken? (${h}:${String(m).padStart(2, '0')})`,
    answers: clockAnswers(forms),
    en: `What time is it? (${h}:${String(m).padStart(2, '0')})`,
  }
}

/** "I dag er det tirsdag. Hvad dag var det i forgårs?" */
function relativeDayQuestion(): StoryQuestion {
  const i = randomInt(0, 6)
  const step = pick([
    { d: -2, da: 'var det i forgårs', en: 'was it the day before yesterday' },
    { d: -1, da: 'var det i går', en: 'was it yesterday' },
    { d: 1, da: 'er det i morgen', en: 'is it tomorrow' },
    { d: 2, da: 'er det i overmorgen', en: 'is it the day after tomorrow' },
  ])
  const answer = DAYS[(i + step.d + 7) % 7]
  const verb = step.d < 0 ? 'var' : 'er'
  const when = step.da.replace(/^\S+ det /, '') // "i forgårs"
  const bare = when.replace(/^i /, '') // "forgårs"
  const right = `${when} ${verb} det ${answer.da}`
  return {
    q: `I dag er det ${DAYS[i].da}. Hvad dag ${step.da}?`,
    answers: [answer.da, `det ${verb} ${answer.da}`, right, `det ${verb} ${answer.da} ${when}`],
    en: `Today is ${DAYS[i].en}. What day ${step.en}?`,
    // Common slips: the verb not second after the time word, or "forgårs" without "i".
    almost: {
      answers: [`${when} det ${verb} ${answer.da}`, `${bare} det ${verb} ${answer.da}`, `${bare} ${verb} det ${answer.da}`, `det ${verb} ${answer.da} ${bare}`],
      hint: `Almost! It is "${when}" (with "i"), and when a sentence starts with a time word, the verb comes second: ${right[0].toUpperCase()}${right.slice(1)}.`,
    },
  }
}

/** Two people meet at a train station and talk about where they come from. */
function meetingStory(): Story {
  const { say, da, en } = storyWriter()
  const name = nameDrawer()
  const a = name('f')
  const b = name('m')
  const [la, lb] = pickSome(LANGUAGES.filter((l) => l.country !== 'Danmark'), 2)
  const home = pick(PLACES_DK)
  const train = { h: randomInt(14, 18), m: pick([5, 10, 20, 25, 35, 40, 50, 55]) }
  const trainB = { h: train.h, m: train.m + 5 > 59 ? train.m - 5 : train.m + 5 }
  const extra = pick(LANGUAGES.filter((l) => l !== la && l !== lb && l.country !== 'Danmark'))

  say(`${a} og ${b} er på kursus i ${home.da}.`, `${a} and ${b} are on a course in ${home.en}.`)
  say(`Nu står de på stationen og venter på deres tog.`, `Now they are standing at the station waiting for their trains.`)
  say(`${a} kommer fra ${la.country}, men hun bor i København.`, `${a} comes from ${la.en}, but she lives in Copenhagen.`)
  say(`Hun taler ${la.lang}, dansk og engelsk.`, `She speaks ${la.langEn}, Danish and English.`)
  say(`${b} er ${lb.person}. Han taler ${lb.lang} og lidt dansk.`, `${b} is from ${lb.en}. He speaks ${lb.langEn} and a little Danish.`)
  say(`Han kan ikke tale ${extra.lang}, men han kan forstå det, når han læser det.`, `He can't speak ${extra.langEn}, but he can understand it when he reads it.`)
  say(
    `${genitive(a)} tog kommer ${timeToDanish(train.h, train.m)[0]}, og ${genitive(b)} tog kommer ${timeToDanish(trainB.h, trainB.m)[0]}.`,
    `${a}'s train comes at ${train.h}:${String(train.m).padStart(2, '0')}, and ${b}'s train comes at ${trainB.h}:${String(trainB.m).padStart(2, '0')}.`,
  )
  say('"Vi ses på onsdag!" siger de.', '"See you on Wednesday!" they say.')

  const first = train.m < trainB.m ? a : b
  return {
    da,
    en,
    questions: [
      { q: `Hvor kommer ${a} fra?`, answers: [la.country, `fra ${la.country}`, `hun kommer fra ${la.country}`], full: sentences(`{${a}|Hun} {kommer|er} fra ${la.country}.`), en: `Where does ${a} come from?` },
      { q: `Hvor bor ${a}?`, answers: ['københavn', 'i københavn', 'hun bor i københavn'], full: sentences(`{${a}|Hun} bor i København.`), en: `Where does ${a} live?` },
      { q: `Hvad er ${b}?`, answers: [lb.person, `han er ${lb.person}`], full: sentences(`{${b}|Han} er ${lb.person}.`), en: `What nationality is ${b}?` },
      { q: `Hvor mange sprog taler ${a}?`, answers: ['tre', '3', 'hun taler tre sprog', 'tre sprog'], full: sentences(`{${a}|Hun} {taler|kan tale} tre sprog.`), en: `How many languages does ${a} speak?` },
      {
        q: `Kan ${b} tale ${extra.lang}?`,
        answers: ['nej', 'nej det kan han ikke', 'nej, det kan han ikke'],
        full: sentences(`Nej, det kan {han|${b}} ikke.`, `{Nej, |}{han|${b}} kan ikke tale ${extra.lang}.`),
        en: `Can ${b} speak ${extra.langEn}?`,
        almost: { answers: ['nej det kan jeg ikke', 'ja'], hint: `Short answer about ${b}: Nej, det kan han ikke.` },
      },
      { q: 'Hvis tog kommer først?', answers: [first, `${genitive(first)}`, `${genitive(first)} tog`], full: sentences(`${genitive(first)} tog kommer først.`, `Det {er|gør} ${genitive(first)}{| tog}.`), en: 'Whose train comes first?' },
      { q: 'Hvornår ses de igen?', answers: ['på onsdag', 'onsdag'], full: sentences('De ses {|igen }på onsdag{| igen}.', 'På onsdag ses de{| igen}.'), en: 'When will they see each other again?' },
    ],
  }
}

// ---------- P2: possessives, adjectives, family, flat ----------

const POSSESSED = [
  { da: 'adresse', g: 'en', en: 'address' },
  { da: 'lejlighed', g: 'en', en: 'flat' },
  { da: 'kæreste', g: 'en', en: 'girlfriend/boyfriend' },
  { da: 'altan', g: 'en', en: 'balcony' },
  { da: 'postnummer', g: 'et', en: 'postcode' },
  { da: 'hus', g: 'et', en: 'house' },
  { da: 'køkken', g: 'et', en: 'kitchen' },
  { da: 'telefonnummer', g: 'et', en: 'phone number' },
  { da: 'forældre', g: 'pl', en: 'parents' },
  { da: 'børn', g: 'pl', en: 'children' },
  { da: 'naboer', g: 'pl', en: 'neighbours' },
  { da: 'søskende', g: 'pl', en: 'siblings' },
] as const

/** "Hvad er ___ postnummer? (your)" → dit */
function possessiveDrill(): GeneratedCloze {
  const n = pick(POSSESSED)
  const who = pick([
    { forms: ['min', 'mit', 'mine'], en: 'my' },
    { forms: ['din', 'dit', 'dine'], en: 'your' },
  ])
  const form = n.g === 'en' ? who.forms[0] : n.g === 'et' ? who.forms[1] : who.forms[2]
  const verb = n.g === 'pl' ? 'er' : 'er'
  return pick([
    { text: `Jeg er glad for ___ ${n.da}.`, hint: `(${who.en})`, en: `I am happy with ${who.en} ${n.en}.`, answers: [form] },
    { text: `Hvordan ${verb} ___ ${n.da}?`, hint: `(${who.en})`, en: `How is/are ${who.en} ${n.en}?`, answers: [form] },
  ])
}

const ADJECTIVES = [
  { base: 'stor', t: 'stort', e: 'store', en: 'big' },
  { base: 'gammel', t: 'gammelt', e: 'gamle', en: 'old' },
  { base: 'ny', t: 'nyt', e: 'nye', en: 'new' },
  { base: 'billig', t: 'billigt', e: 'billige', en: 'cheap' },
  { base: 'dyr', t: 'dyrt', e: 'dyre', en: 'expensive' },
  { base: 'smuk', t: 'smukt', e: 'smukke', en: 'beautiful' },
  { base: 'hyggelig', t: 'hyggeligt', e: 'hyggelige', en: 'cosy' },
  { base: 'dejlig', t: 'dejligt', e: 'dejlige', en: 'lovely' },
  { base: 'lille', t: 'lille', e: 'små', en: 'small' },
] as const

const ADJ_NOUNS = [
  { da: 'lejlighed', pl: 'lejligheder', g: 'en', en: 'flat', enPl: 'flats' },
  { da: 'by', pl: 'byer', g: 'en', en: 'town', enPl: 'towns' },
  { da: 'have', pl: 'haver', g: 'en', en: 'garden', enPl: 'gardens' },
  { da: 'sofa', pl: 'sofaer', g: 'en', en: 'sofa', enPl: 'sofas' },
  { da: 'park', pl: 'parker', g: 'en', en: 'park', enPl: 'parks' },
  { da: 'hus', pl: 'huse', g: 'et', en: 'house', enPl: 'houses' },
  { da: 'værelse', pl: 'værelser', g: 'et', en: 'room', enPl: 'rooms' },
  { da: 'køkken', pl: 'køkkener', g: 'et', en: 'kitchen', enPl: 'kitchens' },
  { da: 'land', pl: 'lande', g: 'et', en: 'country', enPl: 'countries' },
  { da: 'museum', pl: 'museer', g: 'et', en: 'museum', enPl: 'museums' },
] as const

/** "Vi har et ___ hus. (big)" → stort; "to ___ værelser (small)" → små */
function adjectiveDrill(): GeneratedCloze {
  const n = pick(ADJ_NOUNS)
  const a = pick(ADJECTIVES)
  const r = Math.random()
  if (r < 0.33) {
    return { text: `Der er mange ___ ${n.pl} her.`, hint: `(${a.en})`, en: `There are many ${a.en} ${n.enPl} here.`, answers: [a.e] }
  }
  return {
    text: `Det er ${n.g} ___ ${n.da}.`,
    hint: `(${a.en})`,
    en: `It is a ${a.en} ${n.en}.`,
    answers: [n.g === 'et' ? a.t : a.base],
  }
}

/** "Jeg har boet her ___ tre år." → i; "___ 2019" → siden */
function iSidenDrill(): GeneratedCloze {
  const verb = pick([
    { da: 'boet i Danmark', en: 'lived in Denmark' },
    { da: 'arbejdet i firmaet', en: 'worked at the company' },
    { da: 'lært dansk', en: 'learned Danish' },
    { da: 'gået til yoga', en: 'done yoga' },
  ])
  if (Math.random() < 0.5) {
    const n = randomInt(2, 9)
    const unit = pick([
      { da: 'år', en: 'years' },
      { da: 'måneder', en: 'months' },
      { da: 'uger', en: 'weeks' },
    ])
    return {
      text: `Jeg har ${verb.da} ___ ${numberToDanish(n)} ${unit.da}.`,
      hint: '(for)',
      en: `I have ${verb.en} for ${n} ${unit.en}.`,
      answers: ['i'],
    }
  }
  const since = pick([String(randomInt(2010, 2025)), `${pick(MONTHS).da}`, 'sidste sommer'])
  return {
    text: `Jeg har ${verb.da} ___ ${since}.`,
    hint: '(since)',
    en: `I have ${verb.en} since ${since === 'sidste sommer' ? 'last summer' : since}.`,
    answers: ['siden'],
  }
}

const FAMILY = [
  { q: 'din fars far', a: 'farfar', en: "your father's father" },
  { q: 'din fars mor', a: 'farmor', en: "your father's mother" },
  { q: 'din mors far', a: 'morfar', en: "your mother's father" },
  { q: 'din mors mor', a: 'mormor', en: "your mother's mother" },
  { q: 'din fars bror', a: 'farbror', en: "your father's brother" },
  { q: 'din mors bror', a: 'morbror', en: "your mother's brother" },
  { q: 'din fars søster', a: 'faster', en: "your father's sister" },
  { q: 'din mors søster', a: 'moster', en: "your mother's sister" },
  { q: 'dine forældres forældre', a: 'bedsteforældre', en: "your parents' parents" },
  { q: 'din brors søn', a: 'nevø', en: "your brother's son" },
] as const

function familyQuestion(): StoryQuestion {
  const f = pick(FAMILY)
  return {
    q: `Hvad kalder man ${f.q}?`,
    answers: [f.a, `min ${f.a}`, `mine ${f.a}`],
    en: `What do you call ${f.en}?`,
  }
}

/** "Hvornår har du fødselsdag? (14/3)" → den fjortende marts */
function birthdayQuestion(): StoryQuestion {
  const day = randomInt(1, 28)
  const month = randomInt(0, 11)
  const ords = acceptedDanishOrdinals(day).filter((o) => !o.startsWith('den '))
  const m = MONTHS[month].da
  return {
    q: `Hvornår har Anna fødselsdag? (${day}/${month + 1})`,
    answers: [...ords.map((o) => `den ${o} ${m}`), ...ords.map((o) => `hun har fødselsdag den ${o} ${m}`)],
    en: `When is Anna's birthday? (${day}/${month + 1})`,
  }
}

/** A friend shows her new flat. */
function flatStory(): Story {
  const { say, da, en } = storyWriter()
  const name = nameDrawer()
  const host = name('f')
  const guest = name('m')
  const area = pick(PREP_PLACES.filter((p) => ['Østerbro', 'Nørrebro', 'Vesterbro', 'Amager', 'Frederiksberg', 'Valby'].includes(p.da)))
  const floor = randomInt(1, 5)
  const side = pick([
    { da: 'til højre', en: 'on the right' },
    { da: 'til venstre', en: 'on the left' },
  ])
  const rooms = randomInt(2, 4)
  const years = randomInt(2, 6)
  const flatmates = randomInt(3, 6)

  say(`${host} har en ny lejlighed ${area.prep} ${area.da}.`, `${host} has a new flat in ${area.en}.`)
  say(`Den ligger på ${acceptedDanishOrdinals(floor)[0]} sal ${side.da}.`, `It is on floor ${floor} ${side.en}.`)
  say(
    `Lejligheden har ${numberToDanish(rooms)} værelser: en stor stue, et lille soveværelse${rooms > 2 ? ' og et gæsteværelse' : ''}.`,
    `The flat has ${rooms} rooms: a big living room, a small bedroom${rooms > 2 ? ' and a guest room' : ''}.`,
  )
  say('Der er også en altan, og hun er meget glad for den.', 'There is also a balcony, and she is very happy with it.')
  say(`Hendes ven ${guest} bor i et bofællesskab sammen med ${numberToDanish(flatmates)} andre.`, `Her friend ${guest} lives in a shared house with ${flatmates} others.`)
  say(`Han har boet der i ${numberToDanish(years)} år.`, `He has lived there for ${years} years.`)
  say('Han er glad for sit værelse, men han vil gerne have sit eget køkken.', 'He likes his room, but he would like his own kitchen.')
  say('Til gengæld er det billigt at bo der.', 'On the other hand it is cheap to live there.')

  return {
    da,
    en,
    questions: [
      { q: `Hvor bor ${host}?`, answers: [`${area.prep} ${area.da}`, area.da, `hun bor ${area.prep} ${area.da}`], full: sentences(`{${host}|Hun} bor ${area.prep} ${area.da}.`), en: `Where does ${host} live?` },
      { q: 'Hvilken sal bor hun på?', answers: acceptedDanishOrdinals(floor).flatMap((o) => [o, `${o} sal`, `på ${o} sal`, `på ${o}`]), full: sentences(`{Hun|${host}} bor på ${oneOf(acceptedDanishOrdinals(floor).filter((o) => !o.startsWith('den ')))} sal{| ${side.da}}.`), en: 'Which floor does she live on?' },
      { q: 'Hvor mange værelser har lejligheden?', answers: [...acceptedDanishNumbers(rooms), `${numberToDanish(rooms)} værelser`], full: sentences(`{Lejligheden|Den} har ${oneOf(acceptedDanishNumbers(rooms))} værelser.`, `Der er ${oneOf(acceptedDanishNumbers(rooms))} værelser{| i lejligheden}.`), en: 'How many rooms does the flat have?' },
      { q: 'Er soveværelset stort eller lille?', answers: ['lille', 'det er lille'], full: sentences('{Soveværelset|Det} er lille.'), en: 'Is the bedroom big or small?' },
      { q: `Hvor mange personer bor der i ${genitive(guest)} bofællesskab?`, answers: [...acceptedDanishNumbers(flatmates + 1), `${numberToDanish(flatmates + 1)} personer`], full: sentences(`Der bor ${oneOf(acceptedDanishNumbers(flatmates + 1))} {personer|mennesker}{| i ${genitive(guest)} bofællesskab| i bofællesskabet| der}.`), en: `How many people live in ${guest}'s shared house?` },
      { q: `Hvor længe har ${guest} boet der?`, answers: [`i ${numberToDanish(years)} år`, `${numberToDanish(years)} år`, `${years} år`], full: sentences(`{${guest}|Han} har boet {der|i bofællesskabet} i ${numberToDanish(years)} år.`), en: `How long has ${guest} lived there?` },
      { q: `Hvad vil ${guest} gerne have?`, answers: ['sit eget køkken', 'et køkken', 'eget køkken', 'et eget køkken'], full: sentences(`{${guest}|Han} vil gerne have {sit eget|et eget|et} køkken.`), en: `What would ${guest} like to have?` },
    ],
  }
}

// ---------- P3: object pronouns, sin/sit/sine, half ----------

/** "Hvordan går det med din søster? Det går godt med ___." → hende */
function objectPronounDrill(): GeneratedCloze {
  const x = pick([
    { q: 'din søster', a: 'hende', en: 'your sister', enA: 'she is' },
    { q: 'din bror', a: 'ham', en: 'your brother', enA: 'he is' },
    { q: 'din chef', a: 'ham', en: 'your boss', enA: 'he is' },
    { q: 'dine forældre', a: 'dem', en: 'your parents', enA: 'they are' },
    { q: 'dine kolleger', a: 'dem', en: 'your colleagues', enA: 'they are' },
    { q: 'dit job', a: 'det', en: 'your job', enA: 'it is' },
    { q: 'dit studie', a: 'det', en: 'your studies', enA: 'it is' },
    { q: 'din nye lejlighed', a: 'den', en: 'your new flat', enA: 'it is' },
  ] as const)
  return {
    text: `Hvordan går det med ${x.q}? – Det går fint med ___.`,
    hint: '(him / her / it / them)',
    en: `How is ${x.en}? – ${cap(x.enA)} fine.`,
    answers: x.q === 'din chef' ? [x.a, 'hende'] : [x.a],
  }
}

/** "Jonas er træt af ___ chef." → sin */
function sinDrill(): GeneratedCloze {
  const name = nameDrawer()
  const sex: Sex = Math.random() < 0.5 ? 'f' : 'm'
  const p = pronouns(sex)
  const n = name(sex)
  const thing = pick([
    { da: 'chef', form: 'sin', en: 'boss' },
    { da: 'arbejde', form: 'sit', en: 'job' },
    { da: 'job', form: 'sit', en: 'job' },
    { da: 'studie', form: 'sit', en: 'studies' },
    { da: 'kolleger', form: 'sine', en: 'colleagues' },
    { da: 'studiekammerater', form: 'sine', en: 'fellow students' },
    { da: 'lejlighed', form: 'sin', en: 'flat' },
  ])
  const feel = pick([
    { da: 'glad for', en: 'happy with' },
    { da: 'træt af', en: 'tired of' },
  ])
  return {
    text: `${n} er ${feel.da} ___ ${thing.da}.`,
    hint: `(${p.enHis} own)`,
    en: `${n} is ${feel.en} ${p.enHis} ${thing.en}.`,
    answers: [thing.form],
  }
}

/** "Jeg har arbejdet der i ___ år (1½)." → halvandet */
function halfDrill(): GeneratedCloze {
  const x = pick([
    { unit: 'år', g: 'et', en: 'years', enOne: 'year' },
    { unit: 'måned', g: 'en', en: 'months', enOne: 'month' },
    { unit: 'time', g: 'en', en: 'hours', enOne: 'hour' },
  ])
  if (Math.random() < 0.6) {
    return {
      text: `Jeg har ventet i ___ ${x.unit}.`,
      hint: '(1½)',
      en: `I have waited for one and a half ${x.en}.`,
      answers: [x.g === 'et' ? 'halvandet' : 'halvanden'],
    }
  }
  return {
    text: `Det tager ___ ${x.unit}.`,
    hint: '(half a)',
    en: `It takes half a${x.enOne === 'hour' ? 'n' : ''} ${x.enOne}.`,
    answers: [x.g === 'et' ? 'et halvt' : 'en halv'],
  }
}

/** Phone numbers are read in pairs: "Hvordan siger man 61 58?" */
function phonePairQuestion(): StoryQuestion {
  const a = randomInt(21, 99)
  const b = randomInt(10, 99)
  const answers = acceptedDanishNumbers(a).flatMap((x) => acceptedDanishNumbers(b).map((y) => `${x} ${y}`))
  return {
    q: `Telefonnummeret begynder med ${a} ${b}. Hvordan siger man det?`,
    answers,
    en: `The phone number starts with ${a} ${b}. How do you say that?`,
  }
}

/** Two old friends meet: work, studies and family. */
function reunionStory(): Story {
  const { say, da, en } = storyWriter()
  const name = nameDrawer()
  const a = name('f')
  const b = name('m')
  const study = pick([
    { da: 'økonomi', en: 'economics' },
    { da: 'medicin', en: 'medicine' },
    { da: 'arkitektur', en: 'architecture' },
    { da: 'grafisk design', en: 'graphic design' },
  ])
  const months = randomInt(3, 11)
  const job = pick([
    { da: 'konsulent', en: 'consultant', firm: 'et IT-firma', firmEn: 'an IT company' },
    { da: 'tjener', en: 'waiter', firm: 'en restaurant', firmEn: 'a restaurant' },
    { da: 'ingeniør', en: 'engineer', firm: 'Vestas', firmEn: 'Vestas' },
  ])
  const sibling = pick([
    { da: 'søster', p: 'hende', en: 'sister' },
    { da: 'bror', p: 'ham', en: 'brother' },
  ])

  say(`${a} og ${b} gik i skole sammen, men de har ikke set hinanden længe.`, `${a} and ${b} went to school together, but they haven't seen each other for a long time.`)
  say('I dag møder de hinanden på gaden.', 'Today they meet in the street.')
  say(`${b}: Det er længe siden!`, `${b}: Long time no see!`)
  say(`${a} læser ${study.da} på universitetet. Hun har studeret i ${numberToDanish(months)} måneder.`, `${a} studies ${study.en} at university. She has studied for ${months} months.`)
  say('Hun er rigtig glad for sit studie.', 'She is really happy with her studies.')
  say(`${b} arbejder som ${job.da} i ${job.firm}.`, `${b} works as ${aOrAn(job.en)} at ${job.firmEn}.`)
  say('Han er lidt træt af sit arbejde, så han søger nyt job.', 'He is a bit tired of his job, so he is looking for a new one.')
  say(`${a}: Hvordan går det med din ${sibling.da}?`, `${a}: How is your ${sibling.en}?`)
  say(`${b}: Det går fint med ${sibling.p}.`, `${b}: ${sibling.p === 'hende' ? 'She' : 'He'} is fine.`)
  say(`${a}: Held og lykke med det nye job!`, `${a}: Good luck with the new job!`)
  say(`${b}: Tak, i lige måde!`, `${b}: Thanks, same to you!`)

  return {
    da,
    en,
    questions: [
      { q: `Hvad læser ${a}?`, answers: [study.da, `hun læser ${study.da}`], full: sentences(`{${a}|Hun} {læser|studerer} ${study.da}{| på universitetet}.`), en: `What does ${a} study?` },
      { q: `Hvor længe har ${a} studeret?`, answers: [`i ${numberToDanish(months)} måneder`, `${numberToDanish(months)} måneder`, `${months} måneder`], full: sentences(`{${a}|Hun} har {studeret|læst}{| ${study.da}} i ${numberToDanish(months)} måneder.`), en: `How long has ${a} studied?` },
      { q: `Er ${a} glad for sit studie?`, answers: ['ja', 'ja det er hun', 'ja, det er hun', 'ja meget'], full: sentences(`Ja, det er {hun|${a}}.`, `{Ja, |}{hun|${a}} er {|meget |rigtig }glad for {sit studie|det}.`), en: `Is ${a} happy with her studies?` },
      { q: `Hvad laver ${b}?`, answers: [job.da, `han er ${job.da}`, `han arbejder som ${job.da}`], full: sentences(`{${b}|Han} {arbejder som|er} ${job.da}{| i ${job.firm}}.`), en: `What does ${b} do?` },
      { q: `Hvorfor søger ${b} nyt job?`, answers: ['han er træt af sit arbejde', 'fordi han er træt af sit arbejde', 'han er lidt træt af sit arbejde', 'fordi han er lidt træt af sit arbejde', 'træt af sit arbejde'], full: sentences(`{Fordi |}{han|${b}} er {|lidt }træt af sit {arbejde|job}.`, `{Han|${b}} søger nyt job, fordi han er {|lidt }træt af sit {arbejde|job}.`), en: `Why is ${b} looking for a new job?` },
      { q: `Hvem spørger ${a} om?`, answers: [`hans ${sibling.da}`, `${genitive(b)} ${sibling.da}`, sibling.da, `om hans ${sibling.da}`], full: sentences(`{${a}|Hun} spørger {om|til} {hans|${genitive(b)}} ${sibling.da}.`), en: `Who does ${a} ask about?` },
    ],
  }
}

// ---------- P4: ordering, nogen/noget/nogle, definite form, prices ----------

const SHOP_NOUNS = [
  { da: 'tomater', kind: 'pl', en: 'tomatoes' },
  { da: 'boller', kind: 'pl', en: 'rolls' },
  { da: 'oliven', kind: 'pl', en: 'olives' },
  { da: 'æbler', kind: 'pl', en: 'apples' },
  { da: 'croissanter', kind: 'pl', en: 'croissants' },
  { da: 'mælk', kind: 'mass', en: 'milk' },
  { da: 'kaffe', kind: 'mass', en: 'coffee' },
  { da: 'pesto', kind: 'mass', en: 'pesto' },
  { da: 'brød', kind: 'mass', en: 'bread' },
  { da: 'ost', kind: 'mass', en: 'cheese' },
] as const

/** nogen / noget / nogle / ikke flere / ikke mere */
function nogenDrill(): GeneratedCloze {
  const r = randomInt(0, 3)
  if (r === 0) {
    const n = pick(SHOP_NOUNS.filter((x) => x.kind === 'pl'))
    return { text: `Jeg vil gerne have ___ ${n.da}.`, hint: '(some)', en: `I would like some ${n.en}.`, answers: ['nogle'] }
  }
  if (r === 1) {
    const n = pick(SHOP_NOUNS)
    return {
      text: `Har I ___ ${n.da}?`,
      hint: '(any)',
      en: `Do you have any ${n.en}?`,
      answers: [n.kind === 'pl' ? 'nogen' : 'noget'],
    }
  }
  if (r === 2) {
    const thing = pick([
      { da: 'sofa', g: 'en', en: 'a sofa' },
      { da: 'seng', g: 'en', en: 'a bed' },
      { da: 'bil', g: 'en', en: 'a car' },
      { da: 'tv-bord', g: 'et', en: 'a TV table' },
      { da: 'spisebord', g: 'et', en: 'a dining table' },
      { da: 'tæppe', g: 'et', en: 'a rug' },
    ])
    return {
      text: `Jeg har ikke ___ ${thing.da}.`,
      hint: '(not any)',
      en: `I don't have ${thing.en}.`,
      answers: [thing.g === 'en' ? 'nogen' : 'noget'],
    }
  }
  const n = pick(SHOP_NOUNS)
  return {
    text: `Vi har desværre ikke ___ ${n.da}.`,
    hint: '(no more)',
    en: `Unfortunately we have no more ${n.en}.`,
    answers: [n.kind === 'pl' ? 'flere' : 'mere'],
  }
}

/** "Hvor ___ boller skal du have?" → mange / meget */
function mangeMegetDrill(): GeneratedCloze {
  const n = pick(SHOP_NOUNS)
  return {
    text: `Hvor ___ ${n.da} skal du have?`,
    hint: '(how many / how much)',
    en: `How ${n.kind === 'pl' ? 'many' : 'much'} ${n.en} do you want?`,
    answers: [n.kind === 'pl' ? 'mange' : 'meget'],
  }
}

const DEFINITE = [
  { da: 'sofa', def: 'sofaen', pl: 'sofaer', plDef: 'sofaerne', en: 'sofa' },
  { da: 'stol', def: 'stolen', pl: 'stole', plDef: 'stolene', en: 'chair' },
  { da: 'lampe', def: 'lampen', pl: 'lamper', plDef: 'lamperne', en: 'lamp' },
  { da: 'seng', def: 'sengen', pl: 'senge', plDef: 'sengene', en: 'bed' },
  { da: 'reol', def: 'reolen', pl: 'reoler', plDef: 'reolerne', en: 'bookcase' },
  { da: 'bord', def: 'bordet', pl: 'borde', plDef: 'bordene', en: 'table' },
  { da: 'tæppe', def: 'tæppet', pl: 'tæpper', plDef: 'tæpperne', en: 'rug' },
  { da: 'skab', def: 'skabet', pl: 'skabe', plDef: 'skabene', en: 'cupboard' },
] as const

/** "Hvad koster ___? (the sofa)" → sofaen; plural → sofaerne */
function definiteDrill(): GeneratedCloze {
  const n = pick(DEFINITE)
  const price = randomInt(3, 90) * 100
  if (Math.random() < 0.6) {
    return {
      text: `Hvad koster ___? – Den/Det koster ${price} kroner.`,
      hint: `(the ${n.en})`,
      en: `How much is the ${n.en}? – It costs ${price} kroner.`,
      answers: [n.def],
    }
  }
  return {
    text: `Hvad koster ___? – De koster ${price} kroner stykket.`,
    hint: `(the ${n.en}s)`,
    en: `How much are the ${n.en}s? – They cost ${price} kroner each.`,
    answers: [n.plDef],
  }
}

/** "Hvad koster sofaen? ___ koster 4000 kroner." → Den / Det / De */
function denDetDeDrill(): GeneratedCloze {
  const n = pick(DEFINITE)
  const plural = Math.random() < 0.35
  const price = randomInt(2, 80) * 100
  const isEt = ['bordet', 'tæppet', 'skabet'].includes(n.def)
  return {
    text: `Hvad koster ${plural ? n.plDef : n.def}? – ___ koster ${price} kroner.`,
    hint: '(it / they)',
    en: `How much ${plural ? 'are' : 'is'} the ${n.en}${plural ? 's' : ''}? – ${plural ? 'They cost' : 'It costs'} ${price} kroner.`,
    answers: [plural ? 'de' : isEt ? 'det' : 'den'],
  }
}

const MENU = [
  { da: 'en kop kaffe', en: 'a cup of coffee', price: 35 },
  { da: 'en kop te', en: 'a cup of tea', price: 30 },
  { da: 'et stykke kage', en: 'a piece of cake', price: 45 },
  { da: 'en øl', en: 'a beer', price: 50 },
  { da: 'et glas vin', en: 'a glass of wine', price: 65 },
  { da: 'en sandwich med kylling', en: 'a chicken sandwich', price: 85 },
  { da: 'en salat', en: 'a salad', price: 95 },
  { da: 'en danskvand', en: 'a sparkling water', price: 25 },
] as const

/** Two friends order at a cafe; the questions ask about the order and the bill. */
function cafeStory(): Story {
  const { say, da, en } = storyWriter()
  const name = nameDrawer()
  const a = name('f')
  const b = name('m')
  const [fa, fb, da2, db] = pickSome(MENU, 4)
  const total = fa.price + fb.price + da2.price + db.price
  const paid = Math.ceil((total + 1) / 100) * 100
  const { da: dislikes, en: dislikesEn } = pick([
    { da: 'citrontærte', en: 'lemon tart' },
    { da: 'oliven', en: 'olives' },
    { da: 'kaffe', en: 'coffee' },
    { da: 'rødvin', en: 'red wine' },
  ])

  say(`${a} og ${b} er på cafe efter et museumsbesøg.`, `${a} and ${b} are at a cafe after a museum visit.`)
  say(`${a}: Jeg vil gerne have ${fa.da} og ${da2.da}.`, `${a}: I would like ${fa.en} and ${da2.en}.`)
  say(`${b}: Jeg skal have ${fb.da} og ${db.da}.`, `${b}: I'll have ${fb.en} and ${db.en}.`)
  say(`Tjeneren: Vil I også have ${dislikes}?`, `The waiter: Would you like ${dislikesEn} too?`)
  say(`${b}: Nej tak, jeg kan ikke lide ${dislikes}.`, `${b}: No thanks, I don't like ${dislikesEn}.`)
  say(`Tjeneren: Det bliver ${total} kroner.`, `The waiter: That will be ${total} kroner.`)
  say(`${a} betaler med ${paid} kroner.`, `${a} pays with ${paid} kroner.`)
  say(`${a}: Værsgo.`, `${a}: Here you are.`)

  const change = paid - total
  return {
    da,
    en,
    questions: [
      { q: `Hvad skal ${a} drikke eller spise?`, answers: [fa.da, da2.da, `${fa.da} og ${da2.da}`], full: sentences(`{${a}|Hun} {skal have|vil {|gerne }have|får|bestiller} {${fa.da} og ${da2.da}|${da2.da} og ${fa.da}}.`), en: `What is ${a} having?` },
      { q: `Hvad skal ${b} have?`, answers: [fb.da, db.da, `${fb.da} og ${db.da}`], full: sentences(`{${b}|Han} {skal have|vil {|gerne }have|får|bestiller} {${fb.da} og ${db.da}|${db.da} og ${fb.da}}.`), en: `What is ${b} having?` },
      { q: `Hvad kan ${b} ikke lide?`, answers: [dislikes, `han kan ikke lide ${dislikes}`], full: sentences(`{${b}|Han} kan ikke lide ${dislikes}.`), en: `What doesn't ${b} like?` },
      { q: 'Hvor meget bliver det?', answers: [...acceptedDanishNumbers(total), ...acceptedDanishNumbers(total).map((x) => `${x} kroner`), `${total} kroner`], full: sentences(`Det {bliver|koster} ${oneOf(acceptedDanishNumbers(total))} kroner{| i alt}.`), en: 'How much does it come to?' },
      { q: 'Hvem betaler?', answers: [a, `${a} betaler`], full: sentences(`${a} betaler.`, `Det gør ${a}.`), en: 'Who pays?' },
      { q: 'Hvor mange kroner får hun tilbage?', answers: [...acceptedDanishNumbers(change), ...acceptedDanishNumbers(change).map((x) => `${x} kroner`), `${change} kroner`], full: sentences(`{Hun|${a}} får ${oneOf(acceptedDanishNumbers(change))} kroner tilbage.`), en: 'How many kroner does she get back?' },
    ],
  }
}

// ---------- P5: inversion, past tense, om/i/på + day, transport ----------

const PAST = [
  { inf: 'spille', past: 'spillede', obj: 'fodbold', en: 'played football' },
  { inf: 'lave', past: 'lavede', obj: 'mad', en: 'cooked' },
  { inf: 'arbejde', past: 'arbejdede', obj: 'hjemme', en: 'worked from home' },
  { inf: 'slappe af', past: 'slappede af', obj: '', en: 'relaxed' },
  { inf: 'læse', past: 'læste', obj: 'avis', en: 'read the paper' },
  { inf: 'høre', past: 'hørte', obj: 'musik', en: 'listened to music' },
  { inf: 'besøge', past: 'besøgte', obj: 'min mormor', en: 'visited my grandmother' },
  { inf: 'spise', past: 'spiste', obj: 'på restaurant', en: 'ate at a restaurant' },
  { inf: 'se', past: 'så', obj: 'fjernsyn', en: 'watched TV' },
  { inf: 'skrive', past: 'skrev', obj: 'e-mails', en: 'wrote emails' },
  { inf: 'tage', past: 'tog', obj: 'toget til Århus', en: 'took the train to Aarhus' },
  { inf: 'gå', past: 'gik', obj: 'en tur', en: 'went for a walk' },
  { inf: 'være', past: 'var', obj: 'i biografen', en: 'was at the cinema' },
  { inf: 'have', past: 'havde', obj: 'besøg', en: 'had visitors' },
  { inf: 'træne', past: 'trænede', obj: 'i fitness', en: 'worked out at the gym' },
] as const

/** "I går ___ jeg fodbold. (spille)" → spillede (also checks inversion: verb before jeg) */
function pastDrill(): GeneratedCloze {
  const v = pick(PAST)
  const day = pick(DAYS)
  const when = pick([
    { da: 'I går', en: 'Yesterday' },
    { da: `I ${day.da}s`, en: `Last ${day.en}` },
    { da: 'I weekenden', en: 'At the weekend' },
  ])
  const [verb, particle] = v.past.split(' ')
  const tail = [particle, v.obj].filter(Boolean).join(' ')
  return {
    text: `${when.da} ___ jeg${tail ? ` ${tail}` : ''}.`,
    hint: `(${v.inf.split(' ')[0]}, past)`,
    en: `${when.en} I ${v.en}.`,
    answers: [verb],
  }
}

/** Word order after a time expression: "Om mandagen ___ ___ til yoga." → går jeg */
function inversionDrill(): GeneratedCloze {
  const s = pick([
    { da: 'jeg', en: 'I' },
    { da: 'han', en: 'he' },
    { da: 'hun', en: 'she' },
    { da: 'vi', en: 'we' },
  ])
  const v = pick([
    { da: 'går', rest: 'til yoga', en: 'go to yoga', en3: 'goes to yoga' },
    { da: 'spiller', rest: 'badminton', en: 'play badminton', en3: 'plays badminton' },
    { da: 'tager', rest: 'bussen', en: 'take the bus', en3: 'takes the bus' },
    { da: 'cykler', rest: 'på arbejde', en: 'cycle to work', en3: 'cycles to work' },
    { da: 'slapper', rest: 'af', en: 'relax', en3: 'relaxes' },
  ])
  const start = pick([
    { da: 'Om mandagen', en: 'On Mondays' },
    { da: 'Nogle gange', en: 'Sometimes' },
    { da: 'Som regel', en: 'Usually' },
    { da: 'Om vinteren', en: 'In winter' },
    { da: 'I weekenden', en: 'At weekends' },
  ])
  const third = s.da === 'han' || s.da === 'hun'
  return {
    text: `${start.da} ___ ${v.rest}.`,
    hint: `(${s.en} + verb)`,
    en: `${start.en} ${s.en} ${third ? v.en3 : v.en}.`,
    answers: [`${v.da} ${s.da}`],
  }
}

/** om mandagen (every), i mandags (last), på mandag (next) */
function dayPrepDrill(): GeneratedCloze {
  const d = pick(DAYS)
  return pick([
    { text: `Jeg går til svømning ___ ${d.da}en.`, hint: '(every week)', en: `I go swimming on ${d.en}s.`, answers: ['om'] },
    { text: `Jeg var i biografen i ___.`, hint: `(last ${d.en})`, en: `I was at the cinema last ${d.en}.`, answers: [`${d.da}s`] },
    { text: `Vi ses ___ ${d.da}!`, hint: `(next ${d.en})`, en: `See you on ${d.en}!`, answers: ['på'] },
  ])
}

/** på cykel / i bil / med bus */
function transportDrill(): GeneratedCloze {
  return pick([
    { text: 'Jeg er ___ cykel i dag.', hint: '(by bike)', en: 'I am on my bike today.', answers: ['på'] },
    { text: 'Hun er ___ bil i dag.', hint: '(by car)', en: 'She came by car today.', answers: ['i'] },
    { text: 'Vi er ___ bus.', hint: '(by bus)', en: 'We came by bus.', answers: ['med'] },
    { text: 'Han er ___ metro.', hint: '(by metro)', en: 'He came by metro.', answers: ['med'] },
    { text: 'Jeg tager toget ___ Odense.', hint: '(to)', en: 'I take the train to Odense.', answers: ['til'] },
    { text: 'Tager du bussen ___ arbejde?', hint: '(to)', en: 'Do you take the bus to work?', answers: ['på'] },
  ])
}

/** "Hvad hedder 'skrive' i datid?" */
function pastQuestion(): StoryQuestion {
  const v = pick(PAST.filter((p) => !p.inf.includes(' ')))
  return { q: `Hvad hedder "${v.inf}" i datid?`, answers: [v.past], en: `What is "${v.inf}" in the past tense?` }
}

/** A week of free time, told in the past. */
function weekStory(): Story {
  const { say, da, en } = storyWriter()
  const name = nameDrawer()
  const n = name('m')
  const friend = name('f')
  const sport = pick([
    { da: 'karate', en: 'karate' },
    { da: 'volleyball', en: 'volleyball' },
    { da: 'badminton', en: 'badminton' },
  ])
  const [d1, d2] = pickSome(DAYS.slice(0, 5), 2).sort((x, y) => DAYS.indexOf(x) - DAYS.indexOf(y))
  const film = pick(['en dansk film', 'en actionfilm', 'en gammel film'])
  const filmEn = { 'en dansk film': 'a Danish film', 'en actionfilm': 'an action film', 'en gammel film': 'an old film' }[film]
  const weather = pick([
    { da: 'regnede', en: 'rained', transport: 'han tog bussen', tEn: 'he took the bus' },
    { da: 'sneede', en: 'snowed', transport: 'han tog metroen', tEn: 'he took the metro' },
    { da: 'var dejligt vejr', en: 'was lovely weather', transport: 'han cyklede', tEn: 'he cycled' },
  ])

  say(`${n} går til ${sport.da} om ${d1.da}en og om ${d2.da}en.`, `${n} does ${sport.en} on ${d1.en}s and ${d2.en}s.`)
  say(`Men i ${d1.da}s var han ikke til træning.`, `But last ${d1.en} he wasn't at training.`)
  say(`Han havde besøg af en ven fra Polen, og de spiste på en indisk restaurant.`, `A friend from Poland was visiting, and they ate at an Indian restaurant.`)
  say(`I ${d2.da}s ${weather.da === 'var dejligt vejr' ? 'var det dejligt vejr' : `${weather.da} det`}, så ${weather.transport} til træning.`, `Last ${d2.en} it ${weather.en}, so ${weather.tEn} to training.`)
  say(`Efter træningen gik han i biografen med ${friend}. De så ${film}.`, `After training he went to the cinema with ${friend}. They watched ${filmEn}.`)
  say('I weekenden slappede han af. Han hørte musik og læste avis.', 'At the weekend he relaxed. He listened to music and read the paper.')

  return {
    da,
    en,
    questions: [
      { q: `Hvad går ${n} til?`, answers: [sport.da, `han går til ${sport.da}`], full: sentences(`{${n}|Han} går til ${sport.da}.`), en: `What activity does ${n} do?` },
      { q: `Hvorfor var han ikke til træning i ${d1.da}s?`, answers: ['han havde besøg', 'fordi han havde besøg', 'han havde besøg af en ven', 'fordi han havde besøg af en ven', 'han havde besøg af en ven fra polen'], full: sentences(`{Fordi |}{han|${n}} havde besøg{| af en ven{| fra Polen}}.`, `{Han|${n}} var ikke til træning, fordi han havde besøg{| af en ven{| fra Polen}}.`), en: `Why wasn't he at training last ${d1.en}?` },
      { q: 'Hvor spiste de?', answers: ['på en indisk restaurant', 'en indisk restaurant', 'på restaurant', 'på en restaurant'], full: sentences('De spiste på {en indisk restaurant|en restaurant|restaurant}.'), en: 'Where did they eat?' },
      { q: `Hvordan kom han til træning i ${d2.da}s?`, answers: weather.transport.includes('bussen') ? ['med bus', 'han tog bussen', 'bussen', 'med bussen'] : weather.transport.includes('metroen') ? ['med metro', 'han tog metroen', 'metroen', 'med metroen'] : ['på cykel', 'han cyklede', 'cyklede'], full: weather.transport === 'han cyklede'
          ? sentences(`{Han|${n}} cyklede{| til træning}.`, `{Han|${n}} tog cyklen{| til træning}.`, `{Han|${n}} kom {|til træning }på cykel.`)
          : sentences(`{Han|${n}} ${weather.transport.slice(4)}{| til træning}.`, `{Han|${n}} kom {|til træning }med {${weather.transport.slice(8)}|${weather.transport.includes('bus') ? 'bus' : 'metro'}}.`), en: `How did he get to training last ${d2.en}?` },
      { q: `Hvad så han og ${friend}?`, answers: [film, `de så ${film}`], full: sentences(`{De|Han og ${friend}|${n} og ${friend}} så ${film}.`), en: `What did he and ${friend} watch?` },
      { q: 'Hvad lavede han i weekenden?', answers: ['han slappede af', 'slappede af', 'han hørte musik og læste avis', 'hørte musik og læste avis', 'han hørte musik', 'han læste avis'], full: sentences(`{Han|${n}} {slappede af|hørte musik og læste avis|læste avis og hørte musik|slappede af, hørte musik og læste avis|hørte musik|læste avis}.`, 'I weekenden slappede han af.'), en: 'What did he do at the weekend?' },
    ],
  }
}

// ---------- P6: plans, i/på, hos/til, hjem/hjemme, henne/hen ----------

/** "Vi har været ___ Bornholm." → på */
function iPaaDrill(): GeneratedCloze {
  const p = pick(PREP_PLACES)
  return pick([
    { text: `Jeg har været ___ ${p.da} mange gange.`, hint: '(i or på?)', en: `I have been to ${p.en} many times.`, answers: [p.prep] },
    { text: `Min søster bor ___ ${p.da}.`, hint: '(i or på?)', en: `My sister lives in/on ${p.en}.`, answers: [p.prep] },
    { text: `Har du nogensinde været ___ ${p.da}?`, hint: '(i or på?)', en: `Have you ever been to ${p.en}?`, answers: [p.prep] },
  ])
}

/** "Bor din bror i eller på Bornholm?" as a question with the preposition in the answer. */
function iPaaQuestion(): StoryQuestion {
  const p = pick(PREP_PLACES)
  return {
    q: `Hedder det "i ${p.da}" eller "på ${p.da}"?`,
    answers: [`${p.prep} ${p.da}`, p.prep],
    en: `Is it "i ${p.da}" or "på ${p.da}"? Think about what kind of place it is.`,
  }
}

/** hos (place) vs til (movement) */
function hosTilDrill(): GeneratedCloze {
  const who = pick([
    { da: 'lægen', en: 'the doctor’s' },
    { da: 'tandlægen', en: 'the dentist’s' },
    { da: 'frisøren', en: 'the hairdresser’s' },
    { da: 'min mor', en: 'my mother’s' },
    { da: 'Peter', en: 'Peter’s' },
  ])
  return pick([
    { text: `Jeg var ___ ${who.da} i går.`, hint: '(at)', en: `I was at ${who.en} yesterday.`, answers: ['hos'] },
    { text: `Jeg skal ___ ${who.da} i morgen.`, hint: '(to)', en: `I am going to ${who.en} tomorrow.`, answers: ['til'] },
    { text: `Hun har været ___ ${who.da}.`, hint: '(at)', en: `She has been at ${who.en}.`, answers: ['hos'] },
  ])
}

/** hjem / hjemme, hen / henne */
function hjemHenneDrill(): GeneratedCloze {
  return pick([
    { text: 'Jeg er ___ nu.', hint: '(at home)', en: 'I am at home now.', answers: ['hjemme'] },
    { text: 'Jeg går ___ klokken fem.', hint: '(home)', en: 'I go home at five.', answers: ['hjem'] },
    { text: 'Kommer du ___ til aftensmad?', hint: '(home)', en: 'Are you coming home for dinner?', answers: ['hjem'] },
    { text: 'Vi var ___ hele weekenden.', hint: '(at home)', en: 'We were at home all weekend.', answers: ['hjemme'] },
    { text: 'Hvor skal du ___?', hint: '(where to)', en: 'Where are you going?', answers: ['hen'] },
    { text: 'Hvor har du været ___?', hint: '(where)', en: 'Where have you been?', answers: ['henne'] },
    { text: 'Hvor bor du ___?', hint: '(where)', en: 'Where do you live?', answers: ['henne'] },
    { text: 'Jeg skal ___ til en af mine venner.', hint: '(home)', en: 'I am going to a friend’s place.', answers: ['hjem'] },
  ])
}

/** Invitation answers: "Vil du ikke med i biografen?" → Jo */
function joDrill(): GeneratedCloze {
  const x = pick([
    { q: 'Vil du ikke med i biografen?', en: "Don't you want to come to the cinema?" },
    { q: 'Vil du ikke med ud og spise?', en: "Don't you want to come out to eat?" },
    { q: 'Kommer du ikke til festen?', en: "Aren't you coming to the party?" },
    { q: 'Har du ikke været på Louisiana?', en: "Haven't you been to Louisiana?" },
  ])
  return { text: `${x.q} ___, gerne!`, hint: '(yes)', en: `${x.en} Yes, I'd love to!`, answers: ['jo'] }
}

/** "Hvad skal du lave i aften? Jeg ___ i teatret." → skal */
function planDrill(): GeneratedCloze {
  const when = pick([
    { da: 'i aften', en: 'tonight' },
    { da: 'i morgen', en: 'tomorrow' },
    { da: 'på lørdag', en: 'on Saturday' },
    { da: 'i weekenden', en: 'at the weekend' },
    { da: 'i næste uge', en: 'next week' },
  ])
  const what = pick([
    { da: 'i teatret', en: 'to the theatre' },
    { da: 'til fødselsdag', en: 'to a birthday party' },
    { da: 'i byen med mine venner', en: 'out with my friends' },
    { da: 'hjem til mine svigerforældre', en: "to my in-laws'" },
    { da: 'på arbejde', en: 'to work' },
  ])
  return { text: `Jeg ___ ${what.da} ${when.da}.`, hint: '(future plan)', en: `I am going ${what.en} ${when.en}.`, answers: ['skal'] }
}

/** A conversation about travel: who has been where, and how big the places are. */
function travelStory(): Story {
  const { say, da, en } = storyWriter()
  const name = nameDrawer()
  const a = name('f')
  const b = name('f')
  const town = pick([
    { da: 'Ribe', people: 8000, adj: 'smuk og gammel', adjEn: 'beautiful and old' },
    { da: 'Skagen', people: 8000, adj: 'hyggelig', adjEn: 'cosy' },
    { da: 'Fåborg', people: 7000, adj: 'dejlig', adjEn: 'lovely' },
  ])
  const island = pick(['Bornholm', 'Rømø', 'Ærø', 'Fyn'])
  const abroad = pick([
    { da: 'Spanien', en: 'Spain', adj: 'et smukt land', adjEn: 'a beautiful country' },
    { da: 'Thailand', en: 'Thailand', adj: 'et spændende land', adjEn: 'an exciting country' },
    { da: 'USA', en: 'the USA', adj: 'et stort land', adjEn: 'a big country' },
  ])

  say(`${a} har snart ferie. Hun vil gerne rejse et sted hen i Danmark.`, `${a} will soon be on holiday. She would like to travel somewhere in Denmark.`)
  say(`Hun har været i København og på ${island}, men hun har aldrig været i ${town.da}.`, `She has been to Copenhagen and ${island}, but she has never been to ${town.da}.`)
  say(`Hendes veninde ${b} kommer fra ${town.da}.`, `Her friend ${b} comes from ${town.da}.`)
  say(`${b}: Der bor cirka ${town.people} mennesker. Jeg synes, det er en ${town.adj} by.`, `${b}: About ${town.people} people live there. I think it is a ${town.adjEn} town.`)
  say(`${b} har boet i ${abroad.da} i to år. Hun synes, det er ${abroad.adj}.`, `${b} has lived in ${abroad.en} for two years. She thinks it is ${abroad.adjEn}.`)
  say(`${a} har aldrig været i ${abroad.da}.`, `${a} has never been to ${abroad.en}.`)
  say(`${a}: Måske næste år.`, `${a}: Maybe next year.`)

  return {
    da,
    en,
    questions: [
      { q: `Har ${a} været i ${town.da}?`, answers: ['nej', 'nej det har hun ikke', 'nej, det har hun ikke', 'nej aldrig'], full: sentences(`Nej, det har {hun|${a}} {ikke|aldrig}.`, `{Nej, |}{hun|${a}} har {aldrig|ikke} været {i ${town.da}|der}.`), en: `Has ${a} been to ${town.da}?` },
      { q: `Hvor har ${a} været?`, answers: [`i københavn og på ${island}`, 'i københavn', `på ${island}`, `københavn og ${island}`], full: sentences(`{${a}|Hun} har været {i København og på ${island}|på ${island} og i København}.`), en: `Where has ${a} been?` },
      { q: `Hvor kommer ${b} fra?`, answers: [town.da, `fra ${town.da}`, `hun kommer fra ${town.da}`], full: sentences(`{${b}|Hun} {kommer|er} fra ${town.da}.`), en: `Where does ${b} come from?` },
      { q: `Hvor mange mennesker bor der i ${town.da}?`, answers: [...acceptedDanishNumbers(town.people), `cirka ${numberToDanish(town.people)}`, String(town.people), `cirka ${town.people}`], full: sentences(`Der bor {cirka |}${oneOf(acceptedDanishNumbers(town.people))} {mennesker|personer}{| i ${town.da}| der}.`), en: `How many people live in ${town.da}?` },
      { q: `Hvad synes ${b} om ${town.da}?`, answers: [`det er en ${town.adj} by`, town.adj, `en ${town.adj} by`, `hun synes det er en ${town.adj} by`], full: sentences(`{${b}|Hun} synes, {|at }{det|${town.da}} er en ${town.adj} by.`, `Det er en ${town.adj} by.`), en: `What does ${b} think of ${town.da}?` },
      { q: `Hvor længe har ${b} boet i ${abroad.da}?`, answers: ['i to år', 'to år', '2 år'], full: sentences(`{${b}|Hun} har boet {i ${abroad.da}|der} i to år.`, `{${b}|Hun} har boet i to år i ${abroad.da}.`), en: `How long has ${b} lived in ${abroad.en}?` },
    ],
  }
}

// ---------- Export ----------

export const dtg1p1: UnitContent = {
  sessionWords: 5,
  drills: [shortAnswerDrill, shortAnswerDrill, nationalityDrill, ogsaaHellerDrill],
  questions: [clockQuestion, relativeDayQuestion],
  story: meetingStory,
}

export const dtg1p2: UnitContent = {
  sessionWords: 5,
  drills: [possessiveDrill, adjectiveDrill, iSidenDrill, shortAnswerDrill],
  questions: [familyQuestion, birthdayQuestion],
  story: flatStory,
}

export const dtg1p3: UnitContent = {
  sessionWords: 5,
  drills: [objectPronounDrill, sinDrill, halfDrill, possessiveDrill],
  questions: [phonePairQuestion],
  story: reunionStory,
}

export const dtg1p4: UnitContent = {
  sessionWords: 5,
  drills: [nogenDrill, nogenDrill, mangeMegetDrill, definiteDrill, denDetDeDrill],
  story: cafeStory,
}

export const dtg1p5: UnitContent = {
  sessionWords: 5,
  drills: [pastDrill, pastDrill, inversionDrill, dayPrepDrill, transportDrill],
  questions: [pastQuestion],
  story: weekStory,
}

export const dtg1p6: UnitContent = {
  sessionWords: 5,
  drills: [iPaaDrill, iPaaDrill, hosTilDrill, hjemHenneDrill, joDrill, planDrill, adjectiveDrill],
  questions: [iPaaQuestion],
  story: travelStory,
}
