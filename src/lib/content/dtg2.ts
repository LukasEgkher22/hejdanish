// Generated drills and stories for the "Danish to Go 2" units (dtg2-p1 … dtg2-p6).
// The topics and grammar follow the book's chapters; every sentence and story is written for this app.

import { acceptedDanishNumbers, numberToDanish } from '../numbers'
import { MONTHS } from '../numberExercises'
import { aOrAn, cap, genitive, nameDrawer, pick, pronouns, randomInt, type Sex } from '../random'
import { DAYS, timeToDanish } from './tid'
import { sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

// ---------- Shared word lists ----------

const HOMES = [
  { land: 'Polen', city: 'Kraków', en: 'Poland' },
  { land: 'Spanien', city: 'Madrid', en: 'Spain' },
  { land: 'Italien', city: 'Milano', en: 'Italy' },
  { land: 'Brasilien', city: 'São Paulo', en: 'Brazil' },
  { land: 'Indien', city: 'Bangalore', en: 'India' },
  { land: 'Tyskland', city: 'Hamburg', en: 'Germany' },
  { land: 'Frankrig', city: 'Lyon', en: 'France' },
  { land: 'Østrig', city: 'Graz', en: 'Austria' },
] as const

const JOBS = [
  { da: 'lærer', en: 'teacher' },
  { da: 'sygeplejerske', en: 'nurse' },
  { da: 'ingeniør', en: 'engineer' },
  { da: 'kok', en: 'chef' },
  { da: 'arkitekt', en: 'architect' },
  { da: 'journalist', en: 'journalist' },
  { da: 'programmør', en: 'programmer' },
  { da: 'tjener', en: 'waiter' },
] as const

const STUDIES = [
  { da: 'medicin', en: 'medicine' },
  { da: 'økonomi', en: 'economics' },
  { da: 'arkitektur', en: 'architecture' },
  { da: 'biologi', en: 'biology' },
  { da: 'datalogi', en: 'computer science' },
] as const

/** Shops and places in a neighbourhood, with indefinite and definite form. */
const SHOPS = [
  { a: 'et bageri', the: 'bageriet', en: 'bakery' },
  { a: 'et vaskeri', the: 'vaskeriet', en: 'launderette' },
  { a: 'en slagter', the: 'slagteren', en: 'butcher’s' },
  { a: 'en boghandel', the: 'boghandlen', en: 'bookshop' },
  { a: 'et apotek', the: 'apoteket', en: 'pharmacy' },
  { a: 'et supermarked', the: 'supermarkedet', en: 'supermarket' },
  { a: 'en café', the: 'caféen', en: 'café' },
  { a: 'en blomsterbutik', the: 'blomsterbutikken', en: 'flower shop' },
  { a: 'en frisør', the: 'frisøren', en: 'hairdresser’s' },
] as const

const BYDELE = [
  { da: 'Nørrebro', prep: 'på' },
  { da: 'Østerbro', prep: 'på' },
  { da: 'Vesterbro', prep: 'på' },
  { da: 'Amager', prep: 'på' },
  { da: 'Frederiksberg', prep: 'på' },
  { da: 'Valby', prep: 'i' },
  { da: 'Nordvest', prep: 'i' },
] as const

/** Two different random items. */
function twoOf<T>(items: readonly T[]): [T, T] {
  const first = pick(items)
  return [first, pick(items.filter((i) => i !== first))]
}

/** The answers for a number written in words or digits. */
function num(n: number): string[] {
  return [...acceptedDanishNumbers(n), String(n)]
}

// ---------- K1: reasons, subordinate clauses, når/da/hvornår, time ----------

/** Clauses that become subordinate clauses: the adverb moves in front of the verb. */
const CLAUSES = [
  { start: 'Hun flyttede til Danmark, fordi', startEn: 'She moved to Denmark because', sub: 'hun', verb: 'kunne', adv: 'ikke', rest: 'finde arbejde derhjemme', en: 'she couldn’t find work at home' },
  { start: 'Han bor hos sin bror, fordi', startEn: 'He lives with his brother because', sub: 'han', verb: 'har', adv: 'ikke', rest: 'råd til en lejlighed i byen', en: 'he can’t afford a flat in town' },
  { start: 'Julen er svær for os, fordi', startEn: 'Christmas is hard for us because', sub: 'vi', verb: 'savner', adv: 'altid', rest: 'vores familie', en: 'we always miss our family' },
  { start: 'Det er spændende, fordi', startEn: 'It is exciting because', sub: 'jeg', verb: 'har', adv: 'aldrig', rest: 'boet i udlandet før', en: 'I have never lived abroad before' },
  { start: 'De kan godt bo langt fra byen, fordi', startEn: 'They can live far from town because', sub: 'de', verb: 'kan', adv: 'også', rest: 'arbejde hjemmefra', en: 'they can also work from home' },
  { start: 'Hendes mor siger, at', startEn: 'Her mother says that', sub: 'hun', verb: 'har', adv: 'ofte', rest: 'hjemve om søndagen', en: 'she is often homesick on Sundays' },
  { start: 'Han flyttede til København, fordi', startEn: 'He moved to Copenhagen because', sub: 'han', verb: 'ville', adv: 'gerne', rest: 'opleve noget nyt', en: 'he wanted to experience something new' },
  { start: 'Undskyld, men jeg tror, at', startEn: 'Sorry, but I think that', sub: 'jeg', verb: 'forstår', adv: 'ikke', rest: 'spørgsmålet', en: 'I don’t understand the question' },
  { start: 'Vi er glade, fordi', startEn: 'We are happy because', sub: 'vi', verb: 'fik', adv: 'endelig', rest: 'en fast kontrakt', en: 'we finally got a permanent contract' },
  { start: 'Jeg ved godt, at', startEn: 'I know that', sub: 'du', verb: 'har', adv: 'altid', rest: 'travlt om mandagen', en: 'you are always busy on Mondays' },
] as const

/** Word order in a subordinate clause: subject – ikke/altid – verb. */
function subordinateDrill(): GeneratedCloze {
  const c = pick(CLAUSES)
  return {
    text: `${c.start} ___ ${c.rest}.`,
    hint: `(${c.sub} / ${c.verb} / ${c.adv})`,
    en: `${c.startEn} ${c.en}.`,
    answers: [`${c.sub} ${c.adv} ${c.verb}`],
  }
}

const DA_CLAUSES = [
  { sub: 'jeg', past: 'kom', rest: 'til Danmark', en: 'I came to Denmark' },
  { sub: 'hun', past: 'flyttede', rest: 'hjemmefra', en: 'she moved out' },
  { sub: 'han', past: 'var', rest: 'barn', en: 'he was a child' },
  { sub: 'vi', past: 'boede', rest: 'i Berlin', en: 'we lived in Berlin' },
  { sub: 'de', past: 'fik', rest: 'nøglerne til lejligheden', en: 'they got the keys to the flat' },
] as const

const DA_MAINS = [
  { base: 'tale', past: 'talte', rest: 'ikke et ord dansk', enPast: 'didn’t speak a word of Danish' },
  { base: 'kende', past: 'kendte', rest: 'ingen i byen', enPast: 'knew nobody in town' },
  { base: 'have', past: 'havde', rest: 'meget hjemve', enPast: 'was very homesick' },
  { base: 'være', past: 'var', rest: 'meget glad', enPast: 'was very happy' },
] as const

const EN_SUBJECT: Record<string, string> = { jeg: 'I', du: 'you', han: 'he', hun: 'she', vi: 'we', de: 'they' }

/** A sentence that starts with a subordinate clause: the main clause starts with its verb. */
function inversionDrill(): GeneratedCloze {
  const c = pick(DA_CLAUSES)
  const m = pick(DA_MAINS)
  return {
    text: `Da ${c.sub} ${c.past} ${c.rest}, ___ ${m.rest}.`,
    hint: `(${c.sub} / ${m.base}, past)`,
    en: `When ${c.en}, ${EN_SUBJECT[c.sub]} ${c.sub === 'vi' || c.sub === 'de' ? m.enPast.replace(/^was /, 'were ') : m.enPast}.`,
    answers: [`${m.past} ${c.sub}`],
  }
}

/** fordi + clause, for at + infinitive, på grund af + noun. */
function reasonDrill(): GeneratedCloze {
  const sex: Sex = pick(['f', 'm'])
  const name = nameDrawer()(sex)
  const their = pronouns(sex).enHis
  const r = randomInt(0, 2)
  if (r === 0) {
    const why = pick([
      { da: `${pronouns(sex).his} kæreste fik et job her`, en: `${their} partner got a job here` },
      { da: 'det var svært at finde arbejde derhjemme', en: 'it was hard to find work at home' },
      { da: 'universitetet her er meget godt', en: 'the university here is very good' },
      { da: `${pronouns(sex).sub} gerne ville opleve noget nyt`, en: `${pronouns(sex).en} wanted to experience something new` },
    ])
    return { text: `${name} flyttede til Danmark, ___ ${why.da}.`, hint: '(because)', en: `${name} moved to Denmark because ${why.en}.`, answers: ['fordi'] }
  }
  if (r === 1) {
    const why = pick([
      { da: 'læse medicin', en: 'study medicine' },
      { da: 'arbejde som ingeniør', en: 'work as an engineer' },
      { da: 'lære dansk', en: 'learn Danish' },
      { da: 'være sammen med sin kæreste', en: `be with ${their} partner` },
    ])
    return { text: `${name} kom til Danmark ___ ${why.da}.`, hint: '(in order to)', en: `${name} came to Denmark to ${why.en}.`, answers: ['for at'] }
  }
  const why = pick([
    { da: 'et nyt job', en: 'a new job' },
    { da: 'sin kæreste', en: `${their} partner` },
    { da: 'vejret', en: 'the weather' },
    { da: 'larmen fra gaden', en: 'the noise from the street' },
    { da: 'huslejen', en: 'the rent' },
  ])
  const verb = why.da.startsWith('larm') || why.da === 'huslejen' ? 'flyttede fra lejligheden' : 'flyttede til Danmark'
  return {
    text: `${name} ${verb} ___ ${why.da}.`,
    hint: '(because of)',
    en: `${name} ${verb.includes('lejligheden') ? 'moved out of the flat' : 'moved to Denmark'} because of ${why.en}.`,
    answers: ['på grund af'],
  }
}

/** hvornår (question), når (again and again, or future), da (one time in the past). */
function whenDrill(): GeneratedCloze {
  const items = [
    { text: '___ kom du til Danmark?', en: 'When did you come to Denmark?', a: 'hvornår', hint: '(question)' },
    { text: '___ begynder dit nye job?', en: 'When does your new job start?', a: 'hvornår', hint: '(question)' },
    { text: 'Ved du, ___ toget kører?', en: 'Do you know when the train leaves?', a: 'hvornår', hint: '(indirect question)' },
    { text: '___ jeg var lille, boede vi på landet.', en: 'When I was little, we lived in the countryside.', a: 'da', hint: '(one time in the past)' },
    { text: '___ vi flyttede hertil, kendte vi ingen.', en: 'When we moved here, we knew nobody.', a: 'da', hint: '(one time in the past)' },
    { text: 'Hun blev meget glad, ___ hun fik jobbet.', en: 'She was very happy when she got the job.', a: 'da', hint: '(one time in the past)' },
    { text: '___ jeg har hjemve, ringer jeg til min søster.', en: 'When I am homesick, I call my sister.', a: 'når', hint: '(every time)' },
    { text: '___ det regner, tager han bussen.', en: 'When it rains, he takes the bus.', a: 'når', hint: '(every time)' },
    { text: 'Ring til mig, ___ du er færdig.', en: 'Call me when you are done.', a: 'når', hint: '(future)' },
    { text: '___ jeg bliver gammel, vil jeg bo ved vandet.', en: 'When I get old, I want to live by the water.', a: 'når', hint: '(future)' },
    { text: '___ vi var hos mormor, fik vi altid pandekager.', en: 'Whenever we were at grandma’s, we always had pancakes.', a: 'når', hint: '(again and again, even in the past)' },
  ]
  const it = pick(items)
  return { text: it.text, hint: it.hint, en: it.en, answers: [it.a] }
}

/** Arithmetic with for … siden, i, om and siden. */
function timeDrill(): GeneratedCloze {
  const r = randomInt(0, 3)
  const now = randomInt(2025, 2030)
  if (r === 0) {
    const ago = randomInt(2, 12)
    return {
      text: `Det er ${now} nu. Peter kom til Danmark i ${now - ago}. Han kom hertil for ___ år siden.`,
      hint: '(number in words)',
      en: `It is ${now} now. Peter came to Denmark in ${now - ago}. He came here ${ago} years ago.`,
      answers: num(ago),
    }
  }
  if (r === 1) {
    const m = randomInt(0, 6)
    const months = randomInt(2, 5)
    return {
      text: `Det er ${MONTHS[m].da} nu. Mettes kontrakt udløber i ${MONTHS[m + months].da}. Den udløber ___ ${numberToDanish(months)} måneder.`,
      hint: '(in, future)',
      en: `It is ${MONTHS[m].en} now. Mette’s contract runs out in ${MONTHS[m + months].en}. It runs out in ${months} months.`,
      answers: ['om'],
    }
  }
  if (r === 2) {
    const start = randomInt(2012, 2022)
    return {
      text: `Jonas har boet i Odense ___ ${start}.`,
      hint: '(since)',
      en: `Jonas has lived in Odense since ${start}.`,
      answers: ['siden'],
    }
  }
  const months = randomInt(2, 9)
  const which = pick([
    { da: 'Vi har boet her', en: 'We have lived here' },
    { da: 'Hun skal være i Danmark', en: 'She is going to be in Denmark' },
    { da: 'Jeg arbejdede på et hotel', en: 'I worked at a hotel' },
  ])
  return {
    text: `${which.da} ___ ${numberToDanish(months)} måneder.`,
    hint: '(for, a period)',
    en: `${which.en} for ${months} months.`,
    answers: ['i'],
  }
}

const PLACE_WORDS = [
  { da: 'ved siden af', en: 'next to' },
  { da: 'overfor', en: 'opposite', alt: ['over for'] },
  { da: 'i nærheden af', en: 'near' },
  { da: 'på hjørnet af', en: 'on the corner of' },
] as const

/** Where is it? A street plan in words. */
function placeDrill(): GeneratedCloze {
  const [x, y] = twoOf(SHOPS)
  const p = pick(PLACE_WORDS)
  if (p.da === 'på hjørnet af') {
    const street = pick(['Nørregade', 'Jagtvej', 'Bredgade', 'Vesterbrogade', 'Algade'])
    const other = pick(['Torvegade', 'Skolevej', 'Kirkestræde', 'Havnegade'])
    return {
      text: `${cap(x.the)} ligger ___ ${street} og ${other}.`,
      hint: `(${p.en})`,
      en: `The ${x.en} is on the corner of ${street} and ${other}.`,
      answers: [p.da],
    }
  }
  return {
    text: `Undskyld, ligger der ${x.a} her? – Ja, ${x.the} ligger lige ___ ${y.the}.`,
    hint: `(${p.en})`,
    en: `Excuse me, is there a ${x.en} here? – Yes, the ${x.en} is ${p.da === 'i nærheden af' ? 'close to' : `right ${p.en}`} the ${y.en}.`,
    answers: [p.da, ...('alt' in p ? p.alt : [])],
  }
}

/** A Danish question with arithmetic: how long, how long ago. */
function howLongQuestion(): StoryQuestion {
  const age = randomInt(19, 32)
  const years = randomInt(2, 9)
  const name = pick(['Pablo', 'Marta', 'Ravi', 'Julia', 'Tomasz', 'Lucía'])
  return {
    q: `${name} er ${numberToDanish(age + years)} år nu. ${name} kom til Danmark, da ${['Marta', 'Julia', 'Lucía'].includes(name) ? 'hun' : 'han'} var ${numberToDanish(age)}. Hvor mange år er det siden?`,
    answers: [...num(years), `${years} år`, `${numberToDanish(years)} år`, `for ${numberToDanish(years)} år siden`, `${numberToDanish(years)} år siden`],
    en: `${name} is ${age + years} now and came to Denmark at ${age}. How many years ago was that?`,
  }
}

function contractQuestion(): StoryQuestion {
  const m = randomInt(0, 5)
  const months = randomInt(2, 6)
  return {
    q: `Det er ${MONTHS[m].da} nu, og min kontrakt udløber om ${numberToDanish(months)} måneder. I hvilken måned udløber den?`,
    answers: [MONTHS[m + months].da, `i ${MONTHS[m + months].da}`],
    en: `It is ${MONTHS[m].en} now and my contract runs out in ${months} months. In which month does it run out?`,
  }
}

/** Someone moves to Denmark: why, how long ago, the flat, the landlord and the neighbourhood. */
function movingStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const sex: Sex = pick(['f', 'm'])
  const p = pronouns(sex)
  const a = draw(sex)
  const b = draw('f')
  const c = draw('m')
  const home = pick(HOMES)
  const [job, newJob] = twoOf(JOBS)
  const study = pick(STUDIES)
  const bydel = pick(BYDELE)
  const [front, x, y] = (() => {
    const first = pick(SHOPS)
    const second = pick(SHOPS.filter((s) => s !== first))
    const third = pick(SHOPS.filter((s) => s !== first && s !== second))
    return [first, second, third]
  })()
  const age = randomInt(23, 31)
  const years = randomInt(2, 8)

  // Three reasons, each with its own grammar: fordi + clause, for at + infinitive, på grund af + noun.
  const reason = pick([
    {
      da: `${p.Sub} flyttede til Danmark, fordi ${p.his} kæreste fik et job i København.`,
      en: `${p.En} moved to Denmark because ${p.enHis} partner got a job in Copenhagen.`,
      answers: [`fordi ${p.his} kæreste fik et job`, `${p.his} kæreste fik et job`, `fordi ${p.his} kæreste fik et job i københavn`, 'på grund af kæresten'],
      full: sentences(
        `{${a}|${p.Sub}} flyttede til Danmark, fordi ${p.his} kæreste fik et job{| i København| der| her}.`,
        `Fordi ${p.his} kæreste fik et job{| i København| der| her}.`,
        `{${a}|${p.Sub}} flyttede {til Danmark |}på grund af sin kæreste{s job|}.`,
      ),
    },
    {
      da: `${p.Sub} flyttede til Danmark for at læse ${study.da} på universitetet.`,
      en: `${p.En} moved to Denmark to study ${study.en} at the university.`,
      answers: [`for at læse ${study.da}`, `for at studere ${study.da}`, `for at læse ${study.da} på universitetet`, `fordi ${p.sub} ville læse ${study.da}`],
      full: sentences(
        `{${a}|${p.Sub}} flyttede til Danmark for at {læse|studere} ${study.da}{| på universitetet}.`,
        `For at {læse|studere} ${study.da}{| på universitetet}.`,
        `{${a}|${p.Sub}} flyttede til Danmark, fordi ${p.sub} {gerne |}ville {læse|studere} ${study.da}{| på universitetet}.`,
      ),
    },
    {
      da: `${p.Sub} flyttede til Danmark på grund af et job som ${newJob.da}.`,
      en: `${p.En} moved to Denmark because of a job as ${newJob.en === 'engineer' || newJob.en === 'architect' ? 'an' : 'a'} ${newJob.en}.`,
      answers: [`på grund af et job`, `på grund af et job som ${newJob.da}`, `fordi ${p.sub} fik et job som ${newJob.da}`, `et job som ${newJob.da}`],
      full: sentences(
        `{${a}|${p.Sub}} flyttede til Danmark på grund af et job{| som ${newJob.da}}.`,
        `På grund af et job{| som ${newJob.da}}.`,
        `{${a}|${p.Sub}} flyttede til Danmark, fordi ${p.sub} fik et job{| som ${newJob.da}}.`,
      ),
    },
  ])

  say(`${a} kommer fra ${home.city} i ${home.land}.`, `${a} is from ${home.city} in ${home.en}.`)
  say(
    `Før ${p.sub} kom til Danmark, arbejdede ${p.sub} som ${job.da} i ${home.city}.`,
    `Before ${p.en} came to Denmark, ${p.en} worked as ${job.en === 'engineer' || job.en === 'architect' ? 'an' : 'a'} ${job.en} in ${home.city}.`,
  )
  say(reason.da, reason.en)
  say(
    `${p.Sub} var ${numberToDanish(age)} år, da ${p.sub} kom hertil. Nu er ${p.sub} ${numberToDanish(age + years)}.`,
    `${p.En} was ${age} when ${p.en} came here. Now ${p.en} is ${age + years}.`,
  )
  say(
    `I begyndelsen boede ${p.sub} hos en ven, men nu har ${p.sub} en lejelejlighed ${bydel.prep} ${bydel.da}.`,
    `At the beginning ${p.en} lived with a friend, but now ${p.en} has a rented flat in ${bydel.da}.`,
  )
  say(
    `Huset ejes af ${b}. Hun bor selv i stuen, og ${c} bor på første sal ved siden af ${a}.`,
    `The house is owned by ${b}. She lives on the ground floor herself, and ${c} lives on the first floor next to ${a}.`,
  )
  say(
    `Lige overfor huset ligger ${front.a}. ${cap(x.the)} ligger ved siden af ${y.the}.`,
    `Right opposite the house there is a ${front.en}. The ${x.en} is next to the ${y.en}.`,
  )
  say(`En dag møder ${a} ${b} i gården.`, `One day ${a} meets ${b} in the courtyard.`)
  say(`${b}: Har du det godt i lejligheden?`, `${b}: Do you like it in the flat?`)
  say(
    `${a}: Ja, men om søndagen har jeg tit hjemve, fordi hele min familie spiser sammen derhjemme.`,
    `${a}: Yes, but on Sundays I am often homesick, because my whole family eats together back home.`,
  )
  say(`${b}: Så kom ned til mig på søndag. Jeg laver altid for meget mad!`, `${b}: Then come down to me on Sunday. I always cook too much food!`)

  const n = numberToDanish(years)
  return {
    da,
    en,
    questions: [
      {
        q: `Hvorfor flyttede ${a} til Danmark?`,
        answers: reason.answers,
        full: reason.full,
        en: `Why did ${a} move to Denmark?`,
      },
      {
        q: `Hvad lavede ${a}, før ${p.sub} kom til Danmark?`,
        answers: [`${p.sub} var ${job.da}`, `${p.sub} arbejdede som ${job.da}`, job.da, `som ${job.da}`],
        full: sentences(
          `{${a}|${p.Sub}} arbejdede som ${job.da}{| i ${home.city}}.`,
          `{${a}|${p.Sub}} var ${job.da}{| i ${home.city}}.`,
          `Før ${p.sub} kom til Danmark, {arbejdede ${p.sub} som|var ${p.sub}} ${job.da}{| i ${home.city}}.`,
        ),
        almost: { answers: [`en ${job.da}`, `${p.sub} var en ${job.da}`], hint: 'No article before a job: hun er lærer.' },
        en: `What did ${a} do before ${p.en} came to Denmark?`,
      },
      {
        q: `Hvor længe har ${a} boet i Danmark?`,
        answers: [...num(years), `${years} år`, `${n} år`, `i ${n} år`],
        full: sentences(
          `{${a}|${p.Sub}} har boet i Danmark i ${n} år.`,
          `{${a}|${p.Sub}} har boet {her|i Danmark} i ${n} år.`,
          `{${a}|${p.Sub}} kom til Danmark for ${n} år siden.`,
          `I ${n} år.`,
        ),
        almost: { answers: [`for ${n} år siden`], hint: 'for … siden means "ago". "For three years" is i tre år.' },
        en: `How long has ${a} lived in Denmark?`,
      },
      {
        q: `Hvem er ${genitive(a)} udlejer?`,
        answers: [b, `det er ${b}`, `${b} er`],
        full: sentences(`${b} er ${genitive(a)} udlejer.`, `${p.his === 'hans' ? 'Hans' : 'Hendes'} udlejer er ${b}.`, `Det er ${b}.`),
        almost: { answers: [c, `det er ${c}`], hint: `${c} is the neighbour. Who owns the house?` },
        en: `Who is ${genitive(a)} landlord?`,
      },
      {
        q: `Hvad ligger ved siden af ${x.the}?`,
        answers: [y.the, y.a],
        full: sentences(`${cap(y.the)} ligger ved siden af ${x.the}.`, `Det gør ${y.the}.`, `{Der ligger|Det er} ${y.a}{| ved siden af ${x.the}}.`),
        en: `What is next to the ${x.en}?`,
      },
      {
        q: `Hvorfor har ${a} hjemve om søndagen?`,
        answers: [`fordi ${p.his} familie spiser sammen`, `${p.his} familie spiser sammen`, `fordi hele ${p.his} familie spiser sammen`, `fordi ${p.his} familie spiser sammen derhjemme`],
        full: sentences(
          `{Fordi|${p.Sub} har hjemve, fordi} hele ${p.his} familie spiser sammen {derhjemme|i ${home.land}|om søndagen}.`,
          `{Fordi|${p.Sub} har hjemve, fordi} {hele |}${p.his} familie spiser sammen{| derhjemme| i ${home.land}| om søndagen}.`,
        ),
        almost: { answers: [`fordi ${p.sub} familie spiser sammen`, `fordi sin familie spiser sammen`], hint: `In a subordinate clause the family is the subject, so it is ${p.his} familie (not sin).` },
        en: `Why is ${a} homesick on Sundays?`,
      },
      {
        q: `Hvorfor skal ${a} ned til ${b} på søndag?`,
        answers: [`for at spise`, `for at spise med ${b}`, `fordi ${b} inviterer`, `for at spise sammen`, 'for at spise med hende', `fordi ${p.sub} har hjemve`],
        full: sentences(
          `{${a}|${p.Sub}} skal ned til {${b}|hende} for at spise{| sammen| med hende| med ${b}}.`,
          `For at spise{| sammen| med hende| med ${b}}.`,
          `Fordi ${p.sub} har hjemve, og ${b} laver for meget mad.`,
          `Fordi ${b} {altid |}laver for meget mad.`,
        ),
        en: `Why is ${a} going down to ${b} on Sunday?`,
      },
    ],
  }
}

