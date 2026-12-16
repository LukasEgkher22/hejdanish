// Job og erhverv: job titles without an article ("Jeg er lærer") but with one when there is an
// adjective ("en god lærer"), "arbejde som" and where people work, plurals, and a class introduction.

import { JOBS, type Job } from '../../data/jobs'
import { numberToDanish } from '../numbers'
import { aOrAn, CITIES, nameDrawer, pick, pickSome, pronouns, randomInt, type Sex } from '../random'
import { COUNTRIES } from './hej'
import { oneOf, sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

const WITH_PLACE = JOBS.filter((j): j is Job & { place: string; placeEn: string } => !!j.place && !!j.placeEn)
const WITH_DOES = JOBS.filter((j): j is Job & { does: string; doesEn: string } => !!j.does && !!j.doesEn)
const WITH_PLURAL = JOBS.filter((j): j is Job & { pl: string; enPl: string } => !!j.pl && !!j.enPl)
/** Jobs people often do while studying or after moving to a new country. */
const SIDE_JOBS = JOBS.filter((j) => ['tjener', 'butiksassistent', 'chauffør', 'receptionist', 'kok', 'taxichauffør'].includes(j.da))

/** All accepted forms of a job title. */
function titles(job: Job): string[] {
  return [job.da, ...(job.alt ?? [])]
}

/** "en lærer" in "Hun er en lærer" is not wrong in meaning, but Danish leaves the article out. */
function noArticle(job: Job, prefix = '') {
  return {
    answers: titles(job).flatMap((t) => [`${prefix}en ${t}`, `en ${t}`]),
    hint: `Job titles go without an article: ${prefix}${job.da}.`,
  }
}

const ADJECTIVES = [
  { da: 'god', en: 'good' },
  { da: 'dygtig', en: 'skilled' },
  { da: 'ny', en: 'new' },
  { da: 'erfaren', en: 'experienced' },
] as const

/**
 * "Anna er ___. (teacher)" → lærer, without "en". But with an adjective the article is back:
 * "Anna er ___ dygtig lærer." → en
 */
function articleDrill(): GeneratedCloze {
  const job = pick(JOBS.filter((j) => j.da !== 'studerende' && j.da !== 'medarbejder'))
  const sex = pick(['f', 'm'] as const)
  const name = nameDrawer()(sex)
  if (Math.random() < 0.6) {
    const subject = pick([
      { da: name, en: name },
      { da: 'Jeg', en: 'I am' },
      { da: `Min ${sex === 'f' ? 'søster' : 'bror'}`, en: `My ${sex === 'f' ? 'sister' : 'brother'}` },
    ])
    const enVerb = subject.da === 'Jeg' ? '' : ' is'
    return {
      text: `${subject.da} er ___.`,
      hint: `(${job.en})`,
      en: `${subject.en}${enVerb} ${aOrAn(job.en)}.`,
      answers: titles(job),
    }
  }
  const adj = pick(ADJECTIVES)
  return {
    text: `${name} er ___ ${adj.da} ${job.da}.`,
    hint: '(a / an)',
    en: `${name} is ${aOrAn(adj.en)} ${job.en}.`,
    answers: ['en'],
  }
}

/** "Jeg arbejder ___ tjener." → som, "Hun arbejder ___ et hospital." → på */
function prepositionDrill(): GeneratedCloze {
  // Students study at a university rather than work there.
  const job = pick(WITH_PLACE.filter((j) => j.da !== 'studerende'))
  const sex = pick(['f', 'm'] as const)
  const p = pronouns(sex)
  if (Math.random() < 0.5) {
    return {
      text: `${p.Sub} arbejder ___ ${job.da}.`,
      hint: '(as)',
      en: `${p.En} works as ${aOrAn(job.en)}.`,
      answers: ['som'],
    }
  }
  const [prep, ...rest] = job.place.split(' ')
  return {
    text: `${p.Sub} er ${job.da} og arbejder ___ ${rest.join(' ')}.`,
    hint: `(${job.placeEn.split(' ')[0]})`,
    en: `${p.En} is ${aOrAn(job.en)} and works ${job.placeEn}.`,
    answers: [prep],
  }
}

/** "En person, der tager billeder til avisen, er ___." → pressefotograf */
function whoDrill(): GeneratedCloze {
  const job = pick(WITH_DOES)
  return {
    text: `En person, der ${job.does}, er ___.`,
    hint: `(${job.en})`,
    en: `A person who ${job.doesEn} is ${aOrAn(job.en)}.`,
    answers: titles(job),
  }
}

/** "På hospitalet arbejder der tyve ___. (doctors)" → læger */
function pluralDrill(): GeneratedCloze {
  const job = pick(WITH_PLURAL)
  const n = randomInt(3, 30)
  return pick([
    {
      text: `Der arbejder ${numberToDanish(n)} ___ i firmaet.`,
      hint: `(${job.enPl})`,
      en: `${n} ${job.enPl} work at the company.`,
      answers: [job.pl],
    },
    {
      text: `Vi mangler ${numberToDanish(n % 8 + 2)} nye ___.`,
      hint: `(${job.enPl})`,
      en: `We need ${n % 8 + 2} new ${job.enPl}.`,
      answers: [job.pl],
    },
  ])
}

// ---------- Questions ----------

/** "Anna arbejder på en skole og underviser børn. Hvad er hun?" → lærer */
function whatJobQuestion(): StoryQuestion {
  const job = pick(WITH_PLACE.filter((j) => j.does && j.doesEn))
  const sex = pick(['f', 'm'] as const)
  const p = pronouns(sex)
  const name = nameDrawer()(sex)
  return {
    q: `${name} arbejder ${job.place} og ${job.does}. Hvad er ${p.sub}?`,
    answers: titles(job).flatMap((t) => [t, `${p.sub} er ${t}`, `${p.sub} arbejder som ${t}`]),
    en: `${name} works ${job.placeEn} and ${job.doesEn}. What is ${p.en}?`,
    almost: noArticle(job, `${p.sub} er `),
  }
}

/** "Hvad laver en tandlæge?" is too open; ask the other way: "Hvor arbejder en journalist?" */
function whereQuestion(): StoryQuestion {
  const job = pick(WITH_PLACE)
  const [, ...rest] = job.place.split(' ')
  return {
    q: `Hvor arbejder en ${job.da} tit?`,
    answers: [job.place, rest.join(' '), rest.slice(1).join(' ')],
    en: `Where does ${aOrAn(job.en)} often work?`,
  }
}

// ---------- Story: introductions at a language school ----------

interface Student {
  name: string
  sex: Sex
  country: (typeof COUNTRIES)[number]
}

/** Three students introduce themselves: their job, what they trained as, what they study. */
function classStory(): Story {
  const draw = nameDrawer()
  const { say, da, en } = storyWriter()
  const countries = pickSome(COUNTRIES, 3)
  const students: Student[] = countries.map((country) => {
    const sex = pick(['f', 'm'] as const)
    return { name: draw(sex), sex, country }
  })
  const [s1, s2, s3] = students
  const city = pick(CITIES)
  const [job1, trained] = pickSome(WITH_PLACE.filter((j) => !SIDE_JOBS.includes(j) && j.da !== 'studerende'), 2)
  const sideJob = pick(SIDE_JOBS.filter((j) => j.place)) as Job & { place: string; placeEn: string }
  const studies = pick(JOBS.filter((j) => ['læge', 'lærer', 'ingeniør', 'arkitekt', 'sygeplejerske', 'journalist', 'pædagog', 'tandlæge'].includes(j.da)))
  const years = randomInt(2, 6)

  say(`På sprogskolen i ${city} præsenterer tre elever sig.`, `At the language school in ${city}, three students introduce themselves.`)
  say(
    `${s1.name}: Jeg kommer fra ${s1.country.da}. Jeg er ${job1.da} og arbejder ${job1.place}.`,
    `${s1.name}: I come from ${s1.country.en}. I am ${aOrAn(job1.en)} and work ${job1.placeEn}.`,
  )
  say(
    `${s2.name}: Jeg kommer fra ${s2.country.da}. Jeg er uddannet ${trained.da}, men i Danmark arbejder jeg som ${sideJob.da} ${sideJob.place}.`,
    `${s2.name}: I come from ${s2.country.en}. I trained as ${aOrAn(trained.en)}, but in Denmark I work as ${aOrAn(sideJob.en)} ${sideJob.placeEn}.`,
  )
  say(
    `${s3.name}: Jeg er fra ${s3.country.da}. Jeg er studerende og læser til ${studies.da}. Jeg er færdig om ${numberToDanish(years)} år.`,
    `${s3.name}: I am from ${s3.country.en}. I am a student and I'm studying to become ${aOrAn(studies.en)}. I will finish in ${years} years.`,
  )

  const p1 = pronouns(s1.sex)
  const p2 = pronouns(s2.sex)
  const p3 = pronouns(s3.sex)
  const questions: StoryQuestion[] = [
    {
      q: `Hvad arbejder ${s1.name} som?`,
      answers: titles(job1).flatMap((t) => [t, `som ${t}`, `${p1.sub} er ${t}`]),
      full: sentences(`{${s1.name}|${p1.Sub}} {arbejder som|er} ${oneOf(titles(job1))}.`),
      en: `What does ${s1.name} work as?`,
      almost: noArticle(job1, `${p1.sub} er `),
    },
    {
      q: `Hvor arbejder ${s1.name}?`,
      answers: [job1.place, job1.place.split(' ').slice(1).join(' ')],
      full: sentences(`{${s1.name}|${p1.Sub}} arbejder ${job1.place}.`),
      en: `Where does ${s1.name} work?`,
    },
    {
      q: `Hvad er ${s2.name} uddannet som?`,
      answers: titles(trained).flatMap((t) => [t, `${p2.sub} er uddannet ${t}`, `uddannet ${t}`]),
      full: sentences(`{${s2.name}|${p2.Sub}} er uddannet {|som }${oneOf(titles(trained))}.`),
      en: `What did ${s2.name} train as?`,
      almost: noArticle(trained),
    },
    {
      q: `Hvad arbejder ${s2.name} som i Danmark?`,
      answers: titles(sideJob).flatMap((t) => [t, `som ${t}`, `${p2.sub} arbejder som ${t}`]),
      full: sentences(`{${s2.name}|${p2.Sub}} {arbejder som|er} ${oneOf(titles(sideJob))}{| i Danmark}.`),
      en: `What does ${s2.name} work as in Denmark?`,
      almost: noArticle(sideJob),
    },
    {
      q: `Hvad læser ${s3.name} til?`,
      answers: titles(studies).flatMap((t) => [t, `til ${t}`]),
      full: sentences(`{${s3.name}|${p3.Sub}} {læser|studerer} til ${oneOf(titles(studies))}.`),
      en: `What is ${s3.name} studying to become?`,
      almost: noArticle(studies),
    },
    {
      q: 'Hvem er studerende?',
      answers: [s3.name],
      full: sentences(`${s3.name} er studerende.`, `Det er ${s3.name}.`),
      en: 'Who is a student?',
    },
    {
      q: `Hvem kommer fra ${s2.country.da}?`,
      answers: [s2.name],
      full: sentences(`${s2.name} {kommer|er} fra ${s2.country.da}.`, `Det gør ${s2.name}.`),
      en: `Who comes from ${s2.country.en}?`,
    },
    {
      q: `Om hvor mange år er ${s3.name} færdig?`,
      answers: [numberToDanish(years), `${numberToDanish(years)} år`, `om ${numberToDanish(years)} år`],
      full: sentences(`{${s3.name}|${p3.Sub}} er færdig om ${numberToDanish(years)} år.`, `Om ${numberToDanish(years)} år er {${p3.sub}|${s3.name}} færdig.`),
      en: `In how many years will ${s3.name} finish?`,
    },
  ]
  return { da, en, questions }
}

export const jobs: UnitContent = {
  sessionWords: 6,
  drills: [articleDrill, articleDrill, prepositionDrill, prepositionDrill, whoDrill, pluralDrill],
  questions: [whatJobQuestion, whatJobQuestion, whereQuestion],
  story: classStory,
}
