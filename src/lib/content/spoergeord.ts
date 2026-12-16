// Spørgeord: which question word fits the answer, hvilken/hvilket/hvilke, hvor + adjective,
// hen/henne/fra, asking a whole question yourself, and a story asked about with all hv-words.

import { acceptedDanishNumbers, numberToDanish } from '../numbers'
import { CITIES, genitive, NAMES, nameDrawer, pick, randomInt } from '../random'
import { oneOf, sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type StoryQuestion, type UnitContent } from './types'

const anyName = () => pick([...NAMES.f, ...NAMES.m])

const HOURS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
const WEEKDAYS = [
  { da: 'mandag', en: 'Monday' },
  { da: 'onsdag', en: 'Wednesday' },
  { da: 'fredag', en: 'Friday' },
  { da: 'lørdag', en: 'Saturday' },
] as const
const MONTHS = [
  { da: 'januar', en: 'January' },
  { da: 'marts', en: 'March' },
  { da: 'maj', en: 'May' },
  { da: 'juni', en: 'June' },
  { da: 'august', en: 'August' },
  { da: 'oktober', en: 'October' },
] as const
const COUNTRIES = [
  { da: 'Polen', en: 'Poland' },
  { da: 'Tyskland', en: 'Germany' },
  { da: 'Spanien', en: 'Spain' },
  { da: 'Italien', en: 'Italy' },
  { da: 'Japan', en: 'Japan' },
  { da: 'Frankrig', en: 'France' },
] as const

/** "___ bor Ida? – I Odense." The answer tells which question word is missing. */
function answerDrill(): GeneratedCloze {
  const name = anyName()
  const city = pick(CITIES)
  const hour = pick(HOURS)
  const day = pick(WEEKDAYS)
  const month = pick(MONTHS)
  // First the word, then a sentence for it, so every question word comes up equally often.
  const [answers, sentences] = pick<[string[], { text: string; en: string; also?: string[] }[]]>([
    [
      ['Hvad'],
      [
        { text: `___ hedder din nabo? – ${name}.`, en: `What is your neighbour called? – ${name}.` },
        { text: '___ laver du i aften? – Jeg ser en film.', en: 'What are you doing tonight? – I am watching a film.' },
        { text: '___ vil du drikke? – En kop te, tak.', en: 'What would you like to drink? – A cup of tea, please.' },
      ],
    ],
    [
      ['Hvem'],
      [
        { text: `___ er det? – Det er min kollega, ${name}.`, en: `Who is that? – That is my colleague, ${name}.` },
        { text: `___ har lavet maden? – Det har ${name}.`, en: `Who made the food? – ${name} did.` },
        { text: `___ skal du mødes med? – Med ${name}.`, en: `Who are you meeting? – ${name}.` },
      ],
    ],
    [
      ['Hvor'],
      [
        { text: `___ bor ${name}? – I ${city}.`, en: `Where does ${name} live? – In ${city}.` },
        { text: `___ er ${name}? – På arbejde.`, en: `Where is ${name}? – At work.` },
        { text: '___ ligger hotellet? – Ved stationen.', en: 'Where is the hotel? – By the station.' },
      ],
    ],
    [
      ['Hvornår'],
      [
        { text: `___ kommer bussen? – Klokken ${numberToDanish(hour)}.`, en: `When does the bus come? – At ${hour} o'clock.`, also: ['Hvad tid'] },
        { text: `___ kommer ${name}? – På ${day.da}.`, en: `When is ${name} coming? – On ${day.en}.`, also: ['Hvilken dag', 'Hvad dag'] },
        { text: `___ har ${name} fødselsdag? – I ${month.da}.`, en: `When is ${genitive(name)} birthday? – In ${month.en}.` },
      ],
    ],
    [
      ['Hvorfor'],
      [
        { text: '___ lærer du dansk? – Fordi jeg bor i Danmark.', en: 'Why are you learning Danish? – Because I live in Denmark.' },
        { text: `___ er ${name} hjemme i dag? – Fordi det er ${pick(['lørdag', 'søndag'])}.`, en: `Why is ${name} at home today? – Because it is the weekend.` },
        { text: '___ går du allerede? – Fordi jeg er træt.', en: 'Why are you leaving already? – Because I am tired.' },
      ],
    ],
    [
      ['Hvordan'],
      [
        { text: `___ kommer ${name} på arbejde? – På cykel.`, en: `How does ${name} get to work? – By bike.` },
        { text: '___ går det? – Det går godt, tak.', en: 'How are you? – I am fine, thanks.' },
        { text: `___ er vejret i ${city}? – Det er koldt.`, en: `What is the weather like in ${city}? – It is cold.` },
      ],
    ],
    [
      ['Hvis'],
      [
        { text: `___ jakke er det? – Det er ${genitive(name)}.`, en: `Whose jacket is it? – It is ${name}'s.` },
        { text: `___ nøgler er det? – Det er ${genitive(name)}.`, en: `Whose keys are they? – They are ${name}'s.` },
        { text: '___ kaffe er det her? – Det er min.', en: 'Whose coffee is this? – It is mine.' },
      ],
    ],
  ])
  const s = pick(sentences)
  return { text: s.text, hint: '', en: s.en, answers: [...answers, ...(s.also ?? [])] }
}