export const dtg2p1: UnitContent = {
  sessionWords: 6,
  drills: [subordinateDrill, inversionDrill, reasonDrill, whenDrill, timeDrill, placeDrill],
  questions: [howLongQuestion, contractQuestion],
  story: movingStory,
}

// ---------- K2: reflexive verbs, der/som, mange/meget, ude/ud, calling in sick ----------

const REFLEXIVE_SUBJECTS = [
  { da: 'jeg', refl: 'mig', en: 'I', be: 'am' },
  { da: 'du', refl: 'dig', en: 'you', be: 'are' },
  { da: 'han', refl: 'sig', en: 'he', be: 'is' },
  { da: 'hun', refl: 'sig', en: 'she', be: 'is' },
  { da: 'vi', refl: 'os', en: 'we', be: 'are' },
  { da: 'I', refl: 'jer', en: 'you (all)', be: 'are' },
  { da: 'de', refl: 'sig', en: 'they', be: 'are' },
] as const

const REFLEXIVE_VERBS = [
  { da: 'melder', rest: 'syg i dag', en: (s: string, third: boolean) => `${s} ${third ? 'calls' : 'call'} in sick today` },
  { da: 'glæder', rest: 'til weekenden', en: (s: string, third: boolean) => `${s} ${third ? 'is' : s === 'I' ? 'am' : 'are'} looking forward to the weekend` },
  { da: 'keder', rest: 'på mødet', en: (s: string, third: boolean) => `${s} ${third ? 'is' : s === 'I' ? 'am' : 'are'} bored at the meeting` },
  { da: 'skynder', rest: 'hjem fra arbejde', en: (s: string, third: boolean) => `${s} ${third ? 'hurries' : 'hurry'} home from work` },
] as const

/** Reflexive pronouns: mig, dig, sig, os, jer, sig. */
function reflexiveDrill(): GeneratedCloze {
  const useName = randomInt(0, 3) === 0
  const s = pick(REFLEXIVE_SUBJECTS)
  const v = pick(REFLEXIVE_VERBS)
  const name = pick(['Mette', 'Jonas', 'Ida', 'Kasper'])
  const subj = useName ? name : s.da
  const third = useName || s.da === 'han' || s.da === 'hun'
  const enSubj = useName ? name : s.en
  const text = `${cap(subj)} ${v.da} ___ ${v.rest}.`
  return {
    text,
    hint: '(reflexive pronoun)',
    en: `${cap(v.en(enSubj, third))}.`,
    answers: [useName ? 'sig' : s.refl],
  }
}

const REL_NOUNS = [
  { da: 'kollega', en: 'colleague' },
  { da: 'vejleder', en: 'supervisor' },
  { da: 'projektleder', en: 'project manager' },
  { da: 'lærer', en: 'teacher' },
  { da: 'nabo', en: 'neighbour' },
] as const

const REL_SUBJECT = [
  { da: 'altid kommer for sent', en: 'always comes late' },
  { da: 'aldrig har tid', en: 'never has time' },
  { da: 'taler fem sprog', en: 'speaks five languages' },
  { da: 'har ansvar for projektet', en: 'is responsible for the project' },
  { da: 'meldte sig syg i går', en: 'called in sick yesterday' },
] as const

const REL_OBJECT = [
  { da: 'jeg har haft i to år', en: 'I have had for two years' },
  { da: 'alle kan lide', en: 'everybody likes' },
  { da: 'jeg mødte i kantinen', en: 'I met in the canteen' },
  { da: 'vi fik i januar', en: 'we got in January' },
] as const

/** der or som: subject of the relative clause takes both, object only som. */
function relativeDrill(): GeneratedCloze {
  const n = pick(REL_NOUNS)
  if (randomInt(0, 1) === 0) {
    const c = pick(REL_SUBJECT)
    return {
      text: `Det er den ${n.da}, ___ ${c.da}.`,
      hint: '(der or som)',
      en: `That is the ${n.en} who ${c.en}.`,
      answers: ['der', 'som'],
    }
  }
  const c = pick(REL_OBJECT)
  return {
    text: `Det er den ${n.da}, ___ ${c.da}.`,
    hint: '(der or som)',
    en: `That is the ${n.en} ${c.en}.`,
    answers: ['som'],
  }
}

const MANGE_MEGET = [
  { text: 'Hun har ___ møder i denne uge.', en: 'She has a lot of meetings this week.', a: 'mange' },
  { text: 'Vi har ___ arbejde lige nu.', en: 'We have a lot of work right now.', a: 'meget' },
  { text: 'Der er ___ udlændinge i min afdeling.', en: 'There are many foreigners in my department.', a: 'mange' },
  { text: 'Som projektleder har man ___ ansvar.', en: 'As a project manager you have a lot of responsibility.', a: 'meget' },
  { text: 'Jeg har ikke så ___ tid i dag.', en: 'I don’t have much time today.', a: 'meget' },
  { text: 'Hvor ___ kolleger har du?', en: 'How many colleagues do you have?', a: 'mange' },
  { text: 'Hvor ___ tjener man som sygeplejerske?', en: 'How much do you earn as a nurse?', a: 'meget' },
  { text: 'Han drikker alt for ___ kaffe på arbejdet.', en: 'He drinks far too much coffee at work.', a: 'meget' },
  { text: 'Der var ___ larm i kantinen.', en: 'There was a lot of noise in the canteen.', a: 'meget' },
  { text: 'Hun får rigtig ___ e-mails hver dag.', en: 'She gets a great many emails every day.', a: 'mange' },
  { text: 'Min vejleder er ___ dygtig.', en: 'My supervisor is very skilled.', a: 'meget' },
  { text: 'Vi har ikke ___ arbejdsopgaver i juli.', en: 'We don’t have many tasks in July.', a: 'mange' },
] as const

