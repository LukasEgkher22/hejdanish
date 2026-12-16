// Fritid: past vs. present tense (the time word decides), "at" + infinitive, and a weekend diary.

import { genitive, nameDrawer, pick, pickSome, pronouns } from '../random'
import { oneOf, sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

interface Verb {
  inf: string
  present: string
  past: string
  en: string
  en3: string
  enPast: string
  objects: [string, string][]
}

const VERBS: Verb[] = [
  { inf: 'spille', present: 'spiller', past: 'spillede', en: 'play', en3: 'plays', enPast: 'played', objects: [['fodbold', 'football'], ['klaver', 'the piano'], ['tennis', 'tennis']] },
  { inf: 'lave', present: 'laver', past: 'lavede', en: 'make', en3: 'makes', enPast: 'made', objects: [['mad', 'food'], ['en kage', 'a cake']] },
  { inf: 'købe', present: 'køber', past: 'købte', en: 'buy', en3: 'buys', enPast: 'bought', objects: [['en ny jakke', 'a new jacket'], ['billetter til en koncert', 'tickets for a concert']] },
  { inf: 'læse', present: 'læser', past: 'læste', en: 'read', en3: 'reads', enPast: 'read', objects: [['en bog', 'a book'], ['avisen', 'the newspaper']] },
  { inf: 'spise', present: 'spiser', past: 'spiste', en: 'eat', en3: 'eats', enPast: 'ate', objects: [['pizza', 'pizza'], ['frokost på en café', 'lunch at a café']] },
  { inf: 'løbe', present: 'løber', past: 'løb', en: 'run', en3: 'runs', enPast: 'ran', objects: [['fem kilometer', 'five kilometres'], ['en tur i parken', 'a run in the park']] },
  { inf: 'se', present: 'ser', past: 'så', en: 'watch', en3: 'watches', enPast: 'watched', objects: [['en film', 'a film'], ['fodbold i fjernsynet', 'football on TV']] },
  { inf: 'gå', present: 'går', past: 'gik', en: 'go', en3: 'goes', enPast: 'went', objects: [['en tur', 'for a walk'], ['i biografen', 'to the cinema']] },
  { inf: 'drikke', present: 'drikker', past: 'drak', en: 'drink', en3: 'drinks', enPast: 'drank', objects: [['en kop te', 'a cup of tea'], ['en øl med en ven', 'a beer with a friend']] },
  { inf: 'svømme', present: 'svømmer', past: 'svømmede', en: 'swim', en3: 'swims', enPast: 'swam', objects: [['i havet', 'in the sea'], ['i svømmehallen', 'at the swimming pool']] },
  { inf: 'cykle', present: 'cykler', past: 'cyklede', en: 'cycle', en3: 'cycles', enPast: 'cycled', objects: [['til stranden', 'to the beach'], ['i skoven', 'in the forest']] },
  { inf: 'sove', present: 'sover', past: 'sov', en: 'sleep', en3: 'sleeps', enPast: 'slept', objects: [['længe', 'in (late)'], ['til klokken elleve', 'until eleven']] },
  { inf: 'skrive', present: 'skriver', past: 'skrev', en: 'write', en3: 'writes', enPast: 'wrote', objects: [['en e-mail', 'an email'], ['et brev', 'a letter']] },
  { inf: 'synge', present: 'synger', past: 'sang', en: 'sing', en3: 'sings', enPast: 'sang', objects: [['i et kor', 'in a choir'], ['en sang', 'a song']] },
]

const PAST_TIMES = [
  ['I går', 'Yesterday'],
  ['I lørdags', 'Last Saturday'],
  ['Sidste weekend', 'Last weekend'],
  ['I søndags', 'Last Sunday'],
  ['For to dage siden', 'Two days ago'],
] as const

const PRESENT_TIMES = [
  ['I dag', 'Today'],
  ['Hver dag', 'Every day'],
  ['Om lørdagen', 'On Saturdays'],
  ['Tit', 'Often'],
] as const

const PEOPLE = [
  { da: 'jeg', en: 'I', third: false },
  { da: 'vi', en: 'we', third: false },
  { da: 'hun', en: 'she', third: true },
  { da: 'han', en: 'he', third: true },
  { da: 'de', en: 'they', third: false },
] as const

/**
 * "I går ___ jeg fodbold. (at spille)" → spillede, but "Hver dag ___ jeg fodbold." → spiller.
 * The time word decides the tense. Note the word order: the verb comes second.
 */
function tenseDrill(): GeneratedCloze {
  const verb = pick(VERBS)
  const [objDa, objEn] = pick(verb.objects)
  const who = pick(PEOPLE)
  const past = Math.random() < 0.6
  const [timeDa, timeEn] = past ? pick(PAST_TIMES) : pick(PRESENT_TIMES)
  const enVerb = past ? verb.enPast : who.third ? verb.en3 : verb.en
  return {
    text: `${timeDa} ___ ${who.da} ${objDa}.`,
    hint: `(at ${verb.inf})`,
    en: `${timeEn} ${who.en} ${enVerb} ${objEn}.`,
    answers: [past ? verb.past : verb.present],
  }
}

/** "Jeg kan godt lide at ___ i havet. (swim)" → svømme */
function likeDrill(): GeneratedCloze {
  const verb = pick(VERBS)
  const [objDa, objEn] = pick(verb.objects)
  return {
    text: `Jeg kan godt lide at ___ ${objDa}.`,
    hint: `(${verb.en})`,
    en: `I like to ${verb.en} ${objEn}.`,
    answers: [verb.inf],
  }
}

const SLOTS = [
  { da: 'Lørdag morgen', en: 'On Saturday morning', answers: ['lørdag morgen', 'om lørdagen', 'lørdag'] },
  { da: 'Om eftermiddagen', en: 'In the afternoon', answers: ['lørdag eftermiddag', 'om eftermiddagen'] },
  { da: 'Om aftenen', en: 'In the evening', answers: ['lørdag aften', 'om aftenen'] },
  { da: 'Søndag', en: 'On Sunday', answers: ['søndag', 'om søndagen', 'i søndags'] },
] as const

/** A weekend told in the past tense. The questions ask you to find the verbs and the details. */
function weekendStory(): Story {
  const draw = nameDrawer()
  const { say, da, en } = storyWriter()
  const sex = pick(['f', 'm'] as const)
  const N = draw(sex)
  const p = pronouns(sex)
  const friend = draw(pick(['f', 'm'] as const))
  // Sleeping in only fits the morning, so leave it out of the diary.
  const verbs = pickSome(VERBS.filter((v) => v.inf !== 'sove'), 4)
  const done = verbs.map((v, i) => ({ v, obj: pick(v.objects), slot: SLOTS[i] }))

  say(`${N} skriver i sin dagbog: Sidste weekend var rigtig dejlig.`, `${N} writes in ${p.enHis} diary: Last weekend was really lovely.`)
  done.forEach(({ v, obj: [objDa, objEn], slot }, i) => {
    if (i === 0) {
      say(`${slot.da} ${v.past} jeg ${objDa} sammen med ${friend}.`, `${slot.en} I ${v.enPast} ${objEn} with ${friend}.`)
    } else if (i === 1) {
      say(`${slot.da} ${v.past} vi ${objDa}.`, `${slot.en} we ${v.enPast} ${objEn}.`)
    } else {
      say(`${slot.da} ${v.past} jeg ${objDa}.`, `${slot.en} I ${v.enPast} ${objEn}.`)
    }
  })
  say('Det var en god weekend!', 'It was a good weekend!')

  const questions: StoryQuestion[] = [
    ...done.map(({ v }) => ({
      q: `Find verbet i teksten: Hvad er datid af "at ${v.inf}"?`,
      answers: [v.past],
      en: `Find the verb in the text: what is the past tense of "at ${v.inf}"?`,
    })),
    ...done.map(({ v, obj, slot }) => ({
      q: `Hvornår ${v.past} ${N} ${obj[0]}?`,
      answers: [...slot.answers],
      full: sentences(`{${N}|${p.Sub}} ${v.past} ${obj[0]} ${oneOf(slot.answers)}.`, `${oneOf(slot.answers)} ${v.past} {${p.sub}|${N}} ${obj[0]}.`, `Det gjorde {${p.sub}|${N}} ${oneOf(slot.answers)}.`),
      en: `When did ${N} ${v.en} ${obj[1]}?`,
    })),
    {
      q: `Hvem var ${N} sammen med lørdag morgen?`,
      answers: [friend, `med ${friend}`, `sammen med ${friend}`, `${genitive(N)} ven ${friend}`],
      full: sentences(`{${N}|${p.Sub}} var sammen med ${friend}{| lørdag morgen}.`),
      en: `Who was ${N} with on Saturday morning?`,
    },
    {
      q: `Hvad lavede ${N} søndag?`,
      answers: [
        `${done[3].v.past} ${done[3].obj[0]}`,
        `${p.sub} ${done[3].v.past} ${done[3].obj[0]}`,
        `${done[3].v.past}`,
      ],
      full: sentences(`{${N}|${p.Sub}} ${done[3].v.past} ${done[3].obj[0]}{| søndag| om søndagen| i søndags}.`, `{Søndag|Om søndagen|I søndags} ${done[3].v.past} {${p.sub}|${N}} ${done[3].obj[0]}.`),
      en: `What did ${N} do on Sunday?`,
    },
  ]
  return { da, en, questions }
}

export const fritid: UnitContent = {
  drills: [tenseDrill, tenseDrill, tenseDrill, likeDrill],
  story: weekendStory,
}
