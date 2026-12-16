// Arbejde og studie: modal verbs + infinitive vs. present tense, jobs, and a work profile.

import { JOBS as ALL_JOBS, type Job } from '../../data/jobs'
import { acceptedDanishNumbers, numberToDanish } from '../numbers'
import { aOrAn, cap, CITIES, enPresent, nameDrawer, pick, pickSome, pronouns, randomInt, SUBJECTS } from '../random'
import { DAYS, timeToDanish } from './tid'
import { oneOf, sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

const MODALS = [
  { da: 'kan', en: 'can' },
  { da: 'vil', en: 'want to' },
  { da: 'skal', en: 'have to' },
  { da: 'må', en: 'may' },
] as const

const VERBS = [
  { inf: 'tale', present: 'taler', en: 'speak', en3: 'speaks', obj: ['dansk', 'Danish'] },
  { inf: 'skrive', present: 'skriver', en: 'write', en3: 'writes', obj: ['en e-mail', 'an email'] },
  { inf: 'læse', present: 'læser', en: 'read', en3: 'reads', obj: ['rapporten', 'the report'] },
  { inf: 'arbejde', present: 'arbejder', en: 'work', en3: 'works', obj: ['hjemme i dag', 'from home today'] },
  { inf: 'ringe', present: 'ringer', en: 'call', en3: 'calls', obj: ['til chefen', 'the boss'] },
  { inf: 'holde', present: 'holder', en: 'have', en3: 'has', obj: ['et møde klokken ti', 'a meeting at ten'] },
  { inf: 'starte', present: 'starter', en: 'start', en3: 'starts', obj: ['klokken otte', 'at eight'] },
  { inf: 'køre', present: 'kører', en: 'drive', en3: 'drives', obj: ['til kontoret', 'to the office'] },
  { inf: 'søge', present: 'søger', en: 'apply for', en3: 'applies for', obj: ['et nyt job', 'a new job'] },
] as const

/**
 * The same verb in three structures, so you have to look at the sentence to pick the form:
 * "Jeg ___ tale dansk (can)" → kan, "Jeg kan ___ dansk (speak)" → tale, "Jeg ___ dansk (speak)" → taler.
 */
function modalDrill(): GeneratedCloze {
  const s = pick(SUBJECTS)
  const verb = pick(VERBS)
  const modal = pick(MODALS)
  const [objDa, objEn] = verb.obj
  const P = cap(s.da)
  const Pen = cap(s.en)
  switch (randomInt(0, 2)) {
    case 0:
      return {
        text: `${P} ___ ${verb.inf} ${objDa}.`,
        hint: `(${modal.en})`,
        en: `${Pen} ${modal.en === 'have to' && s.third ? 'has to' : modal.en} ${verb.en} ${objEn}.`,
        answers: [modal.da],
      }
    case 1:
      return {
        text: `${P} ${modal.da} ___ ${objDa}.`,
        hint: `(${verb.en})`,
        en: `${Pen} ${modal.en === 'have to' && s.third ? 'has to' : modal.en} ${verb.en} ${objEn}.`,
        answers: [verb.inf],
      }
    default:
      return {
        text: `${P} ___ ${objDa}.`,
        hint: `(${verb.en})`,
        en: `${Pen} ${enPresent(s, verb.en, verb.en3)} ${objEn}.`,
        answers: [verb.present],
      }
  }
}

/** Jobs from the shared list that say where they are done and what the person does. */
const JOBS = ALL_JOBS.filter(
  (j): j is Job & Required<Pick<Job, 'place' | 'placeEn' | 'does' | 'doesEn'>> =>
    !!(j.place && j.placeEn && j.does && j.doesEn) && j.da !== 'studerende',
)

/** The title and its other accepted spellings, e.g. jordemoder / jordemor. */
function titles(job: Job): string[] {
  return [job.da, ...(job.alt ?? [])]
}

/** "Anna arbejder på en skole og underviser børn. Hvad arbejder hun som?" → lærer */
function jobQuestion(): StoryQuestion {
  const sex = pick(['f', 'm'] as const)
  const p = pronouns(sex)
  const name = nameDrawer()(sex)
  const job = pick(JOBS)
  return {
    q: `${name} arbejder ${job.place} og ${job.does}. Hvad arbejder ${p.sub} som?`,
    answers: titles(job).flatMap((t) => [t, `som ${t}`, `${p.sub} er ${t}`, `${p.sub} arbejder som ${t}`]),
    en: `${name} works ${job.placeEn} and ${job.doesEn}. What does ${p.en} work as?`,
  }
}

/** "Hvad hedder en person, der underviser børn?" → en lærer */
function jobDrill(): GeneratedCloze {
  const job = pick(JOBS)
  return {
    text: `En person, der ${job.does}, er ofte ___.`,
    hint: `(${job.en})`,
    en: `A person who ${job.doesEn} is often ${aOrAn(job.en)}.`,
    answers: titles(job).flatMap((t) => [t, `en ${t}`]),
  }
}

const LANGUAGES = [
  { da: 'engelsk', en: 'English' },
  { da: 'tysk', en: 'German' },
  { da: 'fransk', en: 'French' },
  { da: 'spansk', en: 'Spanish' },
] as const

const COMMUTES = [
  { da: 'cykler', en: 'cycles' },
  { da: 'tager bussen', en: 'takes the bus' },
  { da: 'kører bil', en: 'drives' },
  { da: 'tager toget', en: 'takes the train' },
] as const

/** A person's working life: job, hours, commute, languages, meetings and plans. */
function workStory(): Story {
  const draw = nameDrawer()
  const { say, da, en } = storyWriter()
  const sex = pick(['f', 'm'] as const)
  const N = draw(sex)
  const p = pronouns(sex)
  const job = pick(JOBS)
  const city = pick(CITIES)
  const city2 = pick(CITIES.filter((c) => c !== city))
  const start = randomInt(7, 9)
  const end = randomInt(15, 17)
  const commute = pick(COMMUTES)
  const minutes = randomInt(2, 9) * 5
  const langs = pickSome(LANGUAGES, randomInt(1, 2))
  const meetingDay = pick(DAYS.slice(0, 5))
  const meetingH = randomInt(9, 14)
  const meetingM = pick([0, 30])
  const reason = pick([
    { da: `${p.his} kæreste bor der`, en: `${p.enHis} partner lives there` },
    { da: 'lønnen er højere der', en: 'the salary is higher there' },
    { da: `${p.his} familie bor der`, en: `${p.enHis} family lives there` },
  ])

  say(`${N} er ${numberToDanish(randomInt(25, 55))} år og arbejder som ${job.da} ${job.place} i ${city}.`, `${N} works as ${aOrAn(job.en)} ${job.placeEn} in ${city}.`)
  say(
    `${p.Sub} starter klokken ${timeToDanish(start, 0)[0]} og har fri klokken ${timeToDanish(end, 0)[0]}.`,
    `${p.En} starts at ${start} and finishes at ${end}.`,
  )
  say(
    `${p.Sub} ${commute.da} til arbejde. Det tager ${numberToDanish(minutes)} minutter.`,
    `${p.En} ${commute.en} to work. It takes ${minutes} minutes.`,
  )
  say(
    `${p.Sub} kan tale dansk og ${langs.map((l) => l.da).join(' og ')}.`,
    `${p.En} can speak Danish and ${langs.map((l) => l.en).join(' and ')}.`,
  )
  say(
    `Hver ${meetingDay.da} har ${p.sub} møde med sin chef klokken ${timeToDanish(meetingH, meetingM)[0]}.`,
    `Every ${meetingDay.en} ${p.en} has a meeting with ${p.enHis} boss at ${meetingH}:${meetingM ? '30' : '00'}.`,
  )
  say(
    `${p.Sub} vil gerne søge et nyt job i ${city2}, fordi ${reason.da}.`,
    `${p.En} would like to apply for a new job in ${city2}, because ${reason.en}.`,
  )

  const questions: StoryQuestion[] = [
    { q: `Hvad arbejder ${N} som?`, answers: titles(job).flatMap((t) => [t, `som ${t}`, `${p.sub} er ${t}`]), full: sentences(`{${N}|${p.Sub}} {arbejder som|er} ${oneOf(titles(job))}.`), en: `What does ${N} work as?` },
    {
      q: `Hvor mange timer arbejder ${N} om dagen?`,
      answers: [...acceptedDanishNumbers(end - start), `${numberToDanish(end - start)} timer`],
      full: sentences(`{${N}|${p.Sub}} arbejder ${oneOf(acceptedDanishNumbers(end - start))} timer {om dagen|hver dag|}.`),
      en: `How many hours a day does ${N} work?`,
    },
    {
      q: 'Hvor lang tid tager det at komme på arbejde?',
      answers: [numberToDanish(minutes), `${numberToDanish(minutes)} minutter`, `det tager ${numberToDanish(minutes)} minutter`],
      full: sentences(`Det tager {|{${p.sub}|${N}} }${oneOf(acceptedDanishNumbers(minutes))} minutter{| at komme på arbejde}.`),
      en: 'How long does it take to get to work?',
    },
    {
      q: `Hvor mange sprog kan ${N} tale?`,
      answers: [numberToDanish(langs.length + 1), `${numberToDanish(langs.length + 1)} sprog`],
      full: sentences(`{${N}|${p.Sub}} {kan tale|taler} ${oneOf(acceptedDanishNumbers(langs.length + 1))} sprog.`),
      en: `How many languages can ${N} speak?`,
    },
    {
      q: `Hvilken dag har ${N} møde med chefen?`,
      answers: [meetingDay.da, `om ${meetingDay.da}en`, `hver ${meetingDay.da}`, `på ${meetingDay.da}`],
      full: sentences(`{${N}|${p.Sub}} har møde {med {sin chef|chefen} |}{om ${meetingDay.da}en|hver ${meetingDay.da}|på ${meetingDay.da}}.`, `{Om ${meetingDay.da}en|Hver ${meetingDay.da}|På ${meetingDay.da}} har {${p.sub}|${N}} møde{| med {sin chef|chefen}}.`, `Det {er|har {${p.sub}|${N}}} {om ${meetingDay.da}en|hver ${meetingDay.da}|på ${meetingDay.da}}.`),
      en: `Which day does ${N} have a meeting with the boss?`,
    },
    { q: `Hvor vil ${N} gerne arbejde?`, answers: [`i ${city2}`, city2], full: sentences(`{${N}|${p.Sub}} vil gerne {arbejde|have {|et }{|nyt }{job|arbejde}} i ${city2}.`), en: `Where would ${N} like to work?` },
    { q: `Hvor arbejder ${N} nu?`, answers: [`i ${city}`, city, job.place, `${job.place} i ${city}`], full: sentences(`{${N}|${p.Sub}} arbejder {|nu }{i ${city}|${job.place} i ${city}|${job.place}}{| nu}.`), en: `Where does ${N} work now?` },
  ]
  return { da, en, questions }
}

export const arbejde: UnitContent = {
  drills: [modalDrill, modalDrill, modalDrill, jobDrill],
  questions: [jobQuestion],
  story: workStory,
}