/** mange (count) or meget (mass, and "very"). */
function mangeMegetDrill(): GeneratedCloze {
  const it = pick(MANGE_MEGET)
  return { text: it.text, hint: '(mange / meget)', en: it.en, answers: [it.a] }
}

const PLACE_MOVE = [
  { text: 'Er Lars her? – Nej, han er gået ___.', en: 'Is Lars here? – No, he has gone home.', a: 'hjem', hint: '(home)' },
  { text: 'Mette arbejder ___ i dag, fordi hendes datter er syg.', en: 'Mette is working at home today, because her daughter is ill.', a: 'hjemme', hint: '(at home)' },
  { text: 'Chefen er ___ og rejse hele ugen.', en: 'The boss is away travelling all week.', a: 'ude', hint: '(out)' },
  { text: 'Det regner ikke mere. Skal vi gå ___ og spise frokost?', en: 'It has stopped raining. Shall we go out and have lunch?', a: 'ud', hint: '(out)' },
  { text: 'Hvor er Søren? – Han sidder ___ på sit kontor.', en: 'Where is Søren? – He is sitting in his office.', a: 'inde', hint: '(in)' },
  { text: 'Bank på og gå bare ___.', en: 'Knock and just go in.', a: 'ind', hint: '(in)' },
  { text: 'Kantinen ligger ___ på fjerde sal.', en: 'The canteen is up on the fourth floor.', a: 'oppe', hint: '(up)' },
  { text: 'Vi tager elevatoren ___ til kantinen.', en: 'We take the lift up to the canteen.', a: 'op', hint: '(up)' },
  { text: 'Cyklerne står ___ i kælderen.', en: 'The bikes are down in the basement.', a: 'nede', hint: '(down)' },
  { text: 'Kan du gå ___ i kælderen og hente papir?', en: 'Can you go down to the basement and get some paper?', a: 'ned', hint: '(down)' },
] as const

/** Place or movement: ude/ud, inde/ind, hjemme/hjem, oppe/op, nede/ned. */
function placeMoveDrill(): GeneratedCloze {
  const it = pick(PLACE_MOVE)
  return { text: it.text, hint: it.hint, en: it.en, answers: [it.a] }
}

const CANCEL_REASONS = [
  { sub: 'jeg', verb: 'har', adv: 'stadig', rest: 'feber', en: 'I still have a fever' },
  { sub: 'min søn', verb: 'er', adv: 'desværre', rest: 'syg', en: 'my son is ill, unfortunately' },
  { sub: 'toget', verb: 'kører', adv: 'ikke', rest: 'i dag', en: 'the train isn’t running today' },
  { sub: 'jeg', verb: 'kan', adv: 'ikke', rest: 'finde mine nøgler', en: 'I can’t find my keys' },
  { sub: 'vi', verb: 'har', adv: 'også', rest: 'et møde klokken ti', en: 'we also have a meeting at ten' },
] as const

/** Cancelling: fordi + subordinate word order. */
function cancelDrill(): GeneratedCloze {
  const r = pick(CANCEL_REASONS)
  const start = pick([
    { da: 'Jeg må desværre aflyse vores aftale, fordi', en: 'Unfortunately I have to cancel our appointment because' },
    { da: 'Kan vi flytte mødet? Jeg kan ikke komme, fordi', en: 'Can we move the meeting? I can’t come because' },
    { da: 'Jeg melder afbud til festen, fordi', en: 'I am sending my apologies for the party because' },
  ])
  return {
    text: `${start.da} ___ ${r.rest}.`,
    hint: `(${r.sub} / ${r.verb} / ${r.adv})`,
    en: `${start.en} ${r.en}.`,
    answers: [`${r.sub} ${r.adv} ${r.verb}`],
  }
}

/** A meeting moved by some days. */
function movedMeetingQuestion(): StoryQuestion {
  const day = randomInt(0, 2)
  const shift = randomInt(1, 2)
  const target = DAYS[day + shift].da
  return {
    q: `Mødet var på ${DAYS[day].da}, men vi flytter det ${numberToDanish(shift) === 'en' ? 'en dag' : `${numberToDanish(shift)} dage`} senere. Hvilken dag er mødet nu?`,
    answers: [target, `på ${target}`, `det er på ${target}`, `mødet er på ${target}`],
    en: `The meeting was on ${DAYS[day].en}, but we are moving it ${shift} day${shift > 1 ? 's' : ''} later. Which day is the meeting now?`,
  }
}

/** A Monday at the office: who is who, who is ill, and when the meeting can be held. */
function officeStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const sexA: Sex = pick(['f', 'm'])
  const sexB: Sex = pick(['f', 'm'])
  const sexC: Sex = pick(['f', 'm'])
  const pa = pronouns(sexA)
  const pb = pronouns(sexB)
  const pc = pronouns(sexC)
  const a = draw(sexA)
  const b = draw(sexB)
  const c = draw(sexC)
  const d = draw(pick(['f', 'm']))
  const firm = pick([
    { da: 'et IT-firma i Aarhus', en: 'an IT company in Aarhus', edu: 'ingeniør', eduEn: 'engineer' },
    { da: 'et reklamebureau i København', en: 'an advertising agency in Copenhagen', edu: 'grafisk designer', eduEn: 'graphic designer' },
    { da: 'et byggefirma i Odense', en: 'a construction company in Odense', edu: 'arkitekt', eduEn: 'architect' },
  ])
  const months = randomInt(3, 6)
  const yearsA = randomInt(4, 9)
  const yearsC = yearsA + pick([-2, -1, 1, 2, 3])
  const sickDays = randomInt(2, 3) // from Monday: back on Wednesday or Thursday
  const dBackIndex = randomInt(2, 4)
  const dBack = DAYS[dBackIndex]
  const meeting = DAYS[Math.max(sickDays, dBackIndex)]
  const longest = yearsA > yearsC ? a : c

  say(`Det er mandag morgen i ${firm.da}.`, `It is Monday morning at ${firm.en}.`)
  say(
    `${a} er projektleder og har ansvar for et stort projekt. ${pa.Sub} har arbejdet i firmaet i ${numberToDanish(yearsA)} år.`,
    `${a} is a project manager and is responsible for a big project. ${pa.En} has worked at the company for ${yearsA} years.`,
  )
  say(
    `${b} er ny. ${pb.Sub} er i praktik i ${numberToDanish(months)} måneder, fordi ${pb.sub} læser til ${firm.edu}.`,
    `${b} is new. ${pb.En} is doing an internship for ${months} months, because ${pb.en} is studying to become ${aOrAn(firm.eduEn)}.`,
  )
  say(
    `Klokken otte ringer ${c}, der har været i firmaet i ${numberToDanish(yearsC)} år, og melder sig syg.`,
    `At eight o’clock ${c}, who has been at the company for ${yearsC} years, calls in sick.`,
  )
  say(
    `${pc.Sub} har feber, og lægen siger, at ${pc.sub} skal blive hjemme i ${numberToDanish(sickDays)} dage fra i dag.`,
    `${pc.En} has a fever, and the doctor says ${pc.en} must stay at home for ${sickDays} days from today.`,
  )
  say(`Chefen, ${d}, er ude og rejse og kommer først tilbage på kontoret på ${dBack.da}.`, `The boss, ${d}, is away travelling and won’t be back in the office until ${dBack.en}.`)
  say(
    `${a} skulle have holdt et møde med ${c} og ${d} i dag. Nu flytter ${pa.sub} mødet til den første dag, hvor de alle tre er på kontoret.`,
    `${a} was going to have a meeting with ${c} and ${d} today. Now ${pa.en} moves the meeting to the first day when all three of them are in the office.`,
  )
  say(`${b}: Hvad skal jeg så lave i dag?`, `${b}: So what shall I do today?`)
  say(`${a}: Du kan hjælpe mig med præsentationen. Den skal være færdig til mødet.`, `${a}: You can help me with the presentation. It has to be ready for the meeting.`)
  say(`${b}: Fint! Jeg glæder mig til at se, hvordan sådan et projekt foregår.`, `${b}: Great! I am looking forward to seeing how a project like that works.`)

  return {
    da,
    en,
    questions: [
      {
        q: `Hvem er projektleder?`,
        answers: [a, `det er ${a}`, `${a} er projektleder`],
        full: sentences(`${a} er projektleder.`, `Det er ${a}.`, `Det er ${a}, der er projektleder.`),
        almost: { answers: [d, `det er ${d}`], hint: `${d} is the boss. Who is responsible for the project?` },
        en: `Who is the project manager?`,
      },
      {
        q: `Hvorfor er ${c} ikke på arbejde?`,
        answers: [`${pc.sub} er syg`, `fordi ${pc.sub} er syg`, `${pc.sub} har feber`, `fordi ${pc.sub} har feber`, `${pc.sub} har meldt sig syg`, 'feber', 'syg'],
        full: sentences(
          `{Fordi ${pc.sub}|${cap(pc.sub)}|${c}} {er syg|har feber}.`,
          `{${c}|${pc.Sub}} er ikke på arbejde, fordi ${pc.sub} {er syg|har feber}.`,
          `{${c}|${pc.Sub}} har meldt sig syg{|, fordi ${pc.sub} har feber}.`,
        ),
        almost: { answers: [`${pc.sub} har meldt ${pc.obj} syg`], hint: `Reflexive: ${pc.sub} melder sig syg.` },
        en: `Why isn’t ${c} at work?`,
      },
      {
        q: `Hvilken dag holder de mødet?`,
        answers: [meeting.da, `på ${meeting.da}`, `de holder mødet på ${meeting.da}`],
        full: sentences(`De holder mødet på ${meeting.da}.`, `Mødet er på ${meeting.da}.`, `{De holder det|Det er} på ${meeting.da}.`, `På ${meeting.da}.`),
        en: `On which day do they hold the meeting?`,
      },
      {
        q: `Hvem har arbejdet længst i firmaet, ${a} eller ${c}?`,
        answers: [longest, `det har ${longest}`, `${longest} har`],
        full: sentences(`${longest} har arbejdet længst i firmaet.`, `Det har ${longest}.`, `${longest} har arbejdet {der|i firmaet} længst.`),
        en: `Who has worked longest at the company, ${a} or ${c}?`,
      },
      {
        q: `Hvad læser ${b} til?`,
        answers: [firm.edu, `${pb.sub} læser til ${firm.edu}`, `til ${firm.edu}`],
        full: sentences(`{${b}|${pb.Sub}} læser til ${firm.edu}.`),
        almost: { answers: [`en ${firm.edu}`, `til en ${firm.edu}`], hint: 'No article: hun læser til ingeniør.' },
        en: `What is ${b} studying to become?`,
      },
      {
        q: `Hvor længe skal ${b} være i praktik?`,
        answers: [...num(months), `${months} måneder`, `${numberToDanish(months)} måneder`, `i ${numberToDanish(months)} måneder`],
        full: sentences(`{${b}|${pb.Sub}} skal være i praktik i ${numberToDanish(months)} måneder.`, `I ${numberToDanish(months)} måneder.`),
        en: `How long is ${b} going to be an intern?`,
      },
    ],
  }
}

// ---------- K3: adjectives in all forms, den/det/de, hvad for en, prices ----------

interface Adjective {
  base: string
  /** et-word, indefinite */
  t: string
  /** definite singular and after min/mit/genitive */
  e: string
  /** plural (indefinite and definite) */
  pl: string
  en: string
}

const ADJ: Adjective[] = [
  { base: 'sort', t: 'sort', e: 'sorte', pl: 'sorte', en: 'black' },
  { base: 'grøn', t: 'grønt', e: 'grønne', pl: 'grønne', en: 'green' },
  { base: 'rød', t: 'rødt', e: 'røde', pl: 'røde', en: 'red' },
  { base: 'blå', t: 'blåt', e: 'blå', pl: 'blå', en: 'blue' },
  { base: 'grå', t: 'gråt', e: 'grå', pl: 'grå', en: 'grey' },
  { base: 'lilla', t: 'lilla', e: 'lilla', pl: 'lilla', en: 'purple' },
  { base: 'ny', t: 'nyt', e: 'nye', pl: 'nye', en: 'new' },
  { base: 'gammel', t: 'gammelt', e: 'gamle', pl: 'gamle', en: 'old' },
  { base: 'pæn', t: 'pænt', e: 'pæne', pl: 'pæne', en: 'nice' },
  { base: 'grim', t: 'grimt', e: 'grimme', pl: 'grimme', en: 'ugly' },
  { base: 'billig', t: 'billigt', e: 'billige', pl: 'billige', en: 'cheap' },
  { base: 'dyr', t: 'dyrt', e: 'dyre', pl: 'dyre', en: 'expensive' },
  { base: 'lækker', t: 'lækkert', e: 'lækre', pl: 'lækre', en: 'lovely' },
  { base: 'brugt', t: 'brugt', e: 'brugte', pl: 'brugte', en: 'second-hand' },
  { base: 'lille', t: 'lille', e: 'lille', pl: 'små', en: 'small' },
]

const THINGS = [
  { sg: 'jakke', pl: 'jakker', g: 'en', en: 'jacket', enPl: 'jackets' },
  { sg: 'trøje', pl: 'trøjer', g: 'en', en: 'jumper', enPl: 'jumpers' },
  { sg: 'skjorte', pl: 'skjorter', g: 'en', en: 'shirt', enPl: 'shirts' },
  { sg: 'rygsæk', pl: 'rygsække', g: 'en', en: 'backpack', enPl: 'backpacks' },
  { sg: 'lænestol', pl: 'lænestole', g: 'en', en: 'armchair', enPl: 'armchairs' },
  { sg: 'kommode', pl: 'kommoder', g: 'en', en: 'chest of drawers', enPl: 'chests of drawers' },
  { sg: 'tørklæde', pl: 'tørklæder', g: 'et', en: 'scarf', enPl: 'scarves' },
  { sg: 'slips', pl: 'slips', g: 'et', en: 'tie', enPl: 'ties' },
  { sg: 'bælte', pl: 'bælter', g: 'et', en: 'belt', enPl: 'belts' },
  { sg: 'jakkesæt', pl: 'jakkesæt', g: 'et', en: 'suit', enPl: 'suits' },
  { sg: 'bord', pl: 'borde', g: 'et', en: 'table', enPl: 'tables' },
  { sg: 'tæppe', pl: 'tæpper', g: 'et', en: 'blanket', enPl: 'blankets' },
] as const

/** One adjective in all its forms: indefinite, plural, definite and after a possessive. */
function adjectiveDrill(): GeneratedCloze {
  const a = pick(ADJ)
  const n = pick(THINGS)
  const et = n.g === 'et'
  const owner = pick(['Annas', 'Peters', 'min', 'din', 'hans', 'hendes'])
  const ownerForm = owner === 'min' ? (et ? 'mit' : 'min') : owner === 'din' ? (et ? 'dit' : 'din') : owner
  const ownerEn: Record<string, string> = { Annas: 'Anna’s', Peters: 'Peter’s', min: 'my', din: 'your', hans: 'his', hendes: 'her' }
  switch (randomInt(0, 4)) {
    case 0:
      return { text: `Jeg har købt ${n.g} ___ ${n.sg} på loppemarkedet.`, hint: `(${a.base})`, en: `I bought ${aOrAn(a.en)} ${n.en} at the flea market.`, answers: [et ? a.t : a.base] }
    case 1:
      return { text: `Hun har to ___ ${n.pl}.`, hint: `(${a.base})`, en: `She has two ${a.en} ${n.enPl}.`, answers: [a.pl] }
    case 2:
      return { text: `${et ? 'Det' : 'Den'} ___ ${n.sg} er på udsalg.`, hint: `(${a.base})`, en: `The ${a.en} ${n.en} is in the sale.`, answers: [a.e] }
    case 3:
      return { text: `De ___ ${n.pl} er på tilbud i dag.`, hint: `(${a.base})`, en: `The ${a.en} ${n.enPl} are on offer today.`, answers: [a.pl] }
    default:
      return { text: `Har du set ${ownerForm} ___ ${n.sg}?`, hint: `(${a.base})`, en: `Have you seen ${ownerEn[owner]} ${a.en} ${n.en}?`, answers: [a.e] }
  }
}