type Which = 'hvilken' | 'hvilket' | 'hvilke'

const CHOICES: Record<Which, { also: string; why: string; items: { text: string; en: string }[] }> = {
  hvilken: {
    also: 'hvad for en',
    why: 'en-word: hvilken',
    items: [
      { text: '___ bus tager du? – Linje 5.', en: 'Which bus do you take? – Line 5.' },
      { text: '___ farve kan du bedst lide? – Blå.', en: 'Which colour do you like best? – Blue.' },
      { text: '___ jakke vil du have? – Den sorte.', en: 'Which jacket do you want? – The black one.' },
      { text: '___ etage bor I på? – Den øverste.', en: 'Which floor do you live on? – The top one.' },
    ],
  },
  hvilket: {
    also: 'hvad for et',
    why: 'et-word: hvilket',
    items: [
      { text: '___ tog tager du? – Det næste.', en: 'Which train are you taking? – The next one.' },
      { text: '___ hus bor de i? – Det gule.', en: 'Which house do they live in? – The yellow one.' },
      { text: '___ land kommer hun fra? – Fra Italien.', en: 'Which country is she from? – Italy.' },
      { text: '___ værelse er dit? – Det lille.', en: 'Which room is yours? – The small one.' },
    ],
  },
  hvilke: {
    also: 'hvad for nogle',
    why: 'plural: hvilke',
    items: [
      { text: '___ sprog taler du? – Dansk og engelsk.', en: 'Which languages do you speak? – Danish and English.' },
      { text: '___ dage arbejder du? – Mandag og tirsdag.', en: 'Which days do you work? – Monday and Tuesday.' },
      { text: '___ sko vil du have? – De brune.', en: 'Which shoes do you want? – The brown ones.' },
      { text: '___ bøger har du læst? – De to nye.', en: 'Which books have you read? – The two new ones.' },
    ],
  },
}

/** "___ tog tager du?" → Hvilket: en-word, et-word or plural? */
function whichDrill(): GeneratedCloze {
  const word = pick<Which>(['hvilken', 'hvilket', 'hvilke'])
  const { also, why, items } = CHOICES[word]
  const s = pick(items)
  return { text: s.text, hint: '(which)', en: `${s.en} Rule: ${why}.`, answers: [word, also] }
}

