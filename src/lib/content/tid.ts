// Tid og dage: days, months, telling the time, time prepositions and a weekly schedule.

import { acceptedDanishNumbers, numberToDanish } from '../numbers'
import { MONTHS } from '../numberExercises'
import { nameDrawer, pick, pickSome, pronouns, randomInt } from '../random'
import { oneOf, sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

export const DAYS = [
  { da: 'mandag', en: 'Monday' },
  { da: 'tirsdag', en: 'Tuesday' },
  { da: 'onsdag', en: 'Wednesday' },
  { da: 'torsdag', en: 'Thursday' },
  { da: 'fredag', en: 'Friday' },
  { da: 'lørdag', en: 'Saturday' },
  { da: 'søndag', en: 'Sunday' },
] as const

function around<T>(items: readonly T[], i: number, step: number): T {
  return items[(i + step + items.length) % items.length]
}

/** The hour as said on the clock: 1 → "et", 13 → "et", 0 → "tolv". */
function hourWord(h: number): string {
  const twelve = h % 12 === 0 ? 12 : h % 12
  return twelve === 1 ? 'et' : numberToDanish(twelve)
}

/**
 * How Danes say a clock time, e.g. 15:30 → "halv fire", 8:45 → "kvart i ni". The first form is the
 * one shown; the others are accepted too, like "fem over halv et" next to "femogtyve i et" (12:35).
 */
export function timeToDanish(h: number, m: number): string[] {
  const hour = hourWord(h)
  const nextHour = hourWord(h + 1)
  if (m === 0) return [hour]
  if (m === 15) return [`kvart over ${hour}`]
  if (m === 30) return [`halv ${nextHour}`]
  if (m === 45) return [`kvart i ${nextHour}`]
  const nearHalf = (n: number, word: 'i' | 'over') => {
    const d = numberToDanish(n)
    return [`${d} ${word} halv ${nextHour}`, `${d} minutter ${word} halv ${nextHour}`]
  }
  if (m < 30) {
    const n = numberToDanish(m)
    return [`${n} over ${hour}`, `${n} minutter over ${hour}`, ...(m >= 20 ? nearHalf(30 - m, 'i') : [])]
  }
  const n = numberToDanish(60 - m)
  return [`${n} i ${nextHour}`, `${n} minutter i ${nextHour}`, ...(m <= 40 ? nearHalf(m - 30, 'over') : [])]
}

/** All ways of answering with a clock time: "halv fire", "klokken halv fire", "klokken er halv fire", "den er halv fire" … */
export function clockAnswers(forms: string[]): string[] {
  return forms.flatMap((f) => [f, `klokken ${f}`, `klokken er ${f}`, `den er ${f}`, `det er ${f}`])
}

function shown(h: number, m: number): string {
  return `${h}:${String(m).padStart(2, '0')}`
}

// ---------- Questions ----------

function dayQuestion(): StoryQuestion {
  const i = randomInt(0, 6)
  const today = DAYS[i]
  switch (randomInt(0, 2)) {
    case 0: {
      const next = around(DAYS, i, 1)
      return {
        q: `I dag er det ${today.da}. Hvad dag er det i morgen?`,
        answers: [next.da, `i morgen er det ${next.da}`],
        en: `Today is ${today.en}. What day is it tomorrow?`,
      }
    }
    case 1: {
      const prev = around(DAYS, i, -1)
      return {
        q: `I dag er det ${today.da}. Hvad dag var det i går?`,
        answers: [prev.da, `i går var det ${prev.da}`],
        en: `Today is ${today.en}. What day was it yesterday?`,
      }
    }
    default: {
      const next = around(DAYS, i, 2)
      return {
        q: `I dag er det ${today.da}. Hvad dag er det i overmorgen?`,
        answers: [next.da, `i overmorgen er det ${next.da}`],
        en: `Today is ${today.en}. What day is it the day after tomorrow?`,
      }
    }
  }
}

function monthQuestion(): StoryQuestion {
  const i = randomInt(0, 11)
  const month = MONTHS[i]
  if (Math.random() < 0.5) {
    const next = around(MONTHS, i, 1)
    return { q: `Hvilken måned kommer efter ${month.da}?`, answers: [next.da], en: `Which month comes after ${month.en}?` }
  }
  const prev = around(MONTHS, i, -1)
  return { q: `Hvilken måned kommer før ${month.da}?`, answers: [prev.da], en: `Which month comes before ${month.en}?` }
}

function timeQuestion(): StoryQuestion {
  const h = randomInt(1, 23)
  const m = pick([0, 5, 10, 15, 20, 30, 30, 40, 45, 50, 55])
  return {
    q: `Hvad er klokken? (${shown(h, m)})`,
    answers: clockAnswers(timeToDanish(h, m)),
    en: `What time is it? (${shown(h, m)})`,
  }
}

/** "Bussen kører klokken halv fire. Den er ti minutter forsinket. Hvornår kommer den?" */
function lateQuestion(): StoryQuestion {
  const h = randomInt(7, 18)
  const m = pick([0, 15, 30, 45])
  const late = pick([5, 10, 15])
  const total = h * 60 + m + late
  const [nh, nm] = [Math.floor(total / 60), total % 60]
  return {
    q: `Bussen skal køre klokken ${timeToDanish(h, m)[0]}, men den er ${numberToDanish(late)} minutter forsinket. Hvornår kører den?`,
    answers: clockAnswers(timeToDanish(nh, nm)),
    en: `The bus should leave at ${shown(h, m)}, but it is ${late} minutes late. When does it leave?`,
  }
}

// ---------- Drills ----------

/** "Klokken er ___. (15:30)" → halv fire */
function clockDrill(): GeneratedCloze {
  const h = randomInt(1, 23)
  const m = pick([0, 15, 30, 45, 10, 50])
  return {
    text: 'Klokken er ___.',
    hint: `(${shown(h, m)})`,
    en: `It is ${shown(h, m)}.`,
    answers: timeToDanish(h, m),
  }
}

const ACTIVITIES = [
  { da: 'går jeg til yoga', en: 'I go to yoga' },
  { da: 'spiller jeg fodbold', en: 'I play football' },
  { da: 'går jeg til dansk', en: 'I go to Danish class' },
  { da: 'besøger jeg min mor', en: 'I visit my mother' },
  { da: 'arbejder jeg hjemme', en: 'I work from home' },
  { da: 'handler jeg ind', en: 'I do the shopping' },
]

/** "På ___ spiller jeg fodbold. (Tuesday)" → tirsdag */
function dayDrill(): GeneratedCloze {
  const day = pick(DAYS)
  const act = pick(ACTIVITIES)
  return { text: `På ___ ${act.da}.`, hint: `(${day.en})`, en: `On ${day.en} ${act.en}.`, answers: [day.da] }
}

/** Time words with the right preposition: på fredag, om morgenen, i juli, i weekenden … */
function prepositionDrill(): GeneratedCloze {
  const day = pick(DAYS)
  const month = pick(MONTHS)
  return pick([
    { text: `Vi ses ___ ${day.da}.`, hint: '(on)', en: `See you on ${day.en}.`, answers: ['på'] },
    { text: 'Jeg drikker kaffe ___ morgenen.', hint: '(in)', en: 'I drink coffee in the morning.', answers: ['om'] },
    { text: 'Hun læser ___ aftenen.', hint: '(in)', en: 'She reads in the evening.', answers: ['om'] },
    { text: `Jeg har ferie ___ ${month.da}.`, hint: '(in)', en: `I have holidays in ${month.en}.`, answers: ['i'] },
    { text: 'Hvad skal du lave ___ weekenden?', hint: '(at)', en: 'What are you doing at the weekend?', answers: ['i'] },
    {
      text: `Butikken lukker ___ ${hourWord(randomInt(17, 22))}.`,
      hint: '(at … o’clock)',
      en: 'The shop closes at … o’clock.',
      answers: ['klokken', 'kl'],
    },
  ])
}

/** "___ var det mandag. (yesterday)" → i går */
function relativeDayDrill(): GeneratedCloze {
  const i = randomInt(0, 6)
  return pick([
    { text: `___ var det ${around(DAYS, i, -1).da}.`, hint: '(yesterday)', en: `Yesterday it was ${around(DAYS, i, -1).en}.`, answers: ['i går'] },
    { text: `___ er det ${around(DAYS, i, 1).da}.`, hint: '(tomorrow)', en: `Tomorrow it is ${around(DAYS, i, 1).en}.`, answers: ['i morgen'] },
    { text: `___ er det ${DAYS[i].da}.`, hint: '(today)', en: `Today it is ${DAYS[i].en}.`, answers: ['i dag'] },
  ])
}

// ---------- Story: a busy week ----------

/** `q` is the verb and `rest` what follows it, so questions can put the subject in between. */
const PLANS = [
  { da: 'spiller fodbold', en: 'plays football', enBase: 'play football', q: 'spiller', rest: 'fodbold' },
  { da: 'går til tandlæge', en: 'goes to the dentist', enBase: 'go to the dentist', q: 'går', rest: 'til tandlæge' },
  { da: 'går til dansk', en: 'goes to Danish class', enBase: 'go to Danish class', q: 'går', rest: 'til dansk' },
  { da: 'svømmer', en: 'swims', enBase: 'swim', q: 'svømmer', rest: '' },
  { da: 'spiser middag med en ven', en: 'has dinner with a friend', enBase: 'have dinner with a friend', q: 'spiser', rest: 'middag med en ven' },
  { da: 'går i biografen', en: 'goes to the cinema', enBase: 'go to the cinema', q: 'går', rest: 'i biografen' },
]

/** Someone's week: work hours, appointments with times, and a day off. */
function weekStory(): Story {
  const draw = nameDrawer()
  const { say, da, en } = storyWriter()
  const sex = pick(['f', 'm'] as const)
  const N = draw(sex)
  const p = pronouns(sex)
  const start = randomInt(7, 9)
  const end = randomInt(15, 17)
  const days = pickSome(DAYS.slice(1, 6), 4) // tirsdag–lørdag
  const plans = pickSome(PLANS, 3).map((plan, i) => {
    const h = randomInt(9, 20)
    const m = pick([0, 15, 30, 45])
    return { ...plan, day: days[i], h, m, time: timeToDanish(h, m) }
  })
  // Tell the week in order: tirsdag before torsdag.
  plans.sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day))
  const dayOff = days[3]

  say(`${N} har travlt i denne uge.`, `${N} is busy this week.`)
  say(
    `På mandag arbejder ${p.sub} fra klokken ${hourWord(start)} til klokken ${hourWord(end)}.`,
    `On Monday ${p.en} works from ${start} to ${end} o’clock.`,
  )
  for (const plan of plans) {
    say(
      `På ${plan.day.da} ${plan.q} ${p.sub}${plan.rest ? ` ${plan.rest}` : ''} klokken ${plan.time[0]}.`,
      `On ${plan.day.en} ${p.en} ${plan.en} at ${shown(plan.h, plan.m)}.`,
    )
  }
  say(`På ${dayOff.da} holder ${p.sub} fri og sover længe.`, `On ${dayOff.en} ${p.en} has the day off and sleeps in.`)

  const questions: StoryQuestion[] = [
    {
      q: `Hvor mange timer arbejder ${N} på mandag?`,
      answers: [numberToDanish(end - start), `${numberToDanish(end - start)} timer`],
      full: sentences(`{${N}|${p.Sub}} arbejder ${oneOf(acceptedDanishNumbers(end - start))} timer{| på mandag}.`, `På mandag arbejder {${p.sub}|${N}} ${oneOf(acceptedDanishNumbers(end - start))} timer.`),
      en: `How many hours does ${N} work on Monday?`,
    },
    {
      q: `Hvilken dag holder ${N} fri?`,
      answers: [dayOff.da, `på ${dayOff.da}`, `${p.sub} holder fri på ${dayOff.da}`],
      full: sentences(`{${N}|${p.Sub}} holder fri på ${dayOff.da}.`, `På ${dayOff.da} holder {${p.sub}|${N}} fri.`, `Det {er|gør {${p.sub}|${N}}} på ${dayOff.da}.`),
      en: `Which day does ${N} have off?`,
    },
    ...plans.flatMap((plan) => [
      {
        q: `Hvilken dag ${plan.q} ${N}${plan.rest ? ` ${plan.rest}` : ''}?`,
        answers: [plan.day.da, `på ${plan.day.da}`],
        full: sentences(`{${N}|${p.Sub}} ${plan.da} på ${plan.day.da}.`, `På ${plan.day.da} ${plan.q} {${p.sub}|${N}} ${plan.rest}.`, `Det {er|gør {${p.sub}|${N}}} på ${plan.day.da}.`),
        en: `Which day does ${N} ${plan.enBase}?`,
      },
      {
        q: `Hvad er klokken, når ${N} ${plan.da}?`,
        answers: clockAnswers(plan.time),
        full: sentences(`{Klokken|Den} er ${oneOf(plan.time)}.`),
        en: `What time is it when ${N} ${plan.en}?`,
      },
    ]),
    {
      q: `Hvad laver ${N} på ${dayOff.da}?`,
      answers: ['holder fri', `${p.sub} holder fri`, 'sover længe', `${p.sub} sover længe`, 'holder fri og sover længe', `${p.sub} holder fri og sover længe`],
      full: sentences(`{${p.Sub}|${N}} {holder fri{| og sover længe}|sover længe{| og holder fri}}{| på ${dayOff.da}}.`, `På ${dayOff.da} {holder {${p.sub}|${N}} fri{| og sover længe}|sover {${p.sub}|${N}} længe}.`),
      en: `What does ${N} do on ${dayOff.en}?`,
    },
  ]
  return { da, en, questions }
}

export const tid: UnitContent = {
  drills: [clockDrill, clockDrill, dayDrill, prepositionDrill, prepositionDrill, relativeDayDrill],
  questions: [dayQuestion, dayQuestion, monthQuestion, timeQuestion, lateQuestion],
  story: weekStory,
}