const LOST_PLACES = [
  { da: 'på sofaen', en: 'on the sofa' },
  { da: 'i entréen', en: 'in the hall' },
  { da: 'under sengen', en: 'under the bed' },
  { da: 'nede i kælderen', en: 'down in the basement' },
  { da: 'oppe på loftet', en: 'up in the attic' },
  { da: 'i din rygsæk', en: 'in your backpack' },
] as const

const LOST_THINGS = [
  { da: 'pung', g: 'en', en: 'wallet' },
  { da: 'paraply', g: 'en', en: 'umbrella' },
  { da: 'regnfrakke', g: 'en', en: 'raincoat' },
  { da: 'tørklæde', g: 'et', en: 'scarf' },
  { da: 'bælte', g: 'et', en: 'belt' },
  { da: 'nøgler', g: 'pl', en: 'keys' },
  { da: 'handsker', g: 'pl', en: 'gloves' },
  { da: 'høretelefoner', g: 'pl', en: 'headphones' },
  { da: 'støvler', g: 'pl', en: 'boots' },
] as const

/** den / det / de for a thing you already named. */
function itDrill(): GeneratedCloze {
  const t = pick(LOST_THINGS)
  const p = pick(LOST_PLACES)
  const my = t.g === 'pl' ? 'mine' : t.g === 'et' ? 'mit' : 'min'
  const it = t.g === 'pl' ? 'de' : t.g === 'et' ? 'det' : 'den'
  const verb = t.da === 'støvler' ? 'står' : 'ligger'
  return {
    text: `Har du set ${my} ${t.da}? – Ja, ___ ${verb} ${p.da}.`,
    hint: '(it / they)',
    en: `Have you seen my ${t.en}? – Yes, ${t.g === 'pl' ? 'they are' : 'it is'} ${p.en}.`,
    answers: [it],
  }
}

/** Hvad for en / et / nogle. */
function whichDrill(): GeneratedCloze {
  const n = pick(THINGS)
  const a = pick(ADJ.filter((x) => x.base !== 'lille'))
  if (randomInt(0, 2) === 0) {
    return {
      text: `Hvad for ___ ${n.pl} kan du bedst lide? – De ${a.pl}.`,
      hint: '(which)',
      en: `Which ${n.enPl} do you like best? – The ${a.en} ones.`,
      answers: ['nogle'],
    }
  }
  const et = n.g === 'et'
  return {
    text: `Hvad for ___ ${n.sg} vil du have? – ${et ? 'Det' : 'Den'} ${a.e}.`,
    hint: '(which)',
    en: `Which ${n.en} do you want? – The ${a.en} one.`,
    answers: [n.g],
  }
}

/** Sale prices: subtraction and billigere/dyrere. */
function priceDrill(): GeneratedCloze {
  const n = pick(THINGS)
  const et = n.g === 'et'
  const price = randomInt(4, 18) * 50
  if (randomInt(0, 1) === 0) {
    const off = randomInt(1, Math.min(6, price / 50 - 1)) * 50
    return {
      text: `${cap(n.g)} ${n.sg} kostede ${price} kroner, men på udsalget er ${et ? 'det' : 'den'} ${off} kroner billigere. Nu koster ${et ? 'det' : 'den'} ___ kroner.`,
      hint: '(number)',
      en: `A ${n.en} cost ${price} kroner, but in the sale it is ${off} kroner cheaper. Now it costs ${price - off} kroner.`,
      answers: num(price - off),
    }
  }
  const [x, y] = twoOf(ADJ.filter((a) => ['sort', 'grøn', 'rød', 'blå', 'grå', 'lilla'].includes(a.base)))
  const other = price + randomInt(1, 6) * 50
  const cheaper = randomInt(0, 1) === 0
  const the = et ? 'Det' : 'Den'
  return {
    text: `${the} ${x.e} ${n.sg} koster ${price} kroner, og ${the.toLowerCase()} ${y.e} koster ${other} kroner. ${cheaper ? `${the} ${x.e}` : `${the} ${y.e}`} er ___ end ${cheaper ? `${the.toLowerCase()} ${y.e}` : `${the.toLowerCase()} ${x.e}`}.`,
    hint: cheaper ? '(billig)' : '(dyr)',
    en: `The ${x.en} ${n.en} costs ${price} kroner and the ${y.en} one costs ${other} kroner. The ${cheaper ? x.en : y.en} one is ${cheaper ? 'cheaper' : 'more expensive'} than the ${cheaper ? y.en : x.en} one.`,
    answers: [cheaper ? 'billigere' : 'dyrere'],
  }
}

/** Two flatmates tidy up and sell things at a flea market. */
function fleaMarketStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const sexA: Sex = pick(['f', 'm'])
  const sexB: Sex = pick(['f', 'm'])
  const pa = pronouns(sexA)
  const pb = pronouns(sexB)
  const a = draw(sexA)
  const b = draw(sexB)
  const lampColour = pick(ADJ.filter((x) => ['grøn', 'rød', 'lilla', 'blå'].includes(x.base)))
  const scarfColour = pick(ADJ.filter((x) => ['grøn', 'rød', 'sort', 'grå', 'blå'].includes(x.base) && x !== lampColour))
  const lamp = randomInt(2, 8) * 25
  const clothes = randomInt(3, 12) * 25
  const scarf = randomInt(2, 4) * 20
  const total = lamp + clothes
  const keysPlace = pick(LOST_PLACES.filter((p) => p.da !== 'i din rygsæk'))
  const grandma = pick([{ da: 'mormor', en: 'grandmother (mother’s mother)' }, { da: 'farmor', en: 'grandmother (father’s mother)' }])

  say(`${a} og ${b} bor sammen i en lille lejlighed. På lørdag rydder de op, fordi der er alt for meget rod.`, `${a} and ${b} live together in a small flat. On Saturday they tidy up, because there is far too much mess.`)
  say(`I kælderen finder de en gammel lænestol, en ${lampColour.base} lampe og en stor kasse med tøj.`, `In the basement they find an old armchair, a ${lampColour.en} lamp and a big box of clothes.`)
  say(`Lænestolen var ${genitive(b)} ${grandma.da}s, så ${pb.sub} vil ikke smide den ud.`, `The armchair was ${genitive(b)} ${grandma.en}’s, so ${pb.en} doesn’t want to throw it out.`)
  say(`Lampen er ${genitive(a)}, men ${pa.sub} synes, den er grim.`, `The lamp is ${genitive(a)}, but ${pa.en} thinks it is ugly.`)
  say('De beslutter at sælge lampen og tøjet på loppemarkedet på søndag.', 'They decide to sell the lamp and the clothes at the flea market on Sunday.')
  say(`${b}: Har du set mine nøgler? Jeg kan ikke finde dem.`, `${b}: Have you seen my keys? I can’t find them.`)
  say(`${a}: Ja, de ligger ${keysPlace.da}.`, `${a}: Yes, they are ${keysPlace.en}.`)
  say(`På loppemarkedet sælger de lampen for ${numberToDanish(lamp)} kroner og tøjet for ${numberToDanish(clothes)} kroner.`, `At the flea market they sell the lamp for ${lamp} kroner and the clothes for ${clothes} kroner.`)
  say(`Bagefter køber ${a} et ${scarfColour.t} tørklæde for ${numberToDanish(scarf)} kroner. Det er næsten nyt.`, `Afterwards ${a} buys a ${scarfColour.en} scarf for ${scarf} kroner. It is almost new.`)

  return {
    da,
    en,
    questions: [
      {
        q: 'Hvem ejer lampen?',
        answers: [a, `det gør ${a}`, `${genitive(a)}`, `den er ${genitive(a)}`],
        full: sentences(`${a} ejer lampen.`, `Det gør ${a}.`, `{Lampen|Den} er ${genitive(a)}.`, `Det er ${genitive(a)} lampe.`),
        almost: { answers: [b, genitive(b)], hint: `The armchair is ${genitive(b)}. Who thinks the lamp is ugly?` },
        en: 'Who owns the lamp?',
      },
      {
        q: `Hvorfor vil ${b} ikke smide lænestolen ud?`,
        answers: [`den var ${pb.his} ${grandma.da}s`, `fordi den var ${pb.his} ${grandma.da}s`, `det var ${pb.his} ${grandma.da}s`, `fordi det var ${pb.his} ${grandma.da}s`, `${grandma.da}s`],
        full: sentences(
          `{Fordi den|Den} var ${pb.his} ${grandma.da}s.`,
          `{${b}|${pb.Sub}} vil ikke smide den ud, fordi den var ${pb.his} ${grandma.da}s.`,
          `Fordi lænestolen var ${pb.his} ${grandma.da}s.`,
        ),
        almost: { answers: [`fordi den var sin ${grandma.da}s`, `den var sin ${grandma.da}s`], hint: `In the fordi clause the subject is den, so it is ${pb.his} ${grandma.da}s, not sin.` },
        en: `Why doesn’t ${b} want to throw out the armchair?`,
      },
      {
        q: 'Hvor mange penge får de i alt på loppemarkedet?',
        answers: [...num(total), `${total} kroner`, `${numberToDanish(total)} kroner`, `${total} kr`],
        full: sentences(`De får {${numberToDanish(total)}|${numberToDanish(total).replace(/^et /, '')}} kroner{| i alt}.`, `{Det er|I alt} ${numberToDanish(total)} kroner.`),
        en: 'How much money do they get altogether at the flea market?',
      },
      {
        q: `Hvor ligger ${genitive(b)} nøgler?`,
        answers: [keysPlace.da, `de ligger ${keysPlace.da}`],
        full: sentences(`De ligger ${keysPlace.da}.`, `${cap(genitive(b))} nøgler ligger ${keysPlace.da}.`, `Nøglerne ligger ${keysPlace.da}.`),
        en: `Where are ${genitive(b)} keys?`,
      },
      {
        q: `Hvad køber ${a} på loppemarkedet?`,
        answers: [`et ${scarfColour.t} tørklæde`, `${pa.sub} køber et ${scarfColour.t} tørklæde`, 'et tørklæde'],
        full: sentences(`{${a}|${pa.Sub}} køber et ${scarfColour.t} tørklæde{| for ${numberToDanish(scarf)} kroner}.`, `Et ${scarfColour.t} tørklæde.`),
        almost: { answers: [`et ${scarfColour.base} tørklæde`, `en ${scarfColour.base} tørklæde`, `en ${scarfColour.t} tørklæde`], hint: `tørklæde is an et-word: et ${scarfColour.t} tørklæde.` },
        en: `What does ${a} buy at the flea market?`,
      },
    ],
  }
}

// ---------- K4: comparison, indirect questions, hvis/om, den/det/de ----------

interface Compared {
  base: string
  comp: string
  sup: string
  /** superlative after den/det/de */
  def: string
  en: [string, string, string]
}

const COMPARE: Compared[] = [
  { base: 'sjov', comp: 'sjovere', sup: 'sjovest', def: 'sjoveste', en: ['funny', 'funnier', 'funniest'] },
  { base: 'kedelig', comp: 'kedeligere', sup: 'kedeligst', def: 'kedeligste', en: ['boring', 'more boring', 'most boring'] },
  { base: 'lang', comp: 'længere', sup: 'længst', def: 'længste', en: ['long', 'longer', 'longest'] },
  { base: 'kort', comp: 'kortere', sup: 'kortest', def: 'korteste', en: ['short', 'shorter', 'shortest'] },
  { base: 'god', comp: 'bedre', sup: 'bedst', def: 'bedste', en: ['good', 'better', 'best'] },
  { base: 'dårlig', comp: 'værre', sup: 'værst', def: 'værste', en: ['bad', 'worse', 'worst'] },
  { base: 'gammel', comp: 'ældre', sup: 'ældst', def: 'ældste', en: ['old', 'older', 'oldest'] },
  { base: 'ny', comp: 'nyere', sup: 'nyest', def: 'nyeste', en: ['new', 'newer', 'newest'] },
  { base: 'spændende', comp: 'mere spændende', sup: 'mest spændende', def: 'mest spændende', en: ['exciting', 'more exciting', 'most exciting'] },
  { base: 'underholdende', comp: 'mere underholdende', sup: 'mest underholdende', def: 'mest underholdende', en: ['entertaining', 'more entertaining', 'most entertaining'] },
  { base: 'uhyggelig', comp: 'mere uhyggelig', sup: 'mest uhyggelig', def: 'mest uhyggelige', en: ['scary', 'scarier', 'scariest'] },
  { base: 'forudsigelig', comp: 'mere forudsigelig', sup: 'mest forudsigelig', def: 'mest forudsigelige', en: ['predictable', 'more predictable', 'most predictable'] },
]

/** Accepted alternatives: uhyggeligere is also fine Danish. */
function compAnswers(c: Compared, form: 'comp' | 'sup' | 'def'): string[] {
  const main = c[form]
  if (c.base === 'uhyggelig') return [main, { comp: 'uhyggeligere', sup: 'uhyggeligst', def: 'uhyggeligste' }[form]]
  return [main]
}

const MEDIA = [
  { da: 'film', g: 'en', en: 'film', seen: 'set', seenEn: 'seen' },
  { da: 'serie', g: 'en', en: 'series', seen: 'set', seenEn: 'seen' },
  { da: 'roman', g: 'en', en: 'novel', seen: 'læst', seenEn: 'read' },
  { da: 'krimi', g: 'en', en: 'crime novel', seen: 'læst', seenEn: 'read' },
  { da: 'koncert', g: 'en', en: 'concert', seen: 'været til', seenEn: 'been to' },
  { da: 'forestilling', g: 'en', en: 'show', seen: 'set', seenEn: 'seen' },
  { da: 'program', g: 'et', en: 'programme', seen: 'set', seenEn: 'seen' },
  { da: 'afsnit', g: 'et', en: 'episode', seen: 'set', seenEn: 'seen' },
  { da: 'digt', g: 'et', en: 'poem', seen: 'læst', seenEn: 'read' },
] as const

/** Comparative and superlative. */
function comparisonDrill(): GeneratedCloze {
  const c = pick(COMPARE.filter((x) => x.base !== 'gammel' && x.base !== 'ny'))
  const m = pick(MEDIA)
  const [x, y] = pick([
    ['bogen', 'filmen'],
    ['filmen', 'bogen'],
    ['den nye sæson', 'den første sæson'],
    ['serien', 'filmen'],
    ['filmen', 'serien'],
  ] as const)
  switch (randomInt(0, 2)) {
    case 0:
      return { text: `Jeg synes, at ${x} er ___ end ${y}.`, hint: `(${c.base})`, en: `I think ${x} is ${c.en[1]} than ${y}.`.replace(/bogen/g, 'the book').replace(/filmen/g, 'the film').replace(/serien/g, 'the series').replace(/den første sæson/g, 'the first season').replace(/den nye sæson/g, 'the new season'), answers: compAnswers(c, 'comp') }
    case 1:
      return { text: `Det var ${m.g === 'et' ? 'det' : 'den'} ___ ${m.da}, jeg nogensinde har ${m.seen}.`, hint: `(${c.base})`, en: `It was the ${c.en[2]} ${m.en} I have ever ${m.seenEn}.`, answers: compAnswers(c, 'def') }
    default:
      return { text: `Af alle tre ${m.da === 'afsnit' ? 'afsnit var det' : 'film var den'} sidste ___.`, hint: `(${c.base}, superlative)`, en: `Of all three ${m.da === 'afsnit' ? 'episodes' : 'films'}, the last one was the ${c.en[2]}.`, answers: compAnswers(c, 'sup') }
  }
}