/** "___ søskende har du? – To." → Hvor mange */
function howDrill(): GeneratedCloze {
  const n = randomInt(2, 9)
  const da = numberToDanish(n)
  const name = anyName()
  const [hint, answers, text, en] = pick<[string, string[], string, string]>([
    ['how many', ['Hvor mange'], `___ søskende har ${name}? – ${n === 2 ? 'To' : 'Tre'}.`, `How many siblings does ${name} have? – ${n === 2 ? 'Two' : 'Three'}.`],
    ['how many', ['Hvor mange'], `___ kopper skal vi bruge? – Vi skal bruge ${da}.`, `How many cups do we need? – We need ${n}.`],
    ['how much', ['Hvor meget'], `___ mælk skal vi købe? – ${n > 5 ? 'En' : 'To'} liter.`, `How much milk shall we buy? – ${n > 5 ? 'One litre' : 'Two litres'}.`],
    ['how much', ['Hvor meget', 'Hvad'], `___ koster billetten? – ${n * 12} kroner.`, `How much is the ticket? – ${n * 12} kroner.`],
    ['how old', ['Hvor gammel'], `___ er din datter? – Hun er ${da} år.`, `How old is your daughter? – She is ${n}.`],
    ['how old', ['Hvor gammelt'], `___ er huset? – Det er ${n * 10} år gammelt.`, `How old is the house? – It is ${n * 10} years old. (et hus → gammelt)`],
    ['how long', ['Hvor længe', 'Hvor lang tid', 'I hvor lang tid'], `___ har du boet i Danmark? – I ${da} år.`, `How long have you lived in Denmark? – For ${n} years.`],
    ['how long', ['Hvor længe', 'Hvor lang tid'], '___ varer filmen? – To timer.', 'How long is the film? – Two hours.'],
    ['how often', ['Hvor ofte', 'Hvor tit'], `___ træner ${name}? – ${n > 5 ? 'Hver dag' : 'To gange om ugen'}.`, `How often does ${name} work out? – ${n > 5 ? 'Every day' : 'Twice a week'}.`],
    ['how far', ['Hvor langt'], `___ er der til stationen? – ${n} kilometer.`, `How far is it to the station? – ${n} kilometres.`],
    ['how big', ['Hvor stor'], `___ er lejligheden? – ${n * 10 + 30} kvadratmeter.`, `How big is the flat? – ${n * 10 + 30} square metres.`],
  ])
  return { text, hint: `(${hint})`, en, answers }
}

/** The small word at the end: Hvor skal du hen? Hvor er du henne? Hvor kommer du fra? */
function directionDrill(): GeneratedCloze {
  const name = anyName()
  const country = pick(COUNTRIES)
  return pick([
    { text: `Hvor skal du ___ i aften? – Jeg skal hjem til ${name}.`, en: `Where are you going tonight? – To ${name}'s.`, answers: ['hen'] },
    { text: 'Hvor går du ___? – Jeg går ned i kiosken.', en: 'Where are you going? – Down to the kiosk.', answers: ['hen'] },
    { text: `Hvor er ${name} ___? – I køkkenet.`, en: `Where is ${name}? – In the kitchen.`, answers: ['henne'] },
    { text: 'Hvor er du ___? – Jeg står ved stationen.', en: 'Where are you? – I am standing by the station.', answers: ['henne'] },
    { text: `Hvor kommer ${name} ___? – Fra ${country.da}.`, en: `Where is ${name} from? – From ${country.en}.`, answers: ['fra'] },
  ].map((d) => ({ ...d, hint: '(hen, henne or fra?)' })))
}