const DIRECT_QUESTIONS = [
  { q: 'Hvornår begynder filmen?', ind: 'hvornår filmen begynder', en: 'when the film starts' },
  { q: 'Hvad handler bogen om?', ind: 'hvad bogen handler om', en: 'what the book is about' },
  { q: 'Hvor spiller bandet?', ind: 'hvor bandet spiller', en: 'where the band is playing' },
  { q: 'Hvad koster billetterne?', ind: 'hvad billetterne koster', en: 'what the tickets cost' },
  { q: 'Hvornår slutter koncerten?', ind: 'hvornår koncerten slutter', en: 'when the concert ends' },
  { q: 'Hvor foregår serien?', ind: 'hvor serien foregår', en: 'where the series takes place' },
  { q: 'Hvem har skrevet romanen?', ind: 'hvem der har skrevet romanen', en: 'who wrote the novel' },
  { q: 'Er filmen uhyggelig?', ind: 'om filmen er uhyggelig', en: 'if the film is scary' },
  { q: 'Har du set den nye sæson?', ind: 'om du har set den nye sæson', en: 'if you have seen the new season' },
  { q: 'Kan man se den med undertekster?', ind: 'om man kan se den med undertekster', en: 'if you can watch it with subtitles' },
  { q: 'Hvorfor kan du ikke lide krimier?', ind: 'hvorfor du ikke kan lide krimier', en: 'why you don’t like crime stories' },
] as const

/** Direct question → indirect question with subordinate word order. */
function indirectQuestionDrill(): GeneratedCloze {
  const d = pick(DIRECT_QUESTIONS)
  const start = pick([
    { da: 'Ved du', en: 'Do you know', end: '?' },
    { da: 'Jeg ved ikke', en: 'I don’t know', end: '.' },
    { da: 'Kan du sige mig', en: 'Can you tell me', end: '?' },
  ])
  const ind = start.da === 'Kan du sige mig' && d.ind.includes(' du ') ? null : d.ind
  if (!ind) return indirectQuestionDrill()
  const answers: string[] = [ind]
  if (ind.startsWith('hvem der ')) answers.push(ind.replace('hvem der ', 'hvem '))
  return {
    text: `${start.da}, ___${start.end}`,
    hint: `(${d.q})`,
    en: `${start.en} ${d.en}${start.end}`,
    answers,
  }
}

const HVIS_OM = [
  { text: '___ det regner, ser vi en film derhjemme.', en: 'If it rains, we will watch a film at home.', a: 'hvis' },
  { text: 'Jeg ved ikke, ___ jeg har tid i aften.', en: 'I don’t know if I have time tonight.', a: 'om' },
  { text: 'Spørg Mads, ___ han vil med til koncerten.', en: 'Ask Mads if he wants to come to the concert.', a: 'om' },
  { text: '___ du kan lide krimier, så skal du læse den her bog.', en: 'If you like crime stories, you should read this book.', a: 'hvis' },
  { text: 'Vi kan godt se serien, ___ der er danske undertekster.', en: 'We can watch the series if there are Danish subtitles.', a: 'hvis' },
  { text: 'Ved du, ___ der er flere billetter til forestillingen?', en: 'Do you know if there are any more tickets for the show?', a: 'om' },
  { text: 'Hun spørger, ___ filmen er for børn.', en: 'She asks whether the film is for children.', a: 'om' },
  { text: '___ jeg falder i søvn, så væk mig!', en: 'If I fall asleep, wake me up!', a: 'hvis' },
] as const

/** hvis (condition) or om (whether). */
function hvisOmDrill(): GeneratedCloze {
  const it = pick(HVIS_OM)
  return { text: it.text, hint: '(if / whether)', en: it.en, answers: [it.a] }
}

/** den / det / de for a film, programme or episodes you have just named. */
function mediaItDrill(): GeneratedCloze {
  const c = pick(COMPARE.filter((x) => ['sjov', 'kedelig', 'spændende', 'underholdende', 'uhyggelig', 'forudsigelig'].includes(x.base)))
  const plural = randomInt(0, 2) === 0
  if (plural) {
    const what = pick([
      { da: 'tre afsnit af den nye serie', en: 'three episodes of the new series' },
      { da: 'nogle digte af Tove Ditlevsen', en: 'some poems by Tove Ditlevsen' },
      { da: 'to film med Mads Mikkelsen', en: 'two films with Mads Mikkelsen' },
    ])
    const adj = c.base === 'kedelig' ? 'kedelige' : c.base === 'sjov' ? 'sjove' : c.base.endsWith('ende') ? c.base : `${c.base}e`
    return { text: `Jeg har lige set ${what.da}. ___ var virkelig ${adj}.`.replace('set nogle digte', 'læst nogle digte'), hint: '(it / they)', en: `I have just ${what.da.includes('digte') ? 'read' : 'watched'} ${what.en}. They were really ${c.en[0]}.`, answers: ['de'] }
  }
  const m = pick(MEDIA.filter((x) => x.da !== 'afsnit' && x.da !== 'koncert'))
  const adj = m.g === 'et' && !c.base.endsWith('ende') ? `${c.base}t` : c.base
  return {
    text: `Har du ${m.seen} ${m.g === 'et' ? 'det nye' : 'den nye'} ${m.da}? – Ja, ___ var ret ${adj}.`,
    hint: '(it)',
    en: `Have you ${m.seenEn} the new ${m.en}? – Yes, it was rather ${c.en[0]}.`,
    answers: [m.g === 'et' ? 'det' : 'den'],
  }
}

const TITLES = ['Huset ved havet', 'Natten i Ribe', 'Den sidste sommer', 'Fem dage i Skagen', 'Mørket kommer', 'Sne over Aarhus', 'Manden fra Bornholm'] as const

/** Three friends choose a film: genres, lengths, who made it, when it ends. */
function filmNightStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const sexA: Sex = pick(['f', 'm'])
  const sexB: Sex = pick(['f', 'm'])
  const sexC: Sex = pick(['f', 'm'])
  const [pa, pb, pc] = [pronouns(sexA), pronouns(sexB), pronouns(sexC)]
  const a = draw(sexA)
  const b = draw(sexB)
  const c = draw(sexC)
  const d = draw('m')
  const [t1, t2, t3] = (() => {
    const s = [...TITLES].sort(() => Math.random() - 0.5)
    return [s[0], s[1], s[2]]
  })()
  const third = pick([
    { da: 'krimi', def: 'krimien', en: 'crime film' },
    { da: 'kærlighedsfilm', def: 'kærlighedsfilmen', en: 'love story' },
    { da: 'dokumentarfilm', def: 'dokumentarfilmen', en: 'documentary' },
  ])
  const lengths = [90, 105, 120, 135, 150].sort(() => Math.random() - 0.5).slice(0, 3)
  const films = [
    { title: t1, genre: 'gyser', def: 'gyseren', en: 'horror film', min: lengths[0] },
    { title: t2, genre: 'komedie', def: 'komedien', en: 'comedy', min: lengths[1] },
    { title: t3, genre: third.da, def: third.def, en: third.en, min: lengths[2] },
  ]
  const longest = films.reduce((x, y) => (y.min > x.min ? y : x))
  const startH = 20
  const startM = pick([0, 30])
  const end = startH * 60 + startM + films[2].min
  const endH = Math.floor(end / 60)
  const endM = end % 60
  const endForms = timeToDanish(endH, endM)

  say(`${a}, ${b} og ${c} vil se en film sammen fredag aften. De kan vælge mellem tre film:`, `${a}, ${b} and ${c} want to watch a film together on Friday evening. They can choose between three films:`)
  for (const f of films) {
    say(`"${f.title}" er en ${f.genre}, der varer ${numberToDanish(f.min)} minutter.`, `"${f.title}" is a ${f.en} that lasts ${f.min} minutes.`)
  }
  say(`${b} vil ikke se gyseren, fordi ${pb.sub} altid bliver bange og ikke kan sove bagefter.`, `${b} doesn’t want to watch the horror film, because ${pb.en} always gets scared and can’t sleep afterwards.`)
  say(`${c} synes, at komedien lyder alt for forudsigelig.`, `${c} thinks the comedy sounds far too predictable.`)
  say(`Så de ser "${t3}". ${cap(genitive(a))} fætter, ${d}, er instruktør, og det er ham, der har lavet filmen.`, `So they watch "${t3}". ${cap(genitive(a))} cousin, ${d}, is a director, and he is the one who made the film.`)
  say(`Filmen begynder klokken ${timeToDanish(startH, startM)[0]}.`, `The film starts at ${startH}:${String(startM).padStart(2, '0')}.`)
  say(`Bagefter siger ${a}, at filmen var bedre end bogen.`, `Afterwards ${a} says that the film was better than the book.`)
  say(`${c} faldt i søvn efter en halv time, så ${pc.sub} ved ikke, hvordan den slutter.`, `${c} fell asleep after half an hour, so ${pc.en} doesn’t know how it ends.`)

  const clock = [...endForms, ...endForms.map((f) => `klokken ${f}`), ...endForms.map((f) => `kl. ${f}`)]
  return {
    da,
    en,
    questions: [
      {
        q: 'Hvilken af de tre film er længst?',
        answers: [longest.title.toLowerCase(), longest.def, `"${longest.title.toLowerCase()}"`, `det er ${longest.def}`],
        full: sentences(`${cap(longest.def)} er længst.`, `"${longest.title}" er længst.`, `{Det er|Den længste er} ${longest.def}{|, "${longest.title}"}.`, `"${longest.title}" er den længste.`),
        en: 'Which of the three films is the longest?',
      },
      {
        q: `Hvorfor vil ${b} ikke se gyseren?`,
        answers: [`${pb.sub} bliver bange`, `fordi ${pb.sub} bliver bange`, `fordi ${pb.sub} altid bliver bange`, `${pb.sub} kan ikke sove bagefter`, 'bange'],
        full: sentences(
          `Fordi ${pb.sub} altid bliver bange{| og ikke kan sove bagefter}.`,
          `{${b}|${pb.Sub}} vil ikke se {den|gyseren}, fordi ${pb.sub} {altid |}bliver bange{| og ikke kan sove bagefter}.`,
          `Fordi ${pb.sub} {altid |}bliver bange{| og ikke kan sove bagefter}.`,
        ),
        almost: { answers: [`fordi ${pb.sub} bliver altid bange`, `fordi ${pb.sub} kan ikke sove`], hint: `Subordinate clause: fordi ${pb.sub} altid bliver / ikke kan – the adverb comes before the verb.` },
        en: `Why doesn’t ${b} want to watch the horror film?`,
      },
      {
        q: 'Hvem har lavet filmen, de ser?',
        answers: [d, `${genitive(a)} fætter`, `det har ${d}`, `${genitive(a)} fætter ${d}`],
        full: sentences(`{${d}|${cap(genitive(a))} fætter{|, ${d},}} har lavet {den|filmen}.`, `Det har ${d}{|, ${genitive(a)} fætter}.`, `Det er ${d}{|, ${genitive(a)} fætter}.`),
        almost: { answers: [`${pa.his} fætter`, `hans fætter`, `hendes fætter`], hint: `Say whose cousin: ${genitive(a)} fætter.` },
        en: 'Who made the film they watch?',
      },
      {
        q: 'Hvornår slutter filmen?',
        answers: clock,
        full: sentences(`{Filmen|Den} slutter klokken ${endForms[0]}.`, `{Filmen|Den} slutter ${endForms[0]}.`, `Klokken ${endForms[0]}.`),
        en: 'When does the film end?',
      },
      {
        q: `Hvad synes ${a} om filmen?`,
        answers: ['den var bedre end bogen', 'bedre end bogen', `${pa.sub} synes, den var bedre end bogen`, 'at den var bedre end bogen'],
        full: sentences(`{${a}|${pa.Sub}} synes, {at |}{den|filmen} var bedre end bogen.`, `{Den|Filmen} var bedre end bogen.`),
        almost: { answers: ['den var god', 'god', 'den var godt'], hint: 'Compare it with the book: bedre end …' },
        en: `What does ${a} think of the film?`,
      },
      {
        q: `Hvorfor ved ${c} ikke, hvordan filmen slutter?`,
        answers: [`${pc.sub} faldt i søvn`, `fordi ${pc.sub} faldt i søvn`, `fordi ${pc.sub} faldt i søvn efter en halv time`],
        full: sentences(`{Fordi ${pc.sub}|${pc.Sub}|${c}} faldt i søvn{| efter en halv time}.`),
        en: `Why doesn’t ${c} know how the film ends?`,
      },
    ],
  }
}

// ---------- K5: compass points, derop/deroppe, gerne/hellere/helst, future, holidays ----------

/** Real pairs, checked on a map: X ligger … for Y. */
const COMPASS = [
  { x: 'Skagen', y: 'Aalborg', dir: 'nord', en: 'north' },
  { x: 'Aalborg', y: 'Aarhus', dir: 'nord', en: 'north' },
  { x: 'Helsingør', y: 'København', dir: 'nord', en: 'north' },
  { x: 'Ribe', y: 'Esbjerg', dir: 'syd', en: 'south' },
  { x: 'Kolding', y: 'Vejle', dir: 'syd', en: 'south' },
  { x: 'Køge', y: 'København', dir: 'syd', en: 'south' },
  { x: 'Hamburg', y: 'Danmark', dir: 'syd', en: 'south' },
  { x: 'Esbjerg', y: 'Odense', dir: 'vest', en: 'west' },
  { x: 'Herning', y: 'Aarhus', dir: 'vest', en: 'west' },
  { x: 'Roskilde', y: 'København', dir: 'vest', en: 'west' },
  { x: 'Odense', y: 'København', dir: 'vest', en: 'west' },
  { x: 'Bornholm', y: 'Sjælland', dir: 'øst', en: 'east' },
  { x: 'Malmø', y: 'København', dir: 'øst', en: 'east' },
  { x: 'Nyborg', y: 'Odense', dir: 'øst', en: 'east' },
] as const

function compassDrill(): GeneratedCloze {
  const c = pick(COMPASS)
  return {
    text: `${c.x} ligger ___ for ${c.y}.`,
    hint: `(${c.en})`,
    en: `${c.x} is ${c.en} of ${c.y}.`,
    answers: [c.dir],
  }
}

const OVER_THERE = [
  { text: 'Min mormor bor i Skagen. Vi kører ___ på fredag.', en: 'My grandmother lives in Skagen. We are driving up there on Friday.', a: 'derop', hint: '(up there, movement)' },
  { text: 'Har du været i Skagen? – Ja, jeg boede ___ i to år.', en: 'Have you been to Skagen? – Yes, I lived up there for two years.', a: 'deroppe', hint: '(up there, place)' },
  { text: 'Vi skal til Bornholm i sommerferien. Vi sejler ___ fra Køge.', en: 'We are going to Bornholm in the summer holiday. We sail over there from Køge.', a: 'derover', hint: '(over there, movement)' },
  { text: 'Var der mange turister på Bornholm? – Ja, der var mange ___.', en: 'Were there many tourists on Bornholm? – Yes, there were many over there.', a: 'derovre', hint: '(over there, place)' },
  { text: 'Hun studerer i Berlin, og hendes kæreste flytter ___ i januar.', en: 'She studies in Berlin, and her boyfriend is moving down there in January.', a: 'derned', hint: '(down there, movement)' },
  { text: 'Hvordan er vejret i Spanien? – Det er varmt ___.', en: 'What is the weather like in Spain? – It is hot down there.', a: 'dernede', hint: '(down there, place)' },
  { text: 'Det er koldt ___. Tag en jakke på, før du går ud.', en: 'It is cold out there. Put on a jacket before you go out.', a: 'derude', hint: '(out there, place)' },
  { text: 'Kan du se caféen på hjørnet? Lad os gå ___.', en: 'Can you see the café on the corner? Let’s go over there.', a: 'derhen', hint: '(over there, movement)' },
] as const

/** Place or movement far away: deroppe/derop, derovre/derover … */
function overThereDrill(): GeneratedCloze {
  const it = pick(OVER_THERE)
  return { text: it.text, hint: it.hint, en: it.en, answers: [it.a] }
}

const ACTIVITIES = [
  { da: 'bade', en: 'go swimming' },
  { da: 'vandre', en: 'go hiking' },
  { da: 'klatre', en: 'go climbing' },
  { da: 'fiske', en: 'go fishing' },
  { da: 'dykke', en: 'go diving' },
  { da: 'cykle', en: 'go cycling' },
  { da: 'stå på ski', en: 'go skiing' },
] as const

/** gerne – hellere – helst. */
function gerneDrill(): GeneratedCloze {
  const [x, y, z] = (() => {
    const s = [...ACTIVITIES].sort(() => Math.random() - 0.5)
    return [s[0], s[1], s[2]]
  })()
  switch (randomInt(0, 2)) {
    case 0:
      return { text: `Vil du hellere ${x.da} eller ${y.da}? – Jeg vil ___ ${y.da}.`, hint: '(rather)', en: `Would you rather ${x.en} or ${y.en}? – I’d rather ${y.en}.`, answers: ['hellere', 'helst'] }
    case 1:
      return { text: `Jeg vil gerne ${x.da}, men jeg vil hellere ${y.da}, og aller___ vil jeg ${z.da}.`, hint: '(most of all)', en: `I’d like to ${x.en}, but I’d rather ${y.en}, and most of all I want to ${z.en}.`, answers: ['helst'] }
    default:
      return { text: `Skal vi ikke tage ud og ${x.da} i weekenden? – Jo, det vil jeg ___!`, hint: '(gladly)', en: `Shall we ${x.en} at the weekend? – Yes, I’d love to!`, answers: ['gerne'] }
  }
}

const FUTURE = [
  { text: 'På lørdag ___ vi til Bornholm. Vi har allerede købt færgebilletter.', en: 'On Saturday we are going to Bornholm. We have already bought ferry tickets.', a: ['skal'], hint: '(a plan)' },
  { text: 'Se de mørke skyer. Det ___ til at regne.', en: 'Look at the dark clouds. It is going to rain.', a: ['kommer'], hint: '(will happen)' },
  { text: 'Jeg ___ gerne prøve at dykke en dag.', en: 'I would like to try diving one day.', a: ['vil'], hint: '(a wish)' },
  { text: 'I morgen ___ vi tidligt afsted.', en: 'Tomorrow we are leaving early.', a: ['tager'], hint: '(tage, present)' },
  { text: 'Hvad ___ I lave i påskeferien?', en: 'What are you going to do in the Easter holiday?', a: ['skal'], hint: '(a plan)' },
  { text: 'Du ___ til at elske Skagen. Det er så smukt deroppe.', en: 'You are going to love Skagen. It is so beautiful up there.', a: ['kommer'], hint: '(will happen)' },
  { text: '___ vi ikke tage ud og fiske på søndag?', en: 'Shall we go fishing on Sunday?', a: ['skal'], hint: '(a suggestion)' },
] as const

function futureDrill(): GeneratedCloze {
  const it = pick(FUTURE)
  return { text: it.text, hint: it.hint, en: it.en, answers: [...it.a] }
}

const HOLIDAY_PAST = [
  { base: 'leje', past: 'lejede', rest: 'et sommerhus ved Vesterhavet', en: 'rented a holiday cottage by the North Sea' },
  { base: 'regne', past: 'regnede', rest: 'de første tre dage', en: 'it rained the first three days', subj: 'det' },
  { base: 'skinne', past: 'skinnede', rest: 'hele ugen', en: 'the sun shone all week', subj: 'solen' },
  { base: 'sne', past: 'sneede', rest: 'hver eneste dag', en: 'it snowed every single day', subj: 'det' },
  { base: 'blæse', past: 'blæste', rest: 'meget ved stranden', en: 'it was very windy on the beach', subj: 'det' },
  { base: 'stå', past: 'stod', rest: 'på ski i Norge', en: 'went skiing in Norway' },
  { base: 'vandre', past: 'vandrede', rest: 'tyve kilometer om dagen', en: 'hiked twenty kilometres a day' },
  { base: 'sejle', past: 'sejlede', rest: 'til Ærø', en: 'sailed to Ærø' },
  { base: 'flyve', past: 'fløj', rest: 'til Rom', en: 'flew to Rome' },
  { base: 'bade', past: 'badede', rest: 'i havet hver morgen', en: 'swam in the sea every morning' },
] as const

/** The past tense for holiday stories. */
function holidayPastDrill(): GeneratedCloze {
  const h = pick(HOLIDAY_PAST)
  const start = pick([
    { da: 'Sidste sommer', en: 'Last summer' },
    { da: 'I påskeferien', en: 'In the Easter holiday' },
    { da: 'Sidste år', en: 'Last year' },
  ])
  if ('subj' in h) {
    return { text: `${start.da} ___ ${h.subj} ${h.rest}.`, hint: `(${h.base}, past)`, en: `${start.en} ${h.en}.`, answers: [h.past] }
  }
  return { text: `${start.da} ___ vi ${h.rest}.`, hint: `(${h.base}, past)`, en: `${start.en} we ${h.en}.`, answers: [h.past] }
}

/** Three activities ranked with gerne / hellere / helst. */
function preferenceQuestion(): StoryQuestion {
  const [x, y, z] = [...ACTIVITIES].sort(() => Math.random() - 0.5)
  const sex: Sex = pick(['f', 'm'])
  const name = nameDrawer()(sex)
  const p = pronouns(sex)
  return {
    q: `${name} vil gerne ${x.da} og vil hellere ${y.da}, men allerhelst vil ${p.sub} ${z.da}. Hvad vil ${name} helst?`,
    answers: [z.da, `at ${z.da}`, `${p.sub} vil helst ${z.da}`, `${z.da}`],
    en: `${name} would like to ${x.en}, would rather ${y.en}, but most of all ${p.en} wants to ${z.en}. What does ${name} want to do most?`,
  }
}

const TRIPS = [
  { name: 'Berlin', want: 'til Berlin', at: 'i Berlin', how: 'Berlin ligger syd for Danmark, så de tager toget derned.', howEn: 'Berlin is south of Denmark, so they take the train down there.', stay: 'en lille lejlighed', stayEn: 'a small flat' },
  { name: 'Bornholm', want: 'til Bornholm', at: 'på Bornholm', how: 'Bornholm ligger øst for Sjælland, så de sejler derover.', howEn: 'Bornholm is east of Zealand, so they sail over there.', stay: 'et lille sommerhus', stayEn: 'a small holiday cottage' },
  { name: 'Skagen', want: 'til Skagen', at: 'i Skagen', how: 'Skagen ligger helt oppe i Nordjylland, så de kører derop.', howEn: 'Skagen is right up in North Jutland, so they drive up there.', stay: 'et gammelt fiskerhus', stayEn: 'an old fisherman’s cottage' },
] as const

/** Two friends agree on a holiday, share the cost and count the sunny days. */
function holidayStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const sexA: Sex = pick(['f', 'm'])
  const sexB: Sex = pick(['f', 'm'])
  const pa = pronouns(sexA)
  const pb = pronouns(sexB)
  const a = draw(sexA)
  const b = draw(sexB)
  const [no, chosen, other] = [...TRIPS].sort(() => Math.random() - 0.5)
  const days = randomInt(5, 8)
  const rain = randomInt(2, 3)
  const total = pick([3200, 4400, 5000, 5600, 6400, 6800])
  const each = total / 2
  const ferie = pick([{ da: 'efterårsferien', en: 'the autumn half-term' }, { da: 'sommerferien', en: 'the summer holiday' }, { da: 'påskeferien', en: 'the Easter holiday' }])

  say(`${a} og ${b} vil gerne på ferie sammen i ${ferie.da}.`, `${a} and ${b} would like to go on holiday together in ${ferie.en}.`)
  say(`${a}: Jeg vil gerne ${no.want}, men allerhelst vil jeg ${chosen.want}.`, `${a}: I’d like to go to ${no.name}, but most of all I want to go to ${chosen.name}.`)
  say(`${b}: Jeg vil ikke ${no.want}. Jeg vil helst ${other.want}, men ${chosen.name} er også fint.`, `${b}: I don’t want to go to ${no.name}. I’d most like to go to ${other.name}, but ${chosen.name} is fine too.`)
  say(`Så de tager ${chosen.want}. ${chosen.how}`, `So they go to ${chosen.name}. ${chosen.howEn}`)
  say(
    `De lejer ${chosen.stay} i ${numberToDanish(days)} dage. Det koster ${numberToDanish(total)} kroner, og de deler prisen.`,
    `They rent ${chosen.stayEn} for ${days} days. It costs ${total} kroner, and they split the price.`,
  )
  say(`Det regnede de første ${numberToDanish(rain)} dage, men heldigvis skinnede solen resten af ferien.`, `It rained for the first ${rain} days, but fortunately the sun shone for the rest of the holiday.`)
  say(`De vandrede meget, og ${b} fik ømme fødder, fordi ${pb.his} nye vandrestøvler var for små.`, `They hiked a lot, and ${b} got sore feet because ${pb.enHis} new hiking boots were too small.`)
  say(`${a}: Stakkels dig! Næste gang tager vi cyklerne med.`, `${a}: Poor you! Next time we’ll bring the bikes.`)

  const sun = days - rain
  return {
    da,
    en,
    questions: [
      {
        q: 'Hvor tager de hen på ferie?',
        answers: [chosen.name.toLowerCase(), chosen.want, chosen.at, `de tager ${chosen.want}`],
        full: sentences(`De tager ${chosen.want}.`, `De tager på ferie ${chosen.at}.`, `De {holder|tager på} ferie ${chosen.at}.`, `${cap(chosen.want)}.`),
        almost: { answers: [other.name.toLowerCase(), `til ${other.name.toLowerCase()}`], hint: `${b} would most like that, but ${a} only named two places. Which one do both like?` },
        en: 'Where do they go on holiday?',
      },
      {
        q: `Hvor vil ${b} helst hen?`,
        answers: [other.name.toLowerCase(), other.want, `${pb.sub} vil helst ${other.want}`],
        full: sentences(`{${b}|${pb.Sub}} vil helst ${other.want}.`, `${cap(other.want)}.`),
        en: `Where would ${b} most like to go?`,
      },
      {
        q: `Hvor mange penge betaler ${a}?`,
        answers: [...num(each), `${each} kroner`, `${numberToDanish(each)} kroner`, `${each} kr`],
        full: sentences(`{${a}|${pa.Sub}} betaler ${numberToDanish(each)} kroner.`, `${cap(numberToDanish(each))} kroner.`, `{Det er|${cap(pa.sub)} betaler} halvdelen, ${numberToDanish(each)} kroner.`),
        almost: { answers: [...num(total), `${total} kroner`], hint: 'They split the price. Half of it.' },
        en: `How much money does ${a} pay?`,
      },
      {
        q: 'Hvor mange dage skinnede solen?',
        answers: [...num(sun), `${sun} dage`, `${numberToDanish(sun)} dage`, `i ${numberToDanish(sun)} dage`],
        full: sentences(`Solen skinnede i ${numberToDanish(sun)} dage.`, `{Den|Solen} skinnede ${numberToDanish(sun)} dage.`, `I ${numberToDanish(sun)} dage.`),
        en: 'On how many days did the sun shine?',
      },
      {
        q: `Hvorfor fik ${b} ømme fødder?`,
        answers: [`${pb.his} støvler var for små`, `fordi ${pb.his} støvler var for små`, `fordi ${pb.his} nye vandrestøvler var for små`, `${pb.his} vandrestøvler var for små`, 'støvlerne var for små', 'fordi støvlerne var for små'],
        full: sentences(
          `Fordi ${pb.his} {nye |}{vandre|}støvler var for små.`,
          `{${b}|${pb.Sub}} fik ømme fødder, fordi ${pb.his} {nye |}{vandre|}støvler var for små.`,
          `Fordi {vandre|}støvlerne var for små.`,
        ),
        almost: { answers: [`fordi sine støvler var for små`, `fordi sine nye vandrestøvler var for små`], hint: `The boots are the subject of the fordi clause, so ${pb.his} støvler, not sine.` },
        en: `Why did ${b} get sore feet?`,
      },
    ],
  }
}

// ---------- K6: appearance, comparing people, bliver/får, ondt i, siden/i ----------

/** Compare two people by height or age. */
function compareDrill(): GeneratedCloze {
  const draw = nameDrawer()
  const x = draw(pick(['f', 'm']))
  const y = draw(pick(['f', 'm']))
  if (randomInt(0, 1) === 0) {
    const hx = randomInt(158, 195)
    const hy = hx + pick([-12, -8, -5, 5, 8, 12])
    const xTaller = hx > hy
    if (randomInt(0, 1) === 0) {
      return { text: `${x} er ${hx} cm, og ${y} er ${hy} cm. ${x} er ___ end ${y}.`, hint: '(høj / lav)', en: `${x} is ${hx} cm and ${y} is ${hy} cm. ${x} is ${xTaller ? 'taller' : 'shorter'} than ${y}.`, answers: xTaller ? ['højere', 'større'] : ['lavere', 'mindre'] }
    }
    return { text: `${x} er ${hx} cm, og ${y} er ${hy} cm. ${xTaller ? y : x} er ikke så høj ___ ${xTaller ? x : y}.`, hint: '(as)', en: `${x} is ${hx} cm and ${y} is ${hy} cm. ${xTaller ? y : x} is not as tall as ${xTaller ? x : y}.`, answers: ['som'] }
  }
  const ax = randomInt(20, 60)
  const ay = ax + pick([-6, -3, -2, 2, 3, 6])
  const older = ax > ay
  return { text: `${x} er ${ax} år, og ${y} er ${ay} år. ${x} er ${Math.abs(ax - ay)} år ___ end ${y}.`, hint: '(gammel / ung)', en: `${x} is ${ax} and ${y} is ${ay}. ${x} is ${Math.abs(ax - ay)} years ${older ? 'older' : 'younger'} than ${y}.`, answers: [older ? 'ældre' : 'yngre'] }
}

const BECOME = [
  { da: 'glad', en: 'happy' },
  { da: 'træt', en: 'tired' },
  { da: 'vred', en: 'angry' },
  { da: 'sulten', en: 'hungry' },
  { da: 'nervøs', en: 'nervous' },
  { da: 'syg', en: 'ill' },
] as const

const GET = [
  { da: 'ondt i hovedet', en: 'a headache' },
  { da: 'ondt i maven', en: 'a stomach ache' },
  { da: 'hovedpine', en: 'a headache' },
  { da: 'kvalme', en: 'nauseous', enVerb: 'feel' },
  { da: 'dårligt humør', en: 'in a bad mood', enVerb: 'get' },
  { da: 'feber', en: 'a fever' },
] as const