/** "Du vil vide, hvor Ida bor. Spørg hende!" → Hvor bor du? Trains the word order of questions. */
function askQuestion(): StoryQuestion {
  const name = anyName()
  const [word, rest, question, en] = pick<[string, string, string, string]>([
    ['hvor', 'bor', 'Hvor bor du?', `where ${name} lives`],
    ['hvor', 'kommer fra', 'Hvor kommer du fra?', `where ${name} comes from`],
    ['hvad', 'laver i weekenden', 'Hvad laver du i weekenden?', `what ${name} is doing at the weekend`],
    ['hvornår', 'kommer hjem', 'Hvornår kommer du hjem?', `when ${name} is coming home`],
    ['hvornår', 'har fødselsdag', 'Hvornår har du fødselsdag?', `when ${genitive(name)} birthday is`],
    ['hvorfor', 'lærer dansk', 'Hvorfor lærer du dansk?', `why ${name} is learning Danish`],
    ['hvordan', 'kommer på arbejde', 'Hvordan kommer du på arbejde?', `how ${name} gets to work`],
    ['hvor gammel', 'er', 'Hvor gammel er du?', `how old ${name} is`],
    ['hvor mange søskende', 'har', 'Hvor mange søskende har du?', `how many siblings ${name} has`],
    ['hvor længe', 'har boet i Danmark', 'Hvor længe har du boet i Danmark?', `how long ${name} has lived in Denmark`],
    ['hvilken bus', 'tager', 'Hvilken bus tager du?', `which bus ${name} takes`],
    ['hvem', 'bor sammen med', 'Hvem bor du sammen med?', `who ${name} lives with`],
  ])
  return {
    q: `Du vil vide, ${word} ${name} ${rest}. Hvad spørger du ${name} om? Skriv spørgsmålet med "du".`,
    answers: [question],
    en: `You want to know ${en}. What do you ask ${name}? Write the question with "du".`,
    almost: { answers: [`${word} du ${rest}`], hint: 'In a question the verb comes before the subject.' },
  }
}

const WORKPLACES = [
  { da: 'et hotel', en: 'a hotel' },
  { da: 'et hospital', en: 'a hospital' },
  { da: 'en skole', en: 'a school' },
  { da: 'et museum', en: 'a museum' },
] as const