const WHEN = [
  { da: 'når jeg har sovet for lidt', en: 'when I have slept too little', who: 'jeg', subj: 'I' },
  { da: 'når hun sidder i en bus', en: 'when she sits on a bus', who: 'hun', subj: 'she' },
  { da: 'hvis han drikker for meget kaffe', en: 'if he drinks too much coffee', who: 'han', subj: 'he' },
  { da: 'når vi skal til eksamen', en: 'when we have an exam', who: 'vi', subj: 'we' },
] as const

/** bliver + adjective, får + noun. */
function bliverFaarDrill(): GeneratedCloze {
  const w = pick(WHEN)
  if (randomInt(0, 1) === 0) {
    const b = pick(BECOME)
    return { text: `${cap(w.da)}, ___ ${w.who} ${b.da}.`, hint: '(bliver / får)', en: `${cap(w.en)}, ${w.subj} ${w.subj === 'he' || w.subj === 'she' ? 'gets' : 'get'} ${b.en}.`, answers: ['bliver'] }
  }
  const g = pick(GET)
  const third = w.subj === 'he' || w.subj === 'she'
  const verb = 'enVerb' in g ? g.enVerb : 'get'
  return { text: `${cap(w.da)}, ___ ${w.who} ${g.da}.`, hint: '(bliver / får)', en: `${cap(w.en)}, ${w.subj} ${third ? `${verb}s` : verb} ${g.en}.`, answers: ['får'] }
}

const BODY = [
  { base: 'hoved', def: 'hovedet', en: 'head', pain: 'a headache' },
  { base: 'mave', def: 'maven', en: 'stomach', pain: 'a stomach ache' },
  { base: 'ryg', def: 'ryggen', en: 'back', pain: 'backache' },
  { base: 'hals', def: 'halsen', en: 'throat', pain: 'a sore throat' },
  { base: 'knæ', def: 'knæet', en: 'knee', pain: 'a pain in the knee' },
  { base: 'øre', def: 'øret', en: 'ear', pain: 'earache' },
  { base: 'tand', def: 'tanden', en: 'tooth', pain: 'toothache' },
  { base: 'fod', def: 'foden', en: 'foot', pain: 'a sore foot' },
  { base: 'ben', def: 'benet', en: 'leg', pain: 'a sore leg' },
  { base: 'arm', def: 'armen', en: 'arm', pain: 'a sore arm' },
] as const

/** ondt i + the body part in the definite form. */
function painDrill(): GeneratedCloze {
  const b = pick(BODY)
  const who = pick([
    { da: 'Jeg har', en: 'I have' },
    { da: 'Hun har', en: 'She has' },
    { da: 'Min søn har', en: 'My son has' },
  ])
  return { text: `${who.da} ondt i ___.`, hint: `(${b.base})`, en: `${who.en} ${b.pain}.`, answers: [b.def] }
}

const PLURAL_BODY = [
  { sg: 'et øje', pl: 'øjne', base: 'øje', en: 'eyes', ctx: 'Hun har blå', ctxEn: 'She has blue' },
  { sg: 'et øre', pl: 'ører', base: 'øre', en: 'ears', ctx: 'Elefanter har meget store', ctxEn: 'Elephants have very big' },
  { sg: 'en tand', pl: 'tænder', base: 'tand', en: 'teeth', ctx: 'Babyen har fået to nye', ctxEn: 'The baby has got two new' },
  { sg: 'en fod', pl: 'fødder', base: 'fod', en: 'feet', ctx: 'Efter turen havde jeg ømme', ctxEn: 'After the hike I had sore' },
  { sg: 'en hånd', pl: 'hænder', base: 'hånd', en: 'hands', ctx: 'Jeg fryser om', ctxEn: 'I am cold on my' },
  { sg: 'et knæ', pl: 'knæ', base: 'knæ', en: 'knees', ctx: 'Han har ondt i begge', ctxEn: 'He has a pain in both' },
] as const

function bodyPluralDrill(): GeneratedCloze {
  const b = pick(PLURAL_BODY)
  const handsDef = b.base === 'hånd'
  return { text: `${b.ctx} ___.`, hint: `(${b.base}, plural${handsDef ? ', the' : ''})`, en: `${b.ctxEn} ${b.en}.`, answers: [handsDef ? 'hænderne' : b.pl] }
}

/** siden (since) or i (for) with an illness. */
function sinceForDrill(): GeneratedCloze {
  const what = pick([
    { da: 'haft feber', en: 'had a fever' },
    { da: 'haft ondt i halsen', en: 'had a sore throat' },
    { da: 'været forkølet', en: 'had a cold' },
    { da: 'været svimmel', en: 'been dizzy' },
    { da: 'hostet', en: 'been coughing' },
  ])
  const who = pick([
    { da: 'Jeg har', en: 'I have' },
    { da: 'Han har', en: 'He has' },
    { da: 'Hun har', en: 'She has' },
  ])
  if (randomInt(0, 1) === 0) {
    const when = pick([
      { da: 'mandag', en: 'Monday' },
      { da: 'i går', en: 'yesterday' },
      { da: 'i søndags', en: 'last Sunday' },
      { da: 'jul', en: 'Christmas' },
    ])
    return { text: `${who.da} ${what.da} ___ ${when.da}.`, hint: '(since)', en: `${who.en} ${what.en} since ${when.en}.`, answers: ['siden'] }
  }
  const n = randomInt(2, 10)
  return { text: `${who.da} ${what.da} ___ ${numberToDanish(n)} dage.`, hint: '(for)', en: `${who.en} ${what.en} for ${n} days.`, answers: ['i'] }
}

const ILL_QUESTIONS = [
  { q: 'Hvad fejler han?', ind: 'hvad han fejler', en: 'what is wrong with him' },
  { q: 'Hvor har hun ondt?', ind: 'hvor hun har ondt', en: 'where it hurts her' },
  { q: 'Hvorfor er de sure?', ind: 'hvorfor de er sure', en: 'why they are grumpy' },
  { q: 'Hvornår blev hun syg?', ind: 'hvornår hun blev syg', en: 'when she got ill' },
  { q: 'Er han i dårligt humør?', ind: 'om han er i dårligt humør', en: 'if he is in a bad mood' },
  { q: 'Har hun feber?', ind: 'om hun har feber', en: 'if she has a fever' },
  { q: 'Hvorfor kommer han ikke?', ind: 'hvorfor han ikke kommer', en: 'why he isn’t coming' },
] as const

function illIndirectDrill(): GeneratedCloze {
  const d = pick(ILL_QUESTIONS)
  const start = pick([
    { da: 'Ved du', en: 'Do you know', end: '?' },
    { da: 'Jeg ved ikke', en: 'I don’t know', end: '.' },
    { da: 'Hun spørger', en: 'She asks', end: '.' },
  ])
  return { text: `${start.da}, ___${start.end}`, hint: `(${d.q})`, en: `${start.en} ${d.en}${start.end}`, answers: [d.ind] }
}

/** A family photo: who is who by their looks and heights, and someone who is ill. */
function photoStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const sexA: Sex = pick(['f', 'm'])
  const sexB: Sex = pick(['f', 'm'])
  const pa = pronouns(sexA)
  const pb = pronouns(sexB)
  const a = draw(sexA)
  const b = draw(sexB)
  const men = [draw('m'), draw('m'), draw('m')]
  // Roles and looks, shuffled: who is who must be read from the text.
  const roles = [
    { da: 'far', en: 'father' },
    { da: 'bror', en: 'brother' },
    { da: 'onkel', en: 'uncle' },
  ].sort(() => Math.random() - 0.5)
  const looks = [
    { da: 'er skaldet og har stort skæg', en: 'is bald and has a big beard', key: 'skaldet' },
    { da: 'har langt, krøllet hår', en: 'has long, curly hair', key: 'krøllet' },
    { da: 'har briller og overskæg', en: 'has glasses and a moustache', key: 'briller' },
  ].sort(() => Math.random() - 0.5)
  // Height order: men[0] > men[1] > men[2], told in two comparisons.
  const tallest = men[0]
  const shortest = men[2]
  const withGlasses = men[looks.findIndex((l) => l.key === 'briller')]
  const sickDays = randomInt(2, 6)
  const pain = pick([
    { da: 'ondt i halsen', en: 'a sore throat' },
    { da: 'hovedpine', en: 'a headache' },
    { da: 'feber', en: 'a fever' },
  ])

  say(`${a} viser ${b} et billede fra sin fødselsdag.`, `${a} shows ${b} a picture from ${pa.enHis} birthday.`)
  for (let i = 0; i < 3; i++) {
    say(`${a}: Det her er min ${roles[i].da}, ${men[i]}. Han ${looks[i].da}.`, `${a}: This is my ${roles[i].en}, ${men[i]}. He ${looks[i].en}.`)
  }
  say(`${a}: ${men[0]} er højere end ${men[1]}, og ${men[2]} er ikke så høj som ${men[1]}.`, `${a}: ${men[0]} is taller than ${men[1]}, and ${men[2]} is not as tall as ${men[1]}.`)
  say(`${b}: Din ${roles[1].da} ligner dig meget!`, `${b}: Your ${roles[1].en} looks a lot like you!`)
  say(`${a}: Ja, det siger alle. Men hvorfor ser du så træt ud? Er der noget galt?`, `${a}: Yes, everybody says that. But why do you look so tired? Is something wrong?`)
  say(`${b}: Jeg har haft ${pain.da} i ${numberToDanish(sickDays)} dage, og jeg sover dårligt.`, `${b}: I have had ${pain.en} for ${sickDays} days, and I am sleeping badly.`)
  say(`${a}: Stakkels dig. Du skulle gå til lægen. God bedring!`, `${a}: Poor you. You should go to the doctor. Get well soon!`)

  const roleOf = (name: string) => roles[men.indexOf(name)]
  return {
    da,
    en,
    questions: [
      {
        q: 'Hvem er højest på billedet?',
        answers: [tallest, `det er ${tallest}`, `${genitive(a)} ${roleOf(tallest).da}`, `${tallest} er højest`],
        full: sentences(`${tallest} er højest.`, `Det er ${tallest}{|, ${genitive(a)} ${roleOf(tallest).da}}.`, `${tallest} er den højeste.`, `${cap(genitive(a))} ${roleOf(tallest).da} er højest.`),
        almost: { answers: [men[1], shortest], hint: `${men[0]} is taller than ${men[1]}, and ${men[2]} is shorter than ${men[1]}.` },
        en: 'Who is the tallest in the picture?',
      },
      {
        q: 'Hvem er lavest?',
        answers: [shortest, `det er ${shortest}`, `${shortest} er lavest`],
        full: sentences(`${shortest} er lavest.`, `Det er ${shortest}{|, ${genitive(a)} ${roleOf(shortest).da}}.`, `${shortest} er den laveste.`, `${shortest} er mindst.`),
        en: 'Who is the shortest?',
      },
      {
        q: `Hvordan ser ${genitive(a)} ${roleOf(withGlasses).da} ud?`,
        answers: ['han har briller og overskæg', 'briller og overskæg', 'han har briller', 'han har overskæg'],
        full: sentences(`{Han|${withGlasses}} har briller og overskæg.`),
        en: `What does ${genitive(a)} ${roleOf(withGlasses).en} look like?`,
      },
      {
        q: `Hvem ligner ${a}?`,
        answers: [men[1], `${pa.his} ${roles[1].da}`, `${pa.sub} ligner sin ${roles[1].da}`, `sin ${roles[1].da}`],
        full: sentences(`{${a}|${pa.Sub}} ligner sin ${roles[1].da}{|, ${men[1]}}.`, `{${a}|${pa.Sub}} ligner ${men[1]}.`, `${cap(pa.his)} ${roles[1].da}{|, ${men[1]}}.`),
        almost: { answers: [`${pa.sub} ligner ${pa.his} ${roles[1].da}`], hint: `${a} is the subject, so it is reflexive: ${pa.sub} ligner sin ${roles[1].da}.` },
        en: `Who does ${a} look like?`,
      },
      {
        q: `Hvad fejler ${b}?`,
        answers: [`${pb.sub} har ${pain.da}`, pain.da, `${pb.sub} har haft ${pain.da}`],
        full: sentences(`{${b}|${pb.Sub}} har {haft |}${pain.da}{| i ${numberToDanish(sickDays)} dage}.`),
        en: `What is wrong with ${b}?`,
      },
      {
        q: `Hvor længe har ${b} haft ${pain.da}?`,
        answers: [...num(sickDays), `${sickDays} dage`, `${numberToDanish(sickDays)} dage`, `i ${numberToDanish(sickDays)} dage`],
        full: sentences(`{${b}|${pb.Sub}} har haft ${pain.da} i ${numberToDanish(sickDays)} dage.`, `I ${numberToDanish(sickDays)} dage.`),
        almost: { answers: [`siden ${numberToDanish(sickDays)} dage`, `for ${numberToDanish(sickDays)} dage siden`], hint: 'For a period it is i: i tre dage.' },
        en: `How long has ${b} had ${pain.en}?`,
      },
    ],
  }
}

export const dtg2p2: UnitContent = {
  sessionWords: 6,
  drills: [reflexiveDrill, relativeDrill, mangeMegetDrill, placeMoveDrill, cancelDrill],
  questions: [movedMeetingQuestion],
  story: officeStory,
}

export const dtg2p3: UnitContent = {
  sessionWords: 6,
  drills: [adjectiveDrill, adjectiveDrill, itDrill, whichDrill, priceDrill],
  story: fleaMarketStory,
}

export const dtg2p4: UnitContent = {
  sessionWords: 6,
  drills: [comparisonDrill, indirectQuestionDrill, hvisOmDrill, mediaItDrill],
  story: filmNightStory,
}

export const dtg2p5: UnitContent = {
  sessionWords: 6,
  drills: [compassDrill, overThereDrill, gerneDrill, futureDrill, holidayPastDrill],
  questions: [preferenceQuestion],
  story: holidayStory,
}

export const dtg2p6: UnitContent = {
  sessionWords: 6,
  drills: [compareDrill, bliverFaarDrill, painDrill, bodyPluralDrill, sinceForDrill, illIndirectDrill],
  story: photoStory,
}

// ---------- Grammar units ----------

const CONJUNCTIONS = [
  { text: 'Hun gik på arbejde, ___ hun havde feber.', en: 'She went to work even though she had a fever.', a: ['selvom', 'selv om'], hint: '(even though)' },
  { text: '___ det var koldt, badede vi i havet.', en: 'Even though it was cold, we swam in the sea.', a: ['selvom', 'selv om'], hint: '(even though)' },
  { text: 'Jeg laver mad, ___ børnene ser fjernsyn.', en: 'I cook while the children watch TV.', a: ['mens'], hint: '(while)' },
  { text: '___ vi ventede på bussen, begyndte det at regne.', en: 'While we were waiting for the bus, it started to rain.', a: ['mens'], hint: '(while)' },
  { text: 'Husk at slukke lyset, ___ du går.', en: 'Remember to switch off the light before you leave.', a: ['før'], hint: '(before)' },
  { text: 'Vi drak kaffe, ___ filmen var slut.', en: 'We had coffee after the film was over.', a: ['efter at', 'efter'], hint: '(after)' },
  { text: 'Bliv her, ___ regnen holder op.', en: 'Stay here until the rain stops.', a: ['indtil', 'til'], hint: '(until)' },
  { text: 'Jeg ringer til dig, ___ jeg kommer hjem.', en: 'I will call you when I get home.', a: ['når'], hint: '(when, future)' },
  { text: '___ du har lyst, kan vi gå i biografen.', en: 'If you feel like it, we can go to the cinema.', a: ['hvis'], hint: '(if)' },
  { text: 'Han spurgte, ___ jeg ville med.', en: 'He asked if I wanted to come along.', a: ['om'], hint: '(whether)' },
] as const

function conjunctionDrill(): GeneratedCloze {
  const it = pick(CONJUNCTIONS)
  return { text: it.text, hint: it.hint, en: it.en, answers: [...it.a] }
}

const CLEFT = [
  { text: 'Det var Peter, ___ lavede maden i går.', en: 'It was Peter who made the food yesterday.', a: ['der', 'som'] },
  { text: 'Det er min søster, ___ jeg ringer til hver dag.', en: 'It is my sister I call every day.', a: ['som'] },
  { text: 'Ved du, hvem ___ har taget min kaffe?', en: 'Do you know who has taken my coffee?', a: ['der'] },
  { text: 'Jeg ved ikke, hvad ___ skete.', en: 'I don’t know what happened.', a: ['der'] },
  { text: 'Det er den sang, ___ jeg altid synger i bilen.', en: 'It is the song I always sing in the car.', a: ['som'] },
  { text: 'Hvem ___ kommer til festen?', en: 'Who is coming to the party?', a: ['der'], hint: '(Hvem kommer? — with "der" in spoken Danish, both are fine)' },
  { text: 'Det var hende, ___ vandt konkurrencen.', en: 'It was her who won the competition.', a: ['der', 'som'] },
  { text: 'Kan du sige mig, hvem ___ har skrevet den sang?', en: 'Can you tell me who wrote that song?', a: ['der'] },
] as const

function cleftDrill(): GeneratedCloze {
  const it = pick(CLEFT.filter((c) => !('hint' in c)))
  return { text: it.text, hint: '(der or som)', en: it.en, answers: [...it.a] }
}

const IRREGULAR = [
  ['god', 'bedre', 'bedst', 'good'],
  ['dårlig', 'værre', 'værst', 'bad'],
  ['mange', 'flere', 'flest', 'many'],
  ['meget', 'mere', 'mest', 'much'],
  ['lille', 'mindre', 'mindst', 'small'],
  ['stor', 'større', 'størst', 'big'],
  ['gammel', 'ældre', 'ældst', 'old'],
  ['ung', 'yngre', 'yngst', 'young'],
  ['lang', 'længere', 'længst', 'long'],
  ['få', 'færre', 'færrest', 'few'],
] as const

function irregularDrill(): GeneratedCloze {
  const [base, comp, sup, en] = pick(IRREGULAR)
  if (randomInt(0, 1) === 0) return { text: `${base} – ___ – ${sup}`, hint: '(comparative)', en: `${en}: comparative`, answers: [comp] }
  return { text: `${base} – ${comp} – ___`, hint: '(superlative)', en: `${en}: superlative`, answers: [sup] }
}

/** Who has the most? Three people and a count each. */
function mostQuestion(): StoryQuestion {
  const draw = nameDrawer()
  const people = [draw('f'), draw('m'), draw(pick(['f', 'm']))]
  const what = pick([
    { da: 'søskende', en: 'siblings' },
    { da: 'kæledyr', en: 'pets' },
    { da: 'cykler', en: 'bikes' },
  ])
  const counts = [1, 2, 3, 4, 5, 6].sort(() => Math.random() - 0.5).slice(0, 3)
  const most = people[counts.indexOf(Math.max(...counts))]
  const fewest = people[counts.indexOf(Math.min(...counts))]
  const askMost = randomInt(0, 1) === 0
  const who = askMost ? most : fewest
  return {
    q: `${people[0]} har ${numberToDanish(counts[0])}, ${people[1]} har ${numberToDanish(counts[1])}, og ${people[2]} har ${numberToDanish(counts[2])} ${what.da}. Hvem har ${askMost ? 'flest' : 'færrest'}?`,
    answers: [who, `det har ${who}`, `${who} har ${askMost ? 'flest' : 'færrest'}`],
    en: `${people[0]} has ${counts[0]}, ${people[1]} has ${counts[1]} and ${people[2]} has ${counts[2]} ${what.en}. Who has the ${askMost ? 'most' : 'fewest'}?`,
  }
}

const MODALS = [
  { text: 'I går ___ jeg ikke komme, fordi jeg var syg.', en: 'Yesterday I couldn’t come because I was ill.', a: 'kunne', hint: '(kan, past)' },
  { text: 'Han har aldrig ___ lide oliven.', en: 'He has never liked olives.', a: 'kunnet', hint: '(kan, perfect)' },
  { text: 'Bussen var aflyst, så vi ___ tage en taxa.', en: 'The bus was cancelled, so we had to take a taxi.', a: 'måtte', hint: '(må, past)' },
  { text: 'Jeg har ___ arbejde hele weekenden.', en: 'I have had to work all weekend.', a: 'måttet', hint: '(må, perfect)' },
  { text: 'Da jeg var barn, ___ jeg gerne være brandmand.', en: 'When I was a child, I wanted to be a firefighter.', a: 'ville', hint: '(vil, past)' },
  { text: 'Hun har altid ___ bo ved havet.', en: 'She has always wanted to live by the sea.', a: 'villet', hint: '(vil, perfect)' },
  { text: 'Vi ___ have været i Skagen i weekenden, men bilen gik i stykker.', en: 'We were supposed to be in Skagen at the weekend, but the car broke down.', a: 'skulle', hint: '(skal, past)' },
  { text: 'Hvad ___ du lave i aften?', en: 'What are you going to do tonight?', a: 'skal', hint: '(skal, present)' },
  { text: 'Man ___ ikke parkere her. Der står et skilt.', en: 'You may not park here. There is a sign.', a: 'må', hint: '(not allowed)' },
  { text: 'Du ___ ikke vaske op. Jeg gør det i morgen.', en: 'You don’t have to do the dishes. I’ll do it tomorrow.', a: 'behøver', hint: '(don’t have to)' },
  { text: 'Det er sent. Jeg er nødt til ___ gå nu.', en: 'It is late. I have to go now.', a: 'at', hint: '(to)' },
  { text: 'Du ser syg ud. Du ___ gå til lægen.', en: 'You look ill. You should go to the doctor.', a: 'skulle', hint: '(advice)' },
] as const

function modalDrill(): GeneratedCloze {
  const it = pick(MODALS)
  return { text: it.text, hint: it.hint, en: it.en, answers: it.a === 'skulle' && it.hint === '(advice)' ? ['skulle', 'burde'] : [it.a] }
}

const SAA_THEN = [
  { first: 'Først spiser vi', firstEn: 'First we eat', sub: 'vi', verb: 'går', base: 'gå', rest: 'en tur', en: 'we go for a walk' },
  { first: 'Først handler jeg ind', firstEn: 'First I do the shopping', sub: 'jeg', verb: 'laver', base: 'lave', rest: 'mad', en: 'I cook' },
  { first: 'Først læser hun avis', firstEn: 'First she reads the paper', sub: 'hun', verb: 'tager', base: 'tage', rest: 'på arbejde', en: 'she goes to work' },
  { first: 'Hvis du er sulten', firstEn: 'If you are hungry', sub: 'du', verb: 'kan', base: 'kunne', rest: 'tage en bolle', en: 'you can take a roll' },
  { first: 'Hvis det regner', firstEn: 'If it rains', sub: 'vi', verb: 'bliver', base: 'blive', rest: 'hjemme', en: 'we stay at home' },
] as const

const SAA_SO = [
  { first: 'Det regner', firstEn: 'It is raining', sub: 'vi', verb: 'bliver', base: 'blive', rest: 'hjemme', en: 'we are staying at home' },
  { first: 'Jeg er træt', firstEn: 'I am tired', sub: 'jeg', verb: 'går', base: 'gå', rest: 'tidligt i seng', en: 'I am going to bed early' },
  { first: 'Toget var forsinket', firstEn: 'The train was late', sub: 'hun', verb: 'kom', base: 'komme', rest: 'for sent', en: 'she was late' },
  { first: 'Han har feber', firstEn: 'He has a fever', sub: 'han', verb: 'melder', base: 'melde', rest: 'sig syg', en: 'he calls in sick' },
] as const

/** så = then → inversion; så = so → normal word order. */
function saaDrill(): GeneratedCloze {
  if (randomInt(0, 1) === 0) {
    const s = pick(SAA_THEN)
    const join = s.first.startsWith('Hvis') ? ', så' : ', og så'
    return { text: `${s.first}${join} ___ ${s.rest}.`, hint: `(${s.sub} / ${s.base})`, en: `${s.firstEn}, ${s.first.startsWith('Hvis') ? '' : 'and then '}${s.en}.`, answers: [`${s.verb} ${s.sub}`] }
  }
  const s = pick(SAA_SO)
  return { text: `${s.first}, så ___ ${s.rest}.`, hint: `(${s.sub} / ${s.base})`, en: `${s.firstEn}, so ${s.en}.`, answers: [`${s.sub} ${s.verb}`] }
}

const KENDER_VED = [
  { text: '___ du min kollega Søren?', en: 'Do you know my colleague Søren?', a: 'kender' },
  { text: 'Jeg ___ ikke, hvor han bor.', en: 'I don’t know where he lives.', a: 'ved' },
  { text: '___ du, hvad klokken er?', en: 'Do you know what time it is?', a: 'ved' },
  { text: 'Jeg ___ en god café i nærheden.', en: 'I know a good café nearby.', a: 'kender' },
  { text: 'Kommer bussen snart? – Det ___ jeg ikke.', en: 'Is the bus coming soon? – I don’t know.', a: 'ved' },
  { text: 'Vi ___ ikke København så godt endnu.', en: 'We don’t know Copenhagen very well yet.', a: 'kender' },
  { text: 'Hun ___ alt om fodbold.', en: 'She knows everything about football.', a: 'ved' },
  { text: 'Jeg ___ ham ikke. Hvem er han?', en: 'I don’t know him. Who is he?', a: 'kender' },
  { text: 'Jeg ___ ikke, at butikken var lukket.', en: 'I didn’t know that the shop was closed.', a: 'vidste', hint: '(ved, past)' },
  { text: 'De har ___ hinanden i tyve år.', en: 'They have known each other for twenty years.', a: 'kendt', hint: '(kender, perfect)' },
  { text: '___ du det her band? – Nej, hvad hedder de?', en: 'Do you know this band? – No, what are they called?', a: 'kender' },
] as const

function kenderVedDrill(): GeneratedCloze {
  const it = pick(KENDER_VED)
  return { text: it.text, hint: 'hint' in it ? it.hint : '(kender / ved)', en: it.en, answers: [it.a] }
}

const TROR_SYNES = [
  { text: 'Jeg ___, toget kører klokken ti, men jeg er ikke sikker.', en: 'I think the train leaves at ten, but I am not sure.', a: 'tror' },
  { text: 'Jeg ___, filmen var alt for lang. Jeg faldt i søvn.', en: 'I thought the film was far too long. I fell asleep.', a: 'synes' },
  { text: 'Hvad ___ du om min nye frisure?', en: 'What do you think of my new haircut?', a: 'synes' },
  { text: 'Jeg ___, det bliver regnvejr i morgen.', en: 'I think it will rain tomorrow.', a: 'tror' },
  { text: '___ du, hun kommer i aften?', en: 'Do you think she is coming tonight?', a: 'tror' },
  { text: 'Vi ___, at suppen smager fantastisk!', en: 'We think the soup tastes fantastic!', a: 'synes' },
  { text: 'Jeg ___, han er omkring fyrre år.', en: 'I think he is about forty.', a: 'tror' },
  { text: 'Jeg ___ ikke, det er koldt i dag. Det er dejligt vejr!', en: 'I don’t think it is cold today. It is lovely weather!', a: 'synes' },
  { text: 'Jeg ___, at museet er lukket om mandagen. Skal vi tjekke det?', en: 'I think the museum is closed on Mondays. Shall we check?', a: 'tror' },
] as const

function trorSynesDrill(): GeneratedCloze {
  const it = pick(TROR_SYNES)
  return { text: it.text, hint: '(tror / synes)', en: it.en, answers: [it.a] }
}

const OWN_THINGS = [
  { da: 'mor', g: 'en', verb: 'besøger', en: 'mother', enVerb: 'visits' },
  { da: 'kæreste', g: 'en', verb: 'ringer til', en: 'partner', enVerb: 'calls' },
  { da: 'cykel', g: 'en', verb: 'reparerer', en: 'bike', enVerb: 'repairs' },
  { da: 'hus', g: 'et', verb: 'sælger', en: 'house', enVerb: 'sells' },
  { da: 'tørklæde', g: 'et', verb: 'leder efter', en: 'scarf', enVerb: 'is looking for' },
  { da: 'forældre', g: 'pl', verb: 'besøger', en: 'parents', enVerb: 'visits' },
  { da: 'nøgler', g: 'pl', verb: 'leder efter', en: 'keys', enVerb: 'is looking for' },
] as const

/** sin/sit/sine (owner = subject of the same clause) or hans/hendes. */
function sinHansDrill(): GeneratedCloze {
  const sex: Sex = pick(['f', 'm'])
  const name = nameDrawer()(sex)
  const p = pronouns(sex)
  const t = pick(OWN_THINGS)
  const own = t.g === 'pl' ? 'sine' : t.g === 'et' ? 'sit' : 'sin'
  switch (randomInt(0, 2)) {
    case 0:
      return { text: `${name} ${t.verb} ___ ${t.da}.`, hint: `(${p.enHis} own)`, en: `${name} ${t.enVerb} ${p.enHis} ${t.en}.`, answers: [own] }
    case 1: {
      const pl = t.g === 'pl'
      const pred = t.da === 'hus' || t.da === 'cykel' ? (pl ? 'er nye' : t.g === 'et' ? 'er gammelt' : 'er gammel') : t.da === 'tørklæde' || t.da === 'nøgler' ? (pl ? 'er væk' : 'er væk') : 'er syg'
      const predPl = t.g === 'pl' && pred === 'er syg' ? 'er syge' : pred
      const predEn: Record<string, string> = { 'er syg': 'is ill', 'er syge': 'are ill', 'er gammel': 'is old', 'er gammelt': 'is old', 'er væk': pl ? 'are gone' : 'is gone', 'er nye': 'are new' }
      return { text: `${name} siger, at ___ ${t.da} ${predPl}.`, hint: `(${p.enHis})`, en: `${name} says that ${p.enHis} ${t.en} ${predEn[predPl]}.`, answers: [p.his] }
    }
    default: {
      if (t.da !== 'mor' && t.da !== 'kæreste' && t.da !== 'forældre') return sinHansDrill()
      return { text: `${name} og ___ ${t.da} bor i Aarhus.`, hint: `(${p.enHis})`, en: `${name} and ${p.enHis} ${t.en} live in Aarhus.`, answers: [p.his] }
    }
  }
}

export const dtg2Ledsaetninger: UnitContent = {
  sessionWords: 4,
  drills: [subordinateDrill, inversionDrill, conjunctionDrill, indirectQuestionDrill, illIndirectDrill],
}

export const dtg2Relativ: UnitContent = {
  sessionWords: 3,
  drills: [relativeDrill, cleftDrill, itDrill, mediaItDrill],
}

export const dtg2Sammenligning: UnitContent = {
  sessionWords: 4,
  drills: [irregularDrill, comparisonDrill, compareDrill, priceDrill],
  questions: [mostQuestion],
}

export const dtg2Modalverber: UnitContent = {
  sessionWords: 4,
  drills: [modalDrill, modalDrill, modalDrill],
}

export const dtg2Adverbier: UnitContent = {
  sessionWords: 4,
  drills: [saaDrill, gerneDrill, placeMoveDrill, overThereDrill],
  questions: [preferenceQuestion],
}

export const dtg2KenderVed: UnitContent = {
  sessionWords: 4,
  drills: [kenderVedDrill, trorSynesDrill, kenderVedDrill, trorSynesDrill],
}

export const dtg2Refleksiv: UnitContent = {
  sessionWords: 4,
  drills: [reflexiveDrill, sinHansDrill, sinHansDrill, bliverFaarDrill],
}