/** Someone new in town. The questions use every question word; some need a bit of working out. */
function newInTownStory(): Story {
  const draw = nameDrawer()
  const a = draw('f')
  const b = draw(pick(['f', 'm'] as const))
  const country = pick(COUNTRIES)
  const city = pick(CITIES)
  const month = pick(MONTHS)
  const work = pick(WORKPLACES)
  const age = randomInt(24, 39)
  const minutes = pick([10, 15, 20])
  const days = pick([
    ['mandag', 'onsdag', 'Monday', 'Wednesday'],
    ['tirsdag', 'torsdag', 'Tuesday', 'Thursday'],
  ] as const)

  const { da, en, say } = storyWriter()
  say(`${a} er ${numberToDanish(age)} år og kommer fra ${country.da}.`, `${a} is ${age} and comes from ${country.en}.`)
  say(
    `Hun flyttede til ${city} i ${month.da}, fordi hun fik arbejde på ${work.da}.`,
    `She moved to ${city} in ${month.en} because she got a job at ${work.en}.`,
  )
  say(
    `Hun cykler på arbejde hver dag, og det tager ${numberToDanish(minutes)} minutter hver vej.`,
    `She cycles to work every day, and it takes ${minutes} minutes each way.`,
  )
  say(`Hver ${days[0]} og ${days[1]} går hun til dansk sammen med ${b}.`, `Every ${days[2]} and ${days[3]} she goes to Danish class with ${b}.`)
  say(
    `I dag er ${genitive(a)} cykel i stykker, så hun låner ${genitive(b)} cykel.`,
    `Today ${a}'s bike is broken, so she is borrowing ${b}'s bike.`,
  )

  const total = acceptedDanishNumbers(minutes * 2)
  const questions: StoryQuestion[] = [
    { q: `Hvor kommer ${a} fra?`, answers: [country.da, `fra ${country.da}`, `hun kommer fra ${country.da}`], full: sentences(`{${a}|Hun} {kommer|er} fra ${country.da}.`), en: `Where is ${a} from?` },
    {
      q: `Hvor gammel er ${a}?`,
      answers: acceptedDanishNumbers(age).flatMap((n) => [n, `${n} år`, `hun er ${n}`, `hun er ${n} år`, `${n} år gammel`]),
      full: sentences(`{${a}|Hun} er ${oneOf(acceptedDanishNumbers(age))}{ år| år gammel|}.`),
      en: `How old is ${a}?`,
    },
    { q: `Hvornår flyttede ${a} til ${city}?`, answers: [`i ${month.da}`, month.da, `hun flyttede i ${month.da}`], full: sentences(`{${a}|Hun} flyttede {|dertil |til ${city} }i ${month.da}.`, `{${a}|Hun} flyttede i ${month.da} til ${city}.`), en: `When did ${a} move to ${city}?` },
    {
      q: `Hvorfor flyttede ${a} til ${city}?`,
      answers: ['fordi hun fik', 'hun fik'].flatMap((s) => [`${s} arbejde`, `${s} et arbejde`, `${s} arbejde på ${work.da}`, `${s} et arbejde på ${work.da}`, `${s} job`, `${s} et job`]),
      full: sentences(`{Fordi |}{hun|${a}} fik {|et }{arbejde|job}{| på ${work.da}}.`, `{Hun|${a}} flyttede {|dertil|til ${city}}, fordi hun fik {|et }{arbejde|job}{| på ${work.da}}.`),
      en: `Why did ${a} move to ${city}?`,
      almost: { answers: ['arbejde', 'på grund af arbejde'], hint: 'Try a whole reason: Fordi hun fik …' },
    },
    {
      q: `Hvordan kommer ${a} på arbejde?`,
      answers: ['på cykel', 'hun cykler', 'cykler', 'på sin cykel', 'hun cykler på arbejde', 'hun kommer på cykel', 'med cykel'],
      full: sentences(`{Hun|${a}} cykler{| på arbejde| til arbejde}.`, `{Hun|${a}} {kommer|tager} {|på arbejde }på {|sin }cykel{| på arbejde}.`, `{Hun|${a}} tager cyklen{| på arbejde}.`),
      en: `How does ${a} get to work?`,
    },
    {
      q: `Hvor mange minutter cykler ${a} i alt til og fra arbejde på en dag?`,
      answers: total.flatMap((n) => [n, `${n} minutter`]),
      full: sentences(`{Hun|${a}} cykler {|i alt }${oneOf(total)} minutter{| i alt}{| om dagen| på en dag| hver dag}.`),
      en: `How many minutes does ${a} cycle to and from work in a day altogether?`,
      almost: { answers: acceptedDanishNumbers(minutes).flatMap((n) => [n, `${n} minutter`]), hint: 'That is only one way.' },
    },
    { q: `Hvor mange gange om ugen går ${a} til dansk?`, answers: ['to', 'to gange', 'to gange om ugen'], full: sentences(`{Hun|${a}} går til dansk to gange{ om ugen|}.`), en: `How many times a week does ${a} go to Danish class?` },
    { q: `Hvem går ${a} til dansk med?`, answers: [b, `med ${b}`, `sammen med ${b}`], full: sentences(`{Hun|${a}} går {til dansk |}{|sammen }med ${b}.`), en: `Who does ${a} go to Danish class with?` },
    {
      q: `Hvis cykel kører ${a} på i dag?`,
      answers: [genitive(b), `${genitive(b)} cykel`, `på ${genitive(b)} cykel`],
      full: sentences(`{Hun|${a}} {kører på|cykler på|låner|bruger} ${genitive(b)} cykel{| i dag}.`, `Det er ${genitive(b)}{| cykel}.`),
      en: `Whose bike is ${a} riding today?`,
      almost: { answers: [b], hint: `Whose? Then the name gets an ending: ${genitive(b)}.` },
    },
  ]
  return { da, en, questions }
}

export const spoergeord: UnitContent = {
  drills: [answerDrill, answerDrill, answerDrill, whichDrill, whichDrill, howDrill, howDrill, directionDrill],
  questions: [askQuestion],
  story: newInTownStory,
}
