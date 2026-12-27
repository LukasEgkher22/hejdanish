// Generated drills, word banks and stories for the "Danish to Go 4" units (dtg4-p1 … dtg4-p6), level B1.
// The topics and grammar follow the book's chapters; every sentence, text and story is written for this app.

import { acceptedDanishNumbers, numberToDanish } from '../numbers'
import { cap, genitive, nameDrawer, pick, pronouns, randomInt, type Sex } from '../random'
import { wordBank } from '../wordBank'
import { sentences } from './sentences'
import { storyWriter, type GeneratedCloze, type Story, type UnitContent } from './types'

/** The answers for a number written in words or digits. */
function num(n: number): string[] {
  return [...acceptedDanishNumbers(n), String(n)]
}

// ---------- K1: der/som/hvor, present or past, adjectives, expressions about the future ----------

/** Invented app names, so no real product is described. */
const APPS = ['Vejrven', 'Madredder', 'Bilbuddy', 'Strømspion', 'Pengepung', 'Huskemig', 'Løbelogen', 'Rejsestart', 'Tilbudsjæger'] as const

const REL_HVOR = [
  { da: 'man kan låne en delebil', en: 'you can borrow a shared car' },
  { da: 'man kan købe overskudsmad billigt', en: 'you can buy surplus food cheaply' },
  { da: 'man kan følge sit strømforbrug', en: 'you can follow your electricity consumption' },
  { da: 'man kan finde tilbud på dagligvarer', en: 'you can find offers on groceries' },
  { da: 'man kan bestille tid hos lægen', en: 'you can book an appointment with the doctor' },
] as const

const REL_SUBJECT = [
  { da: 'viser dagens vejr', en: 'shows today’s weather' },
  { da: 'advarer om fartkontrol', en: 'warns about speed checks' },
  { da: 'minder dig om fødselsdage', en: 'reminds you of birthdays' },
  { da: 'måler, hvor langt du løber', en: 'measures how far you run' },
  { da: 'giver overblik over din økonomi', en: 'gives an overview of your finances' },
] as const

const REL_OBJECT = [
  { da: 'næsten alle mine venner bruger', en: 'nearly all my friends use' },
  { da: 'jeg ikke kan undvære', en: 'I can’t do without' },
  { da: 'min bank anbefaler', en: 'my bank recommends' },
  { da: 'de fleste danskere har installeret', en: 'most Danes have installed' },
] as const

/** der / som (subject), som (object) or hvor (a place or situation). */
function derSomHvorDrill(): GeneratedCloze {
  const app = pick(APPS)
  switch (randomInt(0, 2)) {
    case 0: {
      const c = pick(REL_HVOR)
      return { text: `"${app}" er en app, ___ ${c.da}.`, hint: '(der / som / hvor)', en: `"${app}" is an app where ${c.en}.`, answers: ['hvor'] }
    }
    case 1: {
      const c = pick(REL_SUBJECT)
      return { text: `"${app}" er en app, ___ ${c.da}.`, hint: '(der / som / hvor)', en: `"${app}" is an app that ${c.en}.`, answers: ['der', 'som'] }
    }
    default: {
      const c = pick(REL_OBJECT)
      return { text: `"${app}" er en app, ___ ${c.da}.`, hint: '(der / som / hvor)', en: `"${app}" is an app ${c.en}.`, answers: ['som'] }
    }
  }
}

const VERBS_TENSE = [
  { base: 'betale', pres: 'betaler', past: 'betalte', rest: 'med kontanter', enPres: 'pay', enPast: 'paid', obj: 'cash' },
  { base: 'hæve', pres: 'hæver', past: 'hævede', rest: 'penge i en hæveautomat', enPres: 'withdraw', enPast: 'withdrew', obj: 'money from a cash machine' },
  { base: 'købe', pres: 'køber', past: 'købte', rest: 'togbilletter på stationen', enPres: 'buy', enPast: 'bought', obj: 'train tickets at the station' },
  { base: 'finde', pres: 'finder', past: 'fandt', rest: 'vej med et papirkort', enPres: 'find', enPast: 'found', obj: 'their way with a paper map' },
  { base: 'sende', pres: 'sender', past: 'sendte', rest: 'breve med posten', enPres: 'send', enPast: 'sent', obj: 'letters by post' },
  { base: 'låne', pres: 'låner', past: 'lånte', rest: 'cd’er af hinanden', enPres: 'borrow', enPast: 'borrowed', obj: 'CDs from each other' },
  { base: 'skrive', pres: 'skriver', past: 'skrev', rest: 'lange e-mails', enPres: 'write', enPast: 'wrote', obj: 'long emails' },
  { base: 'se', pres: 'ser', past: 'så', rest: 'film på dvd', enPres: 'watch', enPast: 'watched', obj: 'films on DVD' },
  { base: 'gå', pres: 'går', past: 'gik', rest: 'ned i banken', enPres: 'go', enPast: 'went', obj: 'down to the bank' },
] as const

const PAST_TIMES = [
  { da: 'For tyve år siden', en: 'Twenty years ago' },
  { da: 'Da jeg var barn', en: 'When I was a child' },
  { da: 'I 1990’erne', en: 'In the 1990s' },
  { da: 'Dengang', en: 'Back then' },
] as const

const NOW_TIMES = [
  { da: 'Nu om dage', en: 'Nowadays' },
  { da: 'I dag', en: 'Today' },
  { da: 'Stadig', en: 'Still' },
] as const

/** Present or past, decided by the time words. */
function tenseDrill(): GeneratedCloze {
  const v = pick(VERBS_TENSE)
  if (randomInt(0, 1) === 0) {
    const t = pick(PAST_TIMES)
    const start = t.da === 'Da jeg var barn' ? `${t.da}, ___ man` : `${t.da} ___ man`
    return { text: `${start} ${v.rest}.`, hint: `(${v.base})`, en: `${t.en}, people ${v.enPast} ${v.obj}.`, answers: [v.past] }
  }
  const t = pick(NOW_TIMES)
  if (t.da === 'Stadig') {
    return { text: `Min farfar ___ stadig ${v.rest}.`, hint: `(${v.base})`, en: `My grandfather still ${v.enPres === 'go' ? 'goes' : `${v.enPres}s`} ${v.obj}.`.replace('their way', 'his way'), answers: [v.pres] }
  }
  return { text: `${t.da} ___ kun få ${v.rest}.`, hint: `(${v.base})`, en: `${t.en}, only a few people ${v.enPres} ${v.obj}.`, answers: [v.pres] }
}

interface Adj {
  base: string
  t: string
  e: string
  en: string
}

const ADJ_B1: Adj[] = [
  { base: 'praktisk', t: 'praktisk', e: 'praktiske', en: 'practical' },
  { base: 'avanceret', t: 'avanceret', e: 'avancerede', en: 'advanced' },
  { base: 'moderne', t: 'moderne', e: 'moderne', en: 'modern' },
  { base: 'gammel', t: 'gammelt', e: 'gamle', en: 'old' },
  { base: 'lækker', t: 'lækkert', e: 'lækre', en: 'lovely' },
  { base: 'brugervenlig', t: 'brugervenligt', e: 'brugervenlige', en: 'user-friendly' },
  { base: 'pålidelig', t: 'pålideligt', e: 'pålidelige', en: 'reliable' },
  { base: 'smart', t: 'smart', e: 'smarte', en: 'smart' },
  { base: 'digital', t: 'digitalt', e: 'digitale', en: 'digital' },
  { base: 'enkel', t: 'enkelt', e: 'enkle', en: 'simple' },
  { base: 'dyr', t: 'dyrt', e: 'dyre', en: 'expensive' },
  { base: 'ny', t: 'nyt', e: 'nye', en: 'new' },
]

const TECH_NOUNS = [
  { sg: 'app', pl: 'apps', g: 'en', en: 'app', enPl: 'apps' },
  { sg: 'computer', pl: 'computere', g: 'en', en: 'computer', enPl: 'computers' },
  { sg: 'løsning', pl: 'løsninger', g: 'en', en: 'solution', enPl: 'solutions' },
  { sg: 'program', pl: 'programmer', g: 'et', en: 'programme', enPl: 'programmes' },
  { sg: 'system', pl: 'systemer', g: 'et', en: 'system', enPl: 'systems' },
  { sg: 'ur', pl: 'ure', g: 'et', en: 'watch', enPl: 'watches' },
] as const

/** Adjectives in all forms, with the irregular ones from the chapter. */
function adjectiveDrill(): GeneratedCloze {
  const a = pick(ADJ_B1)
  const n = pick(TECH_NOUNS)
  const et = n.g === 'et'
  const name = pick(['Peters', 'Mettes', 'min chefs', 'vores'])
  const nameEn: Record<string, string> = { Peters: 'Peter’s', Mettes: 'Mette’s', 'min chefs': 'my boss’s', vores: 'our' }
  switch (randomInt(0, 3)) {
    case 0:
      return { text: `Vi har fået ${n.g} ___ ${n.sg} på arbejdet.`, hint: `(${a.base})`, en: `We have got ${/^[aeio]/.test(a.en) ? 'an' : 'a'} ${a.en} ${n.en} at work.`, answers: [et ? a.t : a.base] }
    case 1:
      return { text: `Har du prøvet de ___ ${n.pl}?`, hint: `(${a.base})`, en: `Have you tried the ${a.en} ${n.enPl}?`, answers: [a.e] }
    case 2:
      return { text: `${cap(name)} ___ ${n.sg} virker ikke.`, hint: `(${a.base})`, en: `${cap(nameEn[name])} ${a.en} ${n.en} doesn’t work.`, answers: [a.e] }
    default:
      return { text: `${et ? 'Systemet' : 'Løsningen'} er ret ___.`, hint: `(${a.base})`, en: `The ${et ? 'system' : 'solution'} is rather ${a.en}.`, answers: [et ? a.t : a.base] }
  }
}

const REL_ORDER = [
  { adv: 'ikke', verb: 'koster', base: 'koste', rest: 'noget', en: 'doesn’t cost anything' },
  { adv: 'altid', verb: 'virker', base: 'virke', rest: 'uden internet', en: 'always works without internet' },
  { adv: 'også', verb: 'viser', base: 'vise', rest: 'dit strømforbrug', en: 'also shows your electricity consumption' },
  { adv: 'aldrig', verb: 'går', base: 'gå', rest: 'ned', en: 'never crashes' },
  { adv: 'kun', verb: 'bruger', base: 'bruge', rest: 'lidt strøm', en: 'only uses a little power' },
] as const

/** Word order in a relative clause: der – ikke – verb. */
function relativeOrderDrill(): GeneratedCloze {
  const r = pick(REL_ORDER)
  const app = pick(APPS)
  return { text: `"${app}" er en app, der ___ ${r.rest}.`, hint: `(${r.adv} / ${r.base})`, en: `"${app}" is an app that ${r.en}.`, answers: [`${r.adv} ${r.verb}`] }
}

const FUTURE_EXPR = [
  { text: 'Jeg er bekymret ___, at robotter tager mit job.', a: ['for'], en: 'I am worried that robots will take my job.' },
  { text: 'Hun ser frem ___ at få en selvkørende bil.', a: ['til'], en: 'She is looking forward to getting a self-driving car.' },
  { text: 'Jeg er spændt ___, om den nye app virker.', a: ['på'], en: 'I am curious whether the new app works.' },
  { text: 'Han tvivler ___, at AI kan blive lige så kreativ som mennesker.', a: ['på'], en: 'He doubts that AI can become as creative as humans.' },
  { text: 'Vi er i tvivl ___, om vi skal købe et smartwatch.', a: ['om'], en: 'We are unsure whether we should buy a smartwatch.' },
  { text: 'De glæder sig ___ at flytte ind i et smart home.', a: ['til'], en: 'They are looking forward to moving into a smart home.' },
  { text: 'Mange ældre er bange ___ at blive ensomme.', a: ['for'], en: 'Many elderly people are afraid of becoming lonely.' },
  { text: 'Er du sikker ___, at det ikke er snyd?', a: ['på'], en: 'Are you sure that it isn’t cheating?' },
  { text: 'Man skal ikke stole blindt ___ alt, hvad en maskine siger.', a: ['på'], en: 'You shouldn’t trust blindly everything a machine says.' },
  { text: 'Appen hjælper mig med at holde øje ___ mit forbrug.', a: ['med'], en: 'The app helps me keep an eye on my consumption.' },
] as const

function expressionDrill(): GeneratedCloze {
  const e = pick(FUTURE_EXPR)
  return { text: e.text, hint: '(preposition)', en: e.en, answers: [...e.a] }
}

const K1_BANKS = [
  wordBank(
    1,
    'Apps i hverdagen',
    'Mange danskere har over 50 apps på deres mobil. Med en app kan man [[overføre]] penge til en ven, og med en anden kan man bestille mad, som bliver [[leveret]] direkte til døren. Nogle apps hjælper os med at holde [[øje]] med vores forbrug af strøm, mens andre giver et godt [[overblik]] over økonomien. En god app skal være [[brugervenlig]] og [[pålidelig]] – den må ikke gå ned, lige når man har brug for den. Mange siger, at deres kort-app er helt [[uundværlig]], fordi de aldrig mere behøver at spørge om [[vej]].',
    'Many Danes have over 50 apps on their phone. With one app you can transfer money to a friend, and with another you can order food that is delivered straight to the door. Some apps help us keep an eye on our electricity use, while others give a good overview of our finances. A good app has to be user-friendly and reliable – it must not crash just when you need it. Many say their map app is completely indispensable, because they never have to ask the way any more.',
  ),
  wordBank(
    1,
    'AI i klasseværelset',
    'Signe er lærer, og hun bruger [[kunstig intelligens]] næsten hver dag. Hun beder et AI-program om at [[rette]] stavefejl og om at foreslå nye [[opgaver]] til eleverne. "Det sparer mig for en masse [[forberedelse]]," siger hun. Men hun er også lidt [[bekymret]]: Hvis eleverne lader programmet skrive deres stile, er det [[snyd]], og så lærer de ingenting. Derfor taler hun med klassen om, hvad AI kan bruges til, og hvad det ikke kan [[erstatte]]. "Man skal ikke [[stole]] blindt på alt, hvad en maskine siger," mener hun.',
    'Signe is a teacher, and she uses artificial intelligence almost every day. She asks an AI programme to correct spelling mistakes and to suggest new tasks for the pupils. "It saves me a lot of preparation," she says. But she is also a little worried: if the pupils let the programme write their essays, it is cheating, and then they learn nothing. So she talks with the class about what AI can be used for, and what it can’t replace. "You shouldn’t trust blindly everything a machine says," she thinks.',
  ),
  wordBank(
    2,
    'Et smart hjem',
    'Da Jonas og Ida [[købte>købe]] huset i 2021, var det et helt almindeligt, [[gammelt>gammel]] hus. Siden har de [[installeret>installere]] sensorer i alle rum, og nu [[tænder>tænde]] lyset automatisk, når man går ind. Deres [[samlede>samlet]] energiforbrug er [[faldet>falde]] med en tredjedel, og de [[sparer>spare]] mange penge hvert år. "Det er både [[smartere>smart]] og [[billigere>billig]] end før," siger Ida.',
    'When Jonas and Ida bought the house in 2021, it was a perfectly ordinary old house. Since then they have installed sensors in every room, and now the light switches on automatically when you walk in. Their total energy consumption has fallen by a third, and they save a lot of money every year. "It is both smarter and cheaper than before," says Ida.',
    ['dyr', 'glemme'],
  ),
  wordBank(
    2,
    'Skærmbesøg hos farmor',
    'Sidste år [[fik>få]] min farmor et tilbud om skærmbesøg fra kommunen. I begyndelsen [[syntes>synes]] hun, det var mærkeligt at tale med hjemmeplejen gennem en skærm. Men nu er hun glad for sin [[nye>ny]] tablet. Hun [[behøver>behøve]] ikke vente på, at nogen kommer, og hun føler sig mere [[uafhængig>afhængig]]. Nogle af de [[ældre>gammel]] i hendes opgang er knap så begejstrede: De [[savner>savne]] den personlige kontakt og er bange for at blive [[ensomme>ensom]].',
    'Last year my grandmother got an offer of screen visits from the municipality. At first she thought it was strange to talk to home care through a screen. But now she is happy with her new tablet. She doesn’t have to wait for someone to come, and she feels more independent. Some of the older people in her stairwell are less enthusiastic: they miss the personal contact and are afraid of becoming lonely.',
    ['tryg'],
  ),
]

/** Three people and technology: AI at work, a student and a grandparent with screen visits. */
function techStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const sexA: Sex = pick(['f', 'm'])
  const sexB: Sex = pick(['f', 'm'])
  const sexC: Sex = sexA === 'f' ? 'm' : 'f'
  const pa = pronouns(sexA)
  const pb = pronouns(sexB)
  const pc = pronouns(sexC)
  const a = draw(sexA)
  const b = draw(sexB)
  const c = draw(sexC)
  // C is A's mother or father, so for A's child C is farmor/farfar (A is the father) or mormor/morfar.
  const parent = sexC === 'f' ? { da: 'mor', en: 'mother' } : { da: 'far', en: 'father' }
  const grand = `${sexA === 'm' ? 'far' : 'mor'}${sexC === 'f' ? 'mor' : 'far'}`
  const job = pick([
    { da: 'læge på et hospital', en: 'a doctor at a hospital', use: 'til at analysere røntgenbilleder', useEn: 'to analyse X-rays' },
    { da: 'lærer på en sprogskole', en: 'a teacher at a language school', use: 'til at rette stavefejl i kursisternes tekster', useEn: 'to correct spelling mistakes in the students’ texts' },
    { da: 'journalist', en: 'a journalist', use: 'til at skrive interviews ud', useEn: 'to transcribe interviews' },
  ])
  const now = 2026
  const since = now - randomInt(2, 5)
  const yearsAI = now - since
  const age = randomInt(72, 84)
  const minutes = pick([10, 15, 20])
  const visits = 5

  say(`${a} er ${job.da}. ${pa.Sub} har brugt kunstig intelligens på sit arbejde siden ${since}, mest ${job.use}.`, `${a} is ${job.en}. ${pa.En} has used artificial intelligence at work since ${since}, mostly ${job.useEn}.`)
  say(`"Det sparer mig for meget tid, men jeg tjekker altid resultatet," siger ${pa.sub}.`, `"It saves me a lot of time, but I always check the result," ${pa.en} says.`)
  const child = sexB === 'f' ? { da: 'datter', en: 'daughter' } : { da: 'søn', en: 'son' }
  say(`${cap(genitive(a))} ${child.da}, ${b}, går i gymnasiet. Sidste år lod ${pb.sub} et AI-program skrive en hel stil, og ${pb.his} lærer syntes, det var snyd.`, `${cap(genitive(a))} ${child.en}, ${b}, is at upper secondary school. Last year ${pb.en} let an AI programme write a whole essay, and ${pb.enHis} teacher thought it was cheating.`)
  say(`Nu bruger ${b} kun programmet til at forklare ord, ${pb.sub} ikke forstår.`, `Now ${b} only uses the programme to explain words ${pb.en} doesn’t understand.`)
  say(`${cap(genitive(a))} ${parent.da}, ${c}, er ${numberToDanish(age)} år og bor alene. Hver hverdag klokken halv ti får ${pc.sub} et skærmbesøg fra kommunen, som varer ${numberToDanish(minutes)} minutter.`, `${cap(genitive(a))} ${parent.en}, ${c}, is ${age} and lives alone. Every weekday at half past nine ${pc.en} gets a screen visit from the municipality that lasts ${minutes} minutes.`)
  say(`${c}: Det er dejligt, at jeg ikke skal vente på, at nogen kommer. Så kan jeg selv planlægge min dag.`, `${c}: It is lovely that I don’t have to wait for someone to come. Then I can plan my day myself.`)
  say(`${a}: Men savner du ikke at se et menneske?`, `${a}: But don’t you miss seeing a person?`)
  say(`${c}: Nej, jeg ser jo jer hver søndag!`, `${c}: No, I see you every Sunday!`)

  const total = minutes * visits
  return {
    da,
    en,
    questions: [
      {
        q: `Hvor længe har ${a} brugt kunstig intelligens på arbejdet?`,
        answers: [...num(yearsAI), `${yearsAI} år`, `${numberToDanish(yearsAI)} år`, `i ${numberToDanish(yearsAI)} år`, `siden ${since}`],
        full: sentences(
          `{${a}|${pa.Sub}} har brugt {det|kunstig intelligens|AI} {|på arbejdet }i ${numberToDanish(yearsAI)} år.`,
          `{${a}|${pa.Sub}} har brugt {det|kunstig intelligens|AI} {|på arbejdet }siden ${since}.`,
          `I ${numberToDanish(yearsAI)} år.`,
          `Siden ${since}.`,
        ),
        en: `How long has ${a} used artificial intelligence at work?`,
      },
      {
        q: `Hvem syntes, at ${b} snød?`,
        answers: [`${pb.his} lærer`, 'læreren', `det gjorde ${pb.his} lærer`],
        full: sentences(`{Det gjorde ${pb.his} lærer|${cap(pb.his)} lærer syntes, det var snyd}.`, `${cap(pb.his)} lærer {syntes det|gjorde}.`, `Læreren syntes, det var snyd.`),
        almost: { answers: [a, `${genitive(b)} mor`, `${genitive(b)} far`], hint: 'Read again: who thought the essay was cheating?' },
        en: `Who thought that ${b} cheated?`,
      },
      {
        q: `Hvad bruger ${b} programmet til nu?`,
        answers: ['til at forklare ord', 'at forklare ord', `til at forklare ord, ${pb.sub} ikke forstår`, 'forklare ord'],
        full: sentences(
          `{${b}|${pb.Sub}} bruger {kun programmet|programmet kun|det kun|det|programmet} til at forklare ord{|, ${pb.sub} ikke forstår}.`,
          `Til at forklare ord{|, ${pb.sub} ikke forstår}.`,
        ),
        almost: { answers: [`til at forklare ord, ${pb.sub} forstår ikke`], hint: `Relative clause: ord, ${pb.sub} ikke forstår – ikke before the verb.` },
        en: `What does ${b} use the programme for now?`,
      },
      {
        q: `Hvor mange minutter skærmbesøg får ${c} på en uge?`,
        answers: [...num(total), `${total} minutter`, `${numberToDanish(total)} minutter`],
        full: sentences(`{${c}|${pc.Sub}} får ${numberToDanish(total)} minutter{| skærmbesøg} {på en uge|om ugen|hver uge}.`, `${cap(numberToDanish(total))} minutter{| om ugen| på en uge}.`),
        almost: { answers: [...num(minutes * 7), `${minutes * 7} minutter`], hint: 'Only on weekdays (hverdage): Monday to Friday.' },
        en: `How many minutes of screen visits does ${c} get in a week?`,
      },
      {
        q: `Hvorfor er ${c} glad for skærmbesøgene?`,
        answers: [`${pc.sub} skal ikke vente`, `fordi ${pc.sub} ikke skal vente`, `fordi ${pc.sub} selv kan planlægge sin dag`, `${pc.sub} kan selv planlægge sin dag`],
        full: sentences(
          `Fordi ${pc.sub} ikke skal vente på, at nogen kommer{|, og ${pc.sub} selv kan planlægge sin dag}.`,
          `Fordi ${pc.sub} selv kan planlægge sin dag.`,
          `{${c}|${pc.Sub}} er glad for dem, fordi ${pc.sub} {ikke skal vente|selv kan planlægge sin dag}.`,
        ),
        almost: { answers: [`fordi ${pc.sub} skal ikke vente`, `fordi ${pc.sub} kan selv planlægge sin dag`], hint: `fordi starts a subordinate clause: fordi ${pc.sub} ikke skal / selv kan – the adverb before the verb.` },
        en: `Why is ${c} happy with the screen visits?`,
      },
      {
        q: `Hvad er ${c} for ${b}?`,
        answers: [`${pb.his} ${grand}`, grand, `${genitive(b)} ${grand}`],
        full: sentences(`{${c}|${pc.Sub}} er ${genitive(b)} ${grand}.`, `{${c}|${pc.Sub}} er ${pb.his} ${grand}.`, `${cap(pb.his)} ${grand}.`, `${cap(genitive(b))} ${grand}.`),
        almost: {
          answers: [`${pb.his} ${grand === 'farmor' ? 'mormor' : grand === 'mormor' ? 'farmor' : grand === 'farfar' ? 'morfar' : 'farfar'}`, grand === 'farmor' ? 'mormor' : grand === 'mormor' ? 'farmor' : grand === 'farfar' ? 'morfar' : 'farfar', 'bedstemor', 'bedstefar'],
          hint: `${c} is ${genitive(a)} ${parent.da}, and ${a} is ${genitive(b)} ${sexA === 'm' ? 'far' : 'mor'}. Danish says which side: far- or mor-.`,
        },
        en: `What is ${c} to ${b}?`,
      },
    ],
  }
}

export const dtg4p1: UnitContent = {
  sessionWords: 6,
  drills: [derSomHvorDrill, tenseDrill, adjectiveDrill, relativeOrderDrill, expressionDrill],
  story: techStory,
  wordBanks: K1_BANKS,
}

// ---------- K2: words for "change", statistics, tenses, nouns ----------

const CHANGE_ITEMS = [
  { text: 'Vi ___ benzinbilen ud med en elbil sidste år.', a: ['skiftede'], en: 'We replaced the petrol car with an electric car last year.', hint: '(replace, past)' },
  { text: 'Kan du ___ 100 euro til kroner for mig?', a: ['veksle'], en: 'Can you change 100 euros into kroner for me?', hint: '(money)' },
  { text: 'Vi ___ tøj med naboerne i stedet for at købe nyt.', a: ['bytter'], en: 'We swap clothes with the neighbours instead of buying new.', hint: '(swap, present)' },
  { text: 'Klimaet har ___ sig meget de sidste 50 år.', a: ['ændret', 'forandret'], en: 'The climate has changed a lot in the last 50 years.', hint: '(change by itself)' },
  { text: 'Hun lavede ___ på sin kost og spiser nu næsten ikke kød.', a: ['om'], en: 'She changed her diet and now hardly eats meat.', hint: '(change completely)' },
  { text: 'Vi må ___ vores vaner, hvis vi vil gøre en forskel.', a: ['ændre'], en: 'We have to change our habits if we want to make a difference.', hint: '(adjust)' },
  { text: 'Han har virkelig ___ sig, efter han fik børn.', a: ['forandret', 'ændret'], en: 'He has really changed since he had children.', hint: '(deep change)' },
  { text: 'Jeg ___ alle pærerne ud med LED-pærer i weekenden.', a: ['skiftede'], en: 'I replaced all the bulbs with LED bulbs at the weekend.', hint: '(replace, past)' },
  { text: 'Butikken ville ikke ___ jakken, fordi jeg havde mistet kvitteringen.', a: ['bytte'], en: 'The shop wouldn’t exchange the jacket because I had lost the receipt.', hint: '(exchange)' },
  { text: 'Kommunen har lavet hele affaldssystemet ___.', a: ['om'], en: 'The municipality has changed the whole waste system.', hint: '(change completely)' },
] as const

function changeDrill(): GeneratedCloze {
  const it = pick(CHANGE_ITEMS)
  return { text: it.text, hint: it.hint, en: it.en, answers: [...it.a] }
}

const STAT_THINGS = [
  { da: 'elbiler', en: 'electric cars', place: 'i kommunen' },
  { da: 'cyklister', en: 'cyclists', place: 'på broen hver morgen' },
  { da: 'medlemmer', en: 'members', place: 'i klimaforeningen' },
  { da: 'flyrejser', en: 'flights', place: 'fra Billund' },
  { da: 'kunder', en: 'customers', place: 'i genbrugsbutikken om måneden' },
] as const

/** Describing a change in numbers: steg/faldt, flere/færre, how big the change is. */
function statDrill(): GeneratedCloze {
  const t = pick(STAT_THINGS)
  const before = randomInt(4, 40) * 100
  const up = randomInt(0, 1) === 0
  const diff = randomInt(1, Math.floor(before / 200)) * 100
  const after = up ? before + diff : before - diff
  const y1 = randomInt(2015, 2020)
  const y2 = y1 + randomInt(3, 6)
  const intro = `I ${y1} var der ${before} ${t.da} ${t.place}, og i ${y2} var der ${after}.`
  const introEn = `In ${y1} there were ${before} ${t.en}, and in ${y2} there were ${after}.`
  switch (randomInt(0, 2)) {
    case 0:
      return { text: `${intro} Antallet ___ altså.`, hint: '(stige / falde, past)', en: `${introEn} So the number ${up ? 'rose' : 'fell'}.`, answers: [up ? 'steg' : 'faldt'] }
    case 1:
      return { text: `${intro} I ${y2} var der ___ ${t.da} end i ${y1}.`, hint: '(mange / få)', en: `${introEn} In ${y2} there were ${up ? 'more' : 'fewer'} ${t.en} than in ${y1}.`, answers: [up ? 'flere' : 'færre'] }
    default:
      return { text: `${intro} Det er ${up ? 'en stigning' : 'et fald'} på ___.`, hint: '(number)', en: `${introEn} That is ${up ? 'a rise' : 'a fall'} of ${diff}.`, answers: num(diff) }
  }
}

const TENSE_VERBS = [
  { base: 'cykle', past: 'cyklede', perf: 'cyklet', rest: 'på arbejde', en: 'cycle', enPast: 'cycled', enPerf: 'cycled' },
  { base: 'sortere', past: 'sorterede', perf: 'sorteret', rest: 'vores affald', en: 'sort', enPast: 'sorted', enPerf: 'sorted' },
  { base: 'spise', past: 'spiste', perf: 'spist', rest: 'kød', en: 'eat', enPast: 'ate', enPerf: 'eaten' },
  { base: 'købe', past: 'købte', perf: 'købt', rest: 'brugt tøj', en: 'buy', enPast: 'bought', enPerf: 'bought' },
  { base: 'tænke', past: 'tænkte', perf: 'tænkt', rest: 'på klimaet', en: 'think', enPast: 'thought', enPerf: 'thought' },
] as const

/** English for the rest of a TENSE_VERBS sentence. */
const TENSE_REST_EN: Record<string, string> = {
  'på arbejde': 'to work',
  'vores affald': 'our waste',
  kød: 'meat',
  'brugt tøj': 'second-hand clothes',
  'på klimaet': 'about the climate',
  'til Thailand': 'to Thailand',
}

/** Past, present perfect or past perfect – the time words decide. */
function tenseDrillK2(): GeneratedCloze {
  const v = pick(TENSE_VERBS)
  const restEn = TENSE_REST_EN[v.rest]
  switch (randomInt(0, 2)) {
    case 0:
      return { text: `Sidste år ___ vi ${v.rest} hver uge.`, hint: `(${v.base})`, en: `Last year we ${v.enPast} ${restEn} every week.`, answers: [v.past] }
    case 1:
      return { text: `Vi har ___ ${v.rest} i over et år nu.`, hint: `(${v.base})`, en: `We have ${v.enPerf} ${restEn} for over a year now.`, answers: [v.perf] }
    default:
      return { text: `Jeg havde aldrig ___ ${v.rest}, før jeg mødte min kæreste.`, hint: `(${v.base})`, en: `I had never ${v.enPerf} ${restEn} before I met my partner.`, answers: [v.perf] }
  }
}

const NOUN_FORMS = [
  { sg: 'vindmølle', def: 'vindmøllen', pl: 'vindmøller', plDef: 'vindmøllerne', en: 'wind turbine', enPl: 'wind turbines' },
  { sg: 'solcelle', def: 'solcellen', pl: 'solceller', plDef: 'solcellerne', en: 'solar panel', enPl: 'solar panels' },
  { sg: 'beholder', def: 'beholderen', pl: 'beholdere', plDef: 'beholderne', en: 'container', enPl: 'containers' },
  { sg: 'oversvømmelse', def: 'oversvømmelsen', pl: 'oversvømmelser', plDef: 'oversvømmelserne', en: 'flood', enPl: 'floods' },
  { sg: 'drivhusgas', def: 'drivhusgassen', pl: 'drivhusgasser', plDef: 'drivhusgasserne', en: 'greenhouse gas', enPl: 'greenhouse gases' },
  { sg: 'vane', def: 'vanen', pl: 'vaner', plDef: 'vanerne', en: 'habit', enPl: 'habits' },
] as const

/** Nouns indefinite and definite, singular and plural. */
function nounDrill(): GeneratedCloze {
  const n = pick(NOUN_FORMS)
  switch (randomInt(0, 2)) {
    case 0:
      return { text: `Vi har set mange ___ i år.`, hint: `(${n.sg}, plural)`, en: `We have seen many ${n.enPl} this year.`, answers: [n.pl] }
    case 1:
      return { text: `Vi har fået en ny ${n.sg}. ___ er meget bedre end den gamle.`, hint: `(${n.sg}, the)`, en: `We have got a new ${n.en}. The ${n.en} is much better than the old one.`, answers: [cap(n.def)] }
    default:
      return { text: `Kan du se de nye ${n.pl}? ___ er blevet sat op i sidste uge.`, hint: `(${n.sg}, the – plural)`, en: `Can you see the new ${n.enPl}? The ${n.enPl} were put up last week.`, answers: [cap(n.plDef)] }
  }
}

const K2_BANKS = [
  wordBank(
    1,
    'Klimaet i hverdagen',
    'Mange danskere prøver at gøre en [[forskel]] for klimaet. Nogle har skiftet bilen ud med en [[elbil]], mens andre cykler til næsten alt. Det er også blevet normalt at [[sortere]] sit affald i mange forskellige beholdere. Men det kan være [[besværligt]]: Hvor skal pap og plastik hen, og er batterier farligt [[affald]]? Andre spiser mindre kød og køber [[økologiske]] grøntsager. Og så er der dem, der siger, at de ikke gider ændre deres [[vaner]] – det må politikerne tage [[ansvar]] for.',
    'Many Danes try to make a difference for the climate. Some have replaced the car with an electric car, while others cycle almost everywhere. It has also become normal to sort your waste into many different containers. But it can be a hassle: where do cardboard and plastic go, and are batteries hazardous waste? Others eat less meat and buy organic vegetables. And then there are those who say they can’t be bothered to change their habits – the politicians must take responsibility for that.',
  ),
  wordBank(
    1,
    'Deleøkonomi',
    'Deleøkonomi betyder, at vi [[deler]] ting i stedet for at [[eje]] dem selv. Man kan fx leje en [[delebil]], når man har brug for den, eller låne en boremaskine af naboen. Det er godt for klimaet, fordi der skal produceres færre nye ting, og det [[mindsker]] brugen af jordens [[resurser]]. Det kan også være billigere og mere fleksibelt. Men der er også [[ulemper]]: Det kan være svært at være sikker på, at tingene er i orden, og nogle er bange for at blive [[snydt]]. Alligevel er deleøkonomien blevet mere og mere [[populær]], især blandt unge.',
    'Sharing economy means that we share things instead of owning them ourselves. You can for example rent a shared car when you need it, or borrow a drill from the neighbour. It is good for the climate because fewer new things have to be produced, and it reduces the use of the earth’s resources. It can also be cheaper and more flexible. But there are disadvantages too: it can be hard to be sure the things are OK, and some are afraid of being cheated. Even so, the sharing economy has become more and more popular, especially among young people.',
  ),
  wordBank(
    2,
    'Før og nu',
    'For fem år siden [[tænkte>tænke]] jeg næsten aldrig på klimaet. Jeg [[kørte>køre]] bil på arbejde hver dag og [[fløj>flyve]] på ferie to gange om året. Men så [[oplevede>opleve]] jeg en voldsom tørke på Sicilien, og det [[har>have]] fået mig til at tænke anderledes. Nu har jeg [[solgt>sælge]] bilen, og jeg har ikke [[været>være]] ude at flyve i to år. Mit forbrug er [[faldet>falde]] meget, og jeg [[føler>føle]] mig faktisk gladere.',
    'Five years ago I almost never thought about the climate. I drove to work every day and flew on holiday twice a year. But then I experienced a severe drought in Sicily, and that has made me think differently. Now I have sold the car, and I haven’t flown for two years. My consumption has fallen a lot, and I actually feel happier.',
    ['stige'],
  ),
  wordBank(
    2,
    'Tallene taler',
    'I en undersøgelse fra 2021 svarede over halvdelen af danskerne, at de var godt informeret om klimaet. Alligevel svarede de i [[gennemsnit>gennemsnit]] rigtigt på under halvdelen af spørgsmålene. Mændene og de [[ældre>gammel]] havde [[flere>mange]] rigtige svar end kvinderne og de [[yngre>ung]], men det kan være, fordi de oftere gættede. Antallet af danskere, der spiser vegetarisk, er [[steget>stige]] de seneste år, mens kødforbruget er [[faldet>falde]] en smule. Der er stadig [[færre>få]] vegetarer i Danmark end i Tyskland.',
    'In a survey from 2021 more than half of the Danes answered that they were well informed about the climate. Even so, they answered fewer than half of the questions correctly on average. The men and the older people had more correct answers than the women and the younger ones, but that may be because they guessed more often. The number of Danes who eat vegetarian food has risen in recent years, while meat consumption has fallen slightly. There are still fewer vegetarians in Denmark than in Germany.',
    ['meget'],
  ),
]

/** A family makes greener choices: less meat, a shared car, a neighbour who lends tools. */
function greenFamilyStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const sexA: Sex = pick(['f', 'm'])
  const a = draw(sexA)
  const partner = draw(sexA === 'f' ? 'm' : 'f')
  const neighbour = draw(pick(['f', 'm']))
  const pp = pronouns(sexA === 'f' ? 'm' : 'f')
  const meatBefore = randomInt(4, 6)
  const meatNow = randomInt(1, 2)
  const carCost = pick([2800, 3200, 3600])
  const shareCost = pick([600, 800, 900])
  const saved = carCost - shareCost
  const tool = pick([
    { da: 'en boremaskine', def: 'boremaskinen', en: 'a drill' },
    { da: 'en stige', def: 'stigen', en: 'a ladder' },
    { da: 'en trailer', def: 'traileren', en: 'a trailer' },
  ])

  say(`${a} og ${partner} har to børn og bor i et rækkehus i Aarhus.`, `${a} and ${partner} have two children and live in a terraced house in Aarhus.`)
  say(`For to år siden besluttede de at leve mere bæredygtigt, fordi deres ældste datter blev ved med at tale om klimaet.`, `Two years ago they decided to live more sustainably, because their eldest daughter kept talking about the climate.`)
  say(`Før spiste familien kød ${numberToDanish(meatBefore)} dage om ugen. Nu spiser de kun kød ${numberToDanish(meatNow)} ${meatNow === 1 ? 'dag' : 'dage'} om ugen.`, `Before, the family ate meat ${meatBefore} days a week. Now they only eat meat ${meatNow} ${meatNow === 1 ? 'day' : 'days'} a week.`)
  say(`De solgte også deres gamle bil, som kostede ${carCost} kroner om måneden. I stedet bruger de en delebil, når de har brug for det. Det koster dem ${shareCost} kroner om måneden.`, `They also sold their old car, which cost ${carCost} kroner a month. Instead they use a shared car when they need it. It costs them ${shareCost} kroner a month.`)
  say(`Deres nabo, ${neighbour}, ejer ${tool.da}, som hele vejen låner, i stedet for at alle køber deres egen.`, `Their neighbour, ${neighbour}, owns ${tool.en} that the whole street borrows, instead of everybody buying their own.`)
  say(`${partner}: Jeg savner nu bilen lidt, når det regner.`, `${partner}: I do miss the car a bit when it rains.`)
  say(`${a}: Ja, men tænk på, hvor mange penge vi sparer!`, `${a}: Yes, but think how much money we save!`)

  const veg = 7 - meatNow
  return {
    da,
    en,
    questions: [
      {
        q: 'Hvorfor begyndte familien at leve mere bæredygtigt?',
        answers: ['fordi datteren talte om klimaet', 'deres datter talte om klimaet', 'fordi deres ældste datter blev ved med at tale om klimaet', 'på grund af datteren'],
        full: sentences(
          `Fordi deres {ældste |}datter blev ved med at tale om klimaet.`,
          `De begyndte, fordi deres {ældste |}datter {blev ved med at tale|talte} om klimaet.`,
          `På grund af deres {ældste |}datter.`,
        ),
        almost: { answers: ['fordi deres datter talte altid om klimaet'], hint: 'fordi + subject – (altid) – verb.' },
        en: 'Why did the family start living more sustainably?',
      },
      {
        q: 'Hvor mange dage om ugen spiser familien vegetarisk nu?',
        answers: [...num(veg), `${veg} dage`, `${numberToDanish(veg)} dage`],
        full: sentences(`De spiser vegetarisk ${numberToDanish(veg)} dage om ugen.`, `{Familien|De} spiser {vegetarisk|ikke kød} ${numberToDanish(veg)} dage om ugen.`, `${cap(numberToDanish(veg))} dage{| om ugen}.`),
        almost: { answers: [...num(meatNow), ...num(meatBefore)], hint: 'There are seven days in a week. On how many of them is there no meat?' },
        en: 'How many days a week does the family eat vegetarian food now?',
      },
      {
        q: 'Hvor mange penge sparer de om måneden, efter de solgte bilen?',
        answers: [...num(saved), `${saved} kroner`, `${saved} kr`],
        full: sentences(`De sparer ${saved} kroner om måneden.`, `{Det er|De sparer} ${saved} kroner{| om måneden}.`, `${saved} kroner{| om måneden}.`),
        en: 'How much money do they save a month after selling the car?',
      },
      {
        q: `Hvem ejer ${tool.def}?`,
        answers: [neighbour, `det gør ${neighbour}`, 'naboen', `deres nabo ${neighbour}`],
        full: sentences(`${neighbour} ejer {den|${tool.def}}.`, `Det gør {${neighbour}|naboen|deres nabo{|, ${neighbour}}}.`, `{Naboen|Deres nabo} ejer {den|${tool.def}}.`),
        almost: { answers: ['hele vejen', 'alle'], hint: 'The whole street borrows it. Who owns it?' },
        en: `Who owns the ${tool.en.replace(/^an? /, '')}?`,
      },
      {
        q: `Hvornår savner ${partner} bilen?`,
        answers: ['når det regner', 'når det regner udenfor'],
        full: sentences(`{${partner}|${pp.Sub}} savner {den|bilen}, når det regner.`, `Når det regner.`),
        en: `When does ${partner} miss the car?`,
      },
    ],
  }
}

// ---------- K3: past or present perfect, inversion, sin/hans, education phrases ----------

const PAST_PERF = [
  { text: 'I 2019 ___ hun et sabbatår i Australien.', a: ['holdt', 'tog'], en: 'In 2019 she took a gap year in Australia.', hint: '(holde, past)' },
  { text: 'Har du nogensinde ___ på højskole?', a: ['været'], en: 'Have you ever been to a folk high school?', hint: '(være)' },
  { text: 'Jeg har aldrig ___ mit valg af uddannelse.', a: ['fortrudt'], en: 'I have never regretted my choice of education.', hint: '(fortryde)' },
  { text: 'Da jeg var 16, ___ jeg på efterskole i Jylland.', a: ['gik'], en: 'When I was 16, I went to a boarding school in Jutland.', hint: '(gå, past)' },
  { text: 'Han har lige ___ sin svendeprøve.', a: ['bestået', 'taget'], en: 'He has just passed his final apprenticeship exam.', hint: '(bestå)' },
  { text: 'Sidste år ___ hun 12 i dansk til eksamen.', a: ['fik'], en: 'Last year she got 12 in Danish at the exam.', hint: '(få, past)' },
  { text: 'Vi har ___ på samme kollegium i tre år nu.', a: ['boet'], en: 'We have lived in the same student residence for three years now.', hint: '(bo)' },
  { text: 'For to år siden ___ han ind på arkitektskolen.', a: ['kom'], en: 'Two years ago he got into the school of architecture.', hint: '(komme, past)' },
  { text: 'Hun har ___ ind på medicin tre gange, men hendes snit er for lavt.', a: ['søgt'], en: 'She has applied for medicine three times, but her average is too low.', hint: '(søge)' },
  { text: 'Hvornår ___ du student? – I 2018.', a: ['blev'], en: 'When did you graduate from upper secondary? – In 2018.', hint: '(blive, past)' },
] as const

function pastPerfectDrill(): GeneratedCloze {
  const it = pick(PAST_PERF)
  return { text: it.text, hint: it.hint, en: it.en, answers: [...it.a] }
}

const INVERSION_K3 = [
  { start: 'Efter gymnasiet', startEn: 'After upper secondary', sub: 'jeg', base: 'tage', verb: 'tog', rest: 'et sabbatår', en: 'I took a gap year' },
  { start: 'I dag', startEn: 'Today', sub: 'hun', base: 'læse', verb: 'læser', rest: 'medicin i Aarhus', en: 'she studies medicine in Aarhus' },
  { start: 'Som barn', startEn: 'As a child', sub: 'han', base: 'hade', verb: 'hadede', rest: 'matematik', en: 'he hated maths' },
  { start: 'Om to år', startEn: 'In two years', sub: 'vi', base: 'blive', verb: 'bliver', rest: 'færdige med uddannelsen', en: 'we will finish the education' },
  { start: 'På efterskolen', startEn: 'At boarding school', sub: 'de', base: 'lære', verb: 'lærte', rest: 'at tage ansvar', en: 'they learned to take responsibility' },
  { start: 'Heldigvis', startEn: 'Fortunately', sub: 'jeg', base: 'komme', verb: 'kom', rest: 'ind på min førsteprioritet', en: 'I got into my first choice' },
] as const

/** Something other than the subject first: the verb comes before the subject. */
function inversionDrillK3(): GeneratedCloze {
  const it = pick(INVERSION_K3)
  return { text: `${it.start} ___ ${it.rest}.`, hint: `(${it.sub} / ${it.base})`, en: `${it.startEn} ${it.en}.`, answers: [`${it.verb} ${it.sub}`] }
}

const EDU_THINGS = [
  { da: 'eksamensbevis', g: 'et', en: 'exam certificate', verb: 'viste', verbEn: 'showed' },
  { da: 'studenterhue', g: 'en', en: 'graduation cap', verb: 'fandt', verbEn: 'found' },
  { da: 'gamle lærere', g: 'pl', en: 'old teachers', verb: 'besøgte', verbEn: 'visited' },
  { da: 'klassekammerater', g: 'pl', en: 'classmates', verb: 'inviterede', verbEn: 'invited' },
  { da: 'studievejleder', g: 'en', en: 'study counsellor', verb: 'ringede til', verbEn: 'called' },
] as const

/** sin/sit/sine (owner = subject of the clause) or hans/hendes. */
function sinHansDrillK3(): GeneratedCloze {
  const sex: Sex = pick(['f', 'm'])
  const name = nameDrawer()(sex)
  const p = pronouns(sex)
  const t = pick(EDU_THINGS)
  const own = t.g === 'pl' ? 'sine' : t.g === 'et' ? 'sit' : 'sin'
  if (randomInt(0, 1) === 0) {
    return { text: `${name} ${t.verb} ___ ${t.da} i weekenden.`, hint: `(${p.enHis} own)`, en: `${name} ${t.verbEn} ${p.enHis} ${t.en} at the weekend.`, answers: [own] }
  }
  return { text: `${name} fortæller, at ___ ${t.da} var meget vigtig${t.g === 'pl' ? 'e' : t.g === 'et' ? 't' : ''} for ${p.obj}.`, hint: `(${p.enHis})`, en: `${name} says that ${p.enHis} ${t.en} ${t.g === 'pl' ? 'were' : 'was'} very important to ${p.enObj}.`, answers: [p.his] }
}

const EDU_PHRASES = [
  { text: 'Hun vil søge ind ___ medicin til sommer.', a: ['på'], en: 'She wants to apply for medicine this summer.' },
  { text: 'Han kom ikke ind ___ jura, fordi hans snit var for lavt.', a: ['på'], en: 'He didn’t get into law because his average was too low.' },
  { text: 'Min søster læser ___ sygeplejerske i Odense.', a: ['til'], en: 'My sister is studying to be a nurse in Odense.' },
  { text: 'Han er i lære ___ elektriker.', a: ['som'], en: 'He is an apprentice electrician.' },
  { text: 'Mange unge tager ___ højskole, før de begynder at studere.', a: ['på'], en: 'Many young people go to a folk high school before they start studying.' },
  { text: 'Jeg gik ___ efterskole i 10. klasse.', a: ['på'], en: 'I went to a boarding school in 10th grade.' },
  { text: 'Forældrene har stor indflydelse ___ de unges valg.', a: ['på'], en: 'Parents have a big influence on young people’s choices.' },
  { text: 'Hun var meget stolt ___ sit eksamensbevis.', a: ['af'], en: 'She was very proud of her exam certificate.' },
  { text: 'Jeg havde regnet ___ flere forelæsninger på universitetet.', a: ['med'], en: 'I had expected more lectures at university.' },
  { text: 'Hun fik 10 ___ biologi til eksamen.', a: ['i'], en: 'She got 10 in biology at the exam.' },
] as const

function eduPhraseDrill(): GeneratedCloze {
  const it = pick(EDU_PHRASES)
  return { text: it.text, hint: '(preposition)', en: it.en, answers: [...it.a] }
}

const K3_BANKS = [
  wordBank(
    1,
    'Skolen i Danmark',
    'I Danmark går de fleste børn i [[folkeskole]], som er gratis. Der er ikke skolepligt, men ti års [[undervisningspligt]]. Undervisningen er delt op i timer og [[fag]], og mellem timerne er der [[frikvarter]]. Mange unge vælger at tage et år på [[efterskole]], hvor de bor sammen med andre elever. Efter 9. eller 10. klasse vælger de en [[ungdomsuddannelse]]: enten et [[gymnasium]], som er mest boglig, eller en [[erhvervsuddannelse]], hvor man lærer et håndværk.',
    'In Denmark most children go to a public school, which is free. There is no compulsory school attendance, but ten years of compulsory education. Teaching is divided into lessons and subjects, and between the lessons there are breaks. Many young people choose to spend a year at a boarding school, where they live with other pupils. After 9th or 10th grade they choose an upper secondary education: either an upper secondary school, which is the most academic, or a vocational education, where you learn a trade.',
  ),
  wordBank(
    1,
    'Planer efter gymnasiet',
    'Sofie er lige blevet student, men hun er i [[tvivl]] om, hvad hun skal nu. Hun vil gerne [[søge]] ind på statskundskab, men hendes [[snit]] er måske ikke højt nok. Hendes [[studievejleder]] har foreslået, at hun tager et [[sabbatår]] og arbejder lidt. Måske tager hun også et halvt år på [[højskole]], hvor der ikke er nogen eksamener. Til foråret vil hun tage til [[åbent hus]] på universitetet for at høre mere. "Jeg vil ikke vælge noget, jeg [[fortryder]] bagefter," siger hun.',
    'Sofie has just graduated from upper secondary, but she is unsure what to do now. She would like to apply for political science, but her average may not be high enough. Her study counsellor has suggested that she take a gap year and work a bit. Perhaps she will also spend half a year at a folk high school, where there are no exams. In the spring she will go to an open day at the university to hear more. "I don’t want to choose something I regret afterwards," she says.',
  ),
  wordBank(
    2,
    'Min vej til uddannelsen',
    'Da jeg [[gik>gå]] i folkeskole, var jeg ikke særlig glad for at sidde stille. Jeg [[fik>få]] tit skældud, fordi jeg snakkede i timerne. Efter 9. klasse [[valgte>vælge]] jeg en erhvervsuddannelse og kom i lære som tømrer. Det [[har>have]] jeg aldrig fortrudt. Jeg arbejdede hårdt, og til min svendeprøve fik jeg meget ros. Jeg var så [[stolt>stolt]] af mig selv! Nu har jeg [[arbejdet>arbejde]] i ti år, og sidste år [[startede>starte]] jeg mit eget firma sammen med to af mine [[gamle>gammel]] kolleger.',
    'When I went to public school, I wasn’t very keen on sitting still. I often got told off because I talked in class. After 9th grade I chose a vocational education and became an apprentice carpenter. I have never regretted that. I worked hard, and at my final exam I got a lot of praise. I was so proud of myself! Now I have worked for ten years, and last year I started my own company with two of my old colleagues.',
    ['blive'],
  ),
  wordBank(
    2,
    'Et år på højskole',
    'Efter gymnasiet [[tog>tage]] Jonas et halvt år på højskole. Han [[havde>have]] aldrig boet væk hjemmefra før, så i begyndelsen var han lidt nervøs. Men eleverne blev hurtigt [[rystet>ryste]] sammen. De [[spiste>spise]] sammen, sang hver morgen og lavede musik om aftenen. "Det var de [[bedste>god]] måneder i mit liv," siger Jonas. "Jeg [[lærte>lære]] at tage ansvar og at samarbejde med mennesker, der er helt [[anderledes>anderledes]] end mig." I dag læser han til lærer, og han [[har>have]] stadig kontakt med mange af sine venner fra højskolen.',
    'After upper secondary Jonas spent half a year at a folk high school. He had never lived away from home before, so at first he was a bit nervous. But the students quickly bonded. They ate together, sang every morning and made music in the evenings. "They were the best months of my life," says Jonas. "I learned to take responsibility and to work with people who are completely different from me." Today he is studying to be a teacher, and he is still in touch with many of his friends from the folk high school.',
    ['dårlig'],
  ),
]

/** Three siblings and three ways through the Danish education system. */
function siblingsStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const a = draw('f')
  const b = draw('m')
  const sexC: Sex = pick(['f', 'm'])
  const c = draw(sexC)
  const pc = pronouns(sexC)
  const born = randomInt(2000, 2004)
  const studentAge = 19
  const study = pick([
    { da: 'medicin', en: 'medicine', place: 'i Aarhus' },
    { da: 'jura', en: 'law', place: 'i København' },
    { da: 'biologi', en: 'biology', place: 'i Odense' },
  ])
  const trade = pick([
    { da: 'elektriker', en: 'an electrician' },
    { da: 'tømrer', en: 'a carpenter' },
    { da: 'kok', en: 'a chef' },
  ])

  say(`${a}, ${b} og ${c} er søskende, men de har valgt vidt forskellige veje.`, `${a}, ${b} and ${c} are siblings, but they have chosen very different paths.`)
  say(`${a} er født i ${born} og blev student, da hun var ${numberToDanish(studentAge)}. Bagefter holdt hun et sabbatår og arbejdede i en børnehave for at spare penge sammen.`, `${a} was born in ${born} and graduated from upper secondary when she was ${studentAge}. Afterwards she took a gap year and worked in a kindergarten to save money.`)
  say(`Nu læser hun ${study.da} ${study.place} og bor på et kollegium.`, `Now she studies ${study.en} ${study.place} and lives in a student residence.`)
  say(`${b} kunne aldrig sidde stille i skolen. Efter 9. klasse kom han i lære som ${trade.da}, og han er meget stolt af sit arbejde.`, `${b} could never sit still at school. After 9th grade he became an apprentice ${trade.en.replace(/^an? /, '')}, and he is very proud of his work.`)
  say(`${c} er den yngste. ${pc.Sub} går på efterskole, fordi ${pc.sub} gerne ville bo sammen med jævnaldrende og spille musik hver dag.`, `${c} is the youngest. ${pc.En} goes to a boarding school because ${pc.en} wanted to live with people of the same age and play music every day.`)
  say(`${b}: Jeg tjener allerede penge, mens I andre bare læser!`, `${b}: I am already earning money while you others just study!`)
  say(`${a}: Ja, men vent bare, til jeg er færdig.`, `${a}: Yes, but just wait until I have finished.`)

  const studentYear = born + studentAge
  return {
    da,
    en,
    questions: [
      {
        q: `Hvilket år blev ${a} student?`,
        answers: [String(studentYear), `i ${studentYear}`, `hun blev student i ${studentYear}`],
        full: sentences(`{${a}|Hun} blev student i ${studentYear}.`, `I ${studentYear}.`),
        almost: { answers: [String(born), String(studentYear + 1)], hint: `She was born in ${born} and was ${studentAge} when she graduated.` },
        en: `In which year did ${a} graduate from upper secondary?`,
      },
      {
        q: `Hvorfor arbejdede ${a} i en børnehave?`,
        answers: ['for at spare penge sammen', 'for at spare penge', 'hun ville spare penge sammen', 'fordi hun ville spare penge'],
        full: sentences(`{Hun|${a}} arbejdede i en børnehave for at spare penge{| sammen}.`, `For at spare penge{| sammen}.`, `Fordi hun ville spare penge{| sammen}.`),
        en: `Why did ${a} work in a kindergarten?`,
      },
      {
        q: 'Hvem af søskendene er i lære?',
        answers: [b, `det er ${b}`, `${b} er i lære`],
        full: sentences(`${b} er i lære{| som ${trade.da}}.`, `Det er ${b}.`),
        almost: { answers: [c], hint: `${c} goes to a boarding school. Who is an apprentice?` },
        en: 'Which of the siblings is an apprentice?',
      },
      {
        q: `Hvad er ${b} stolt af?`,
        answers: ['sit arbejde', `${b} er stolt af sit arbejde`, 'han er stolt af sit arbejde', 'af sit arbejde'],
        full: sentences(`{${b}|Han} er stolt af sit arbejde.`, `Af sit arbejde.`),
        almost: { answers: ['hans arbejde', 'han er stolt af hans arbejde'], hint: 'The owner is the subject (han), so it is sit arbejde.' },
        en: `What is ${b} proud of?`,
      },
      {
        q: `Hvorfor går ${c} på efterskole?`,
        answers: [`fordi ${pc.sub} gerne ville bo sammen med jævnaldrende`, `${pc.sub} ville bo sammen med jævnaldrende og spille musik`, 'for at spille musik hver dag', `fordi ${pc.sub} gerne ville spille musik hver dag`],
        full: sentences(
          `Fordi ${pc.sub} gerne ville bo sammen med jævnaldrende{| og spille musik hver dag}.`,
          `Fordi ${pc.sub} gerne ville spille musik hver dag.`,
          `{${c}|${pc.Sub}} går på efterskole, fordi ${pc.sub} gerne ville {bo sammen med jævnaldrende|spille musik hver dag}.`,
        ),
        almost: { answers: [`fordi ${pc.sub} ville gerne bo sammen med jævnaldrende`], hint: `fordi ${pc.sub} gerne ville – gerne before the verb in a subordinate clause.` },
        en: `Why does ${c} go to a boarding school?`,
      },
    ],
  }
}

export const dtg4p2: UnitContent = {
  sessionWords: 6,
  drills: [changeDrill, statDrill, tenseDrillK2, nounDrill],
  story: greenFamilyStory,
  wordBanks: K2_BANKS,
}

export const dtg4p3: UnitContent = {
  sessionWords: 6,
  drills: [pastPerfectDrill, inversionDrillK3, sinHansDrillK3, eduPhraseDrill],
  story: siblingsStory,
  wordBanks: K3_BANKS,
}

// ---------- K4: være/blive, have/få, infinitive with or without at, for at / til at ----------

const STATE_CHANGE = [
  { text: 'Da jeg ___ barn, ville jeg være astronaut.', a: ['var'], en: 'When I was a child, I wanted to be an astronaut.', hint: '(være / blive, past)' },
  { text: 'Hun ___ læge i 2015 og har arbejdet på Rigshospitalet siden.', a: ['blev'], en: 'She became a doctor in 2015 and has worked at Rigshospitalet since.', hint: '(være / blive, past)' },
  { text: 'Jeg ___ altid glad, når jeg har været ude i naturen.', a: ['bliver'], en: 'I always get happy when I have been out in nature.', hint: '(være / blive, present)' },
  { text: 'Han har ___ meget mere bevidst om kønsroller, efter han fik en datter.', a: ['blevet'], en: 'He has become much more aware of gender roles since he had a daughter.', hint: '(være / blive)' },
  { text: 'Vi har ___ kolleger i ti år nu.', a: ['været'], en: 'We have been colleagues for ten years now.', hint: '(være / blive)' },
  { text: 'Virksomheden ___ mange medarbejdere fra udlandet.', a: ['har'], en: 'The company has many employees from abroad.', hint: '(have / få, present)' },
  { text: 'I år har vi ___ tre nye kolleger på løntilskud.', a: ['fået'], en: 'This year we have got three new colleagues on wage subsidy.', hint: '(have / få)' },
  { text: 'Hun ___ et nyt job i sidste måned.', a: ['fik'], en: 'She got a new job last month.', hint: '(have / få, past)' },
  { text: 'Før ___ vi kun mandlige ingeniører i afdelingen.', a: ['havde'], en: 'Before, we only had male engineers in the department.', hint: '(have / få, past)' },
  { text: 'Mangfoldighed har ___ meget mere fokus de seneste år.', a: ['fået'], en: 'Diversity has got much more focus in recent years.', hint: '(have / få)' },
] as const

function stateChangeDrill(): GeneratedCloze {
  const it = pick(STATE_CHANGE)
  return { text: it.text, hint: it.hint, en: it.en, answers: [...it.a] }
}

const INFINITIVE = [
  { lead: 'Jeg vil gerne', at: false, en: (v: Inf) => `I would like to ${v.en}` },
  { lead: 'Hun har lyst til', at: true, en: (v: Inf) => `She feels like ${v.ing}` },
  { lead: 'Vi skal', at: false, en: (v: Inf) => `We have to ${v.en}` },
  { lead: 'Det er svært', at: true, en: (v: Inf) => `It is hard to ${v.en}` },
  { lead: 'Han gider ikke', at: false, en: (v: Inf) => `He can’t be bothered to ${v.en}` },
  { lead: 'Jeg glæder mig til', at: true, en: (v: Inf) => `I am looking forward to ${v.ing}` },
  { lead: 'De begyndte', at: true, en: (v: Inf) => `They started to ${v.en}` },
  { lead: 'Du bør', at: false, en: (v: Inf) => `You ought to ${v.en}` },
  { lead: 'Hun lod mig', at: false, en: (v: Inf) => `She let me ${v.en}` },
  { lead: 'Jeg har aldrig prøvet', at: true, en: (v: Inf) => `I have never tried to ${v.en}` },
] as const

interface Inf {
  da: string
  en: string
  ing: string
}

const INF_VERBS: Inf[] = [
  { da: 'arbejde deltid', en: 'work part-time', ing: 'working part-time' },
  { da: 'tage ansvar', en: 'take responsibility', ing: 'taking responsibility' },
  { da: 'lære noget nyt', en: 'learn something new', ing: 'learning something new' },
  { da: 'skifte job', en: 'change jobs', ing: 'changing jobs' },
  { da: 'gå til koncert', en: 'go to a concert', ing: 'going to a concert' },
]

/** The infinitive with or without at. */
function infinitiveDrill(): GeneratedCloze {
  const l = pick(INFINITIVE)
  const v = pick(INF_VERBS)
  const [first, ...rest] = v.da.split(' ')
  return { text: `${l.lead} ___ ${rest.join(' ')}.`, hint: `(${first}, with or without at)`, en: `${l.en(v)}.`, answers: [l.at ? `at ${first}` : first] }
}

const FOR_TIL_AT = [
  { text: 'Hun tog uddannelsen ___ hjælpe andre mennesker.', a: ['for at'], en: 'She took the education in order to help other people.', hint: '(in order to)' },
  { text: 'Har du tid ___ hjælpe mig med flytningen?', a: ['til at'], en: 'Do you have time to help me with the move?', hint: '(to)' },
  { text: 'Filmen fik mig ___ græde.', a: ['til at'], en: 'The film made me cry.', hint: '(made me …)' },
  { text: 'Vi holder byfest ___ samle hele byen.', a: ['for at'], en: 'We hold a town festival in order to bring the whole town together.', hint: '(in order to)' },
  { text: 'Jeg har ikke lyst ___ arbejde i weekenden.', a: ['til at'], en: 'I don’t feel like working at the weekend.', hint: '(to)' },
  { text: 'Kommunen giver løntilskud ___ få flere i job.', a: ['for at'], en: 'The municipality gives wage subsidies in order to get more people into jobs.', hint: '(in order to)' },
  { text: 'Hendes lærer fik hende ___ skifte mening.', a: ['til at'], en: 'Her teacher made her change her mind.', hint: '(made her …)' },
  { text: 'Det er ___ grine af!', a: ['til at'], en: 'It is something to laugh at!', hint: '(to)' },
] as const

function forTilAtDrill(): GeneratedCloze {
  const it = pick(FOR_TIL_AT)
  return { text: it.text, hint: it.hint, en: it.en, answers: [...it.a] }
}

const K4_BANKS = [
  wordBank(
    1,
    'Mangfoldighed på arbejdspladsen',
    'Yasmin er leder i en virksomhed med kunder i hele verden. "Vi skal ikke være 25 kloner af mig," siger hun. Derfor har hun ansat kolleger med forskellig baggrund, og der er en stor [[aldersspredning]]: Den yngste er 22, og den ældste er 64. "De unge og de erfarne [[supplerer]] hinanden. De unge er gode til ny teknologi – til [[gengæld]] har de ældre mere erfaring." Virksomheden har også ansat to medarbejdere med et [[handicap]] på [[løntilskud]]. "Mangfoldighed er en [[gevinst]] for os," siger Yasmin. "Men det kræver, at vi tager [[hensyn]] til hinanden, og at ingen føler sig [[udelukket]]."',
    'Yasmin is a manager at a company with customers all over the world. "We shouldn’t be 25 clones of me," she says. So she has hired colleagues with different backgrounds, and there is a big age range: the youngest is 22 and the oldest is 64. "The young and the experienced complement each other. The young are good at new technology – on the other hand the older ones have more experience." The company has also hired two employees with a disability on wage subsidy. "Diversity is a gain for us," says Yasmin. "But it requires that we take each other into consideration, and that nobody feels excluded."',
  ),
  wordBank(
    1,
    'Byfesten',
    'Hvert år i juli holder vores lille by en stor [[byfest]]. Den plejer at [[tiltrække]] flere tusind mennesker – også fra de andre byer i kommunen. Folk mødes på kryds og [[tværs]], og man [[sludrer]] med naboer, man ellers ikke taler så meget med. Det er en [[forening]] af frivillige, der står for det hele, og kommunen [[støtter]] festen med 30.000 kroner. "Det er vigtigt at bakke [[op]] om de lokale [[kulturtilbud]]," siger borgmesteren. "De binder byen sammen."',
    'Every year in July our little town holds a big town festival. It usually attracts several thousand people – also from the other towns in the municipality. People meet across all kinds of groups, and you chat with neighbours you don’t otherwise talk to much. An association of volunteers runs the whole thing, and the municipality supports the festival with 30,000 kroner. "It is important to back the local cultural activities," says the mayor. "They bind the town together."',
  ),
  wordBank(
    2,
    'Fra pilot til dyrlæge',
    'Da Mattias [[var>være]] lille, drømte han om at blive pilot. Han [[havde>have]] et billede af et fly på væggen og ville flyve jorden rundt. Men da han [[blev>blive]] ældre, fandt han ud af, at han hellere ville arbejde med dyr. Det var hans hund, der [[fik>få]] ham til at skifte mening. I dag [[er>være]] han dyrlæge, og han har [[haft>have]] sin egen klinik i fem år. "Jeg er [[blevet>blive]] meget gladere for mit liv, end jeg havde troet," siger han. "Og jeg har [[fået>få]] mange nye venner med fire ben."',
    'When Mattias was little, he dreamt of becoming a pilot. He had a picture of a plane on the wall and wanted to fly around the world. But when he got older, he found out that he would rather work with animals. It was his dog that made him change his mind. Today he is a vet, and he has had his own clinic for five years. "I have become much happier with my life than I had thought," he says. "And I have got lots of new friends with four legs."',
  ),
  wordBank(
    2,
    'Kønsroller før og nu',
    'I gamle dage [[blev>blive]] kvinden som regel hjemme. Hun [[lavede>lave]] mad, gjorde rent og passede børnene, mens manden [[tjente>tjene]] pengene. I dag er de fleste kvinder kommet ud på arbejdsmarkedet, og mange mænd [[tager>tage]] lige så meget barsel som kvinderne. Alligevel viser undersøgelser, at kvinderne stadig [[bruger>bruge]] mere tid på husarbejde end mændene. Og når børn skal [[vælge>vælge]] drømmejob, svarer mange piger stadig "dyrlæge", mens drengene vil være fodboldspillere. Måske er de gamle normer ikke helt [[forsvundet>forsvinde]] endnu.',
    'In the old days the woman usually stayed at home. She cooked, cleaned and looked after the children, while the man earned the money. Today most women have entered the labour market, and many men take as much parental leave as women. Even so, surveys show that women still spend more time on housework than men. And when children choose a dream job, many girls still answer "vet", while the boys want to be footballers. Perhaps the old norms haven’t completely disappeared yet.',
    ['være'],
  ),
]

/** A diverse team at work: ages, roles, a changed career dream, a town festival. */
function teamStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const lead = draw('f')
  const sexY: Sex = pick(['f', 'm'])
  const young = draw(sexY)
  const py = pronouns(sexY)
  const old = draw('m')
  const sexN: Sex = pick(['f', 'm'])
  const newbie = draw(sexN)
  const pn = pronouns(sexN)
  const youngAge = randomInt(21, 26)
  const oldAge = randomInt(58, 66)
  const dream = pick([
    { da: 'pilot', en: 'a pilot' },
    { da: 'fodboldspiller', en: 'a footballer' },
    { da: 'skuespiller', en: 'an actor' },
  ])
  const nowJob = pick([
    { da: 'sygeplejerske', en: 'a nurse' },
    { da: 'pædagog', en: 'a pedagogue' },
  ])

  say(`${lead} er leder af et lille team på et plejecenter i Odense. Teamet har en stor aldersspredning.`, `${lead} manages a small team at a care home in Odense. The team has a big age range.`)
  say(`Den yngste, ${young}, er ${numberToDanish(youngAge)} år, og den ældste, ${old}, er ${numberToDanish(oldAge)}.`, `The youngest, ${young}, is ${youngAge}, and the oldest, ${old}, is ${oldAge}.`)
  say(`Som barn ville ${young} være ${dream.da}, men efter et praktikophold på plejecentret skiftede ${py.sub} mening. Nu uddanner ${py.sub} sig til ${nowJob.da}.`, `As a child ${young} wanted to be ${dream.en}, but after an internship at the care home ${py.en} changed ${py.enHis} mind. Now ${py.en} is training to be ${nowJob.en}.`)
  say(`I år har teamet fået en ny kollega, ${newbie}, som er ansat med løntilskud. ${pn.Sub} har et handicap og kan kun arbejde 20 timer om ugen.`, `This year the team has got a new colleague, ${newbie}, who is employed with a wage subsidy. ${pn.En} has a disability and can only work 20 hours a week.`)
  say(`${old}: Jeg var lidt skeptisk i starten, men ${newbie} er rigtig god til at snakke med beboerne.`, `${old}: I was a bit sceptical at first, but ${newbie} is really good at talking to the residents.`)
  say(`${lead}: Ja, det er derfor, jeg siger, at vi ikke skal være kloner af hinanden.`, `${lead}: Yes, that is why I say we shouldn’t be clones of each other.`)

  const diff = oldAge - youngAge
  return {
    da,
    en,
    questions: [
      {
        q: 'Hvor mange år er der mellem den yngste og den ældste i teamet?',
        answers: [...num(diff), `${diff} år`, `${numberToDanish(diff)} år`],
        full: sentences(`Der er ${numberToDanish(diff)} år mellem {dem|den yngste og den ældste}.`, `${cap(numberToDanish(diff))} år.`, `{${old}|Den ældste} er ${numberToDanish(diff)} år ældre end {${young}|den yngste}.`),
        en: 'How many years are there between the youngest and the oldest in the team?',
      },
      {
        q: `Hvad ville ${young} være som barn?`,
        answers: [dream.da, `${py.sub} ville være ${dream.da}`, `${dream.da} som barn`],
        full: sentences(`{${young}|${py.Sub}} ville være ${dream.da}{| som barn}.`, `Som barn ville {${young}|${py.sub}} være ${dream.da}.`),
        almost: { answers: [nowJob.da, `${py.sub} ville være ${nowJob.da}`], hint: `That is what ${py.sub} is training to be now. What was the childhood dream?` },
        en: `What did ${young} want to be as a child?`,
      },
      {
        q: `Hvad fik ${young} til at skifte mening?`,
        answers: ['et praktikophold', 'praktikopholdet', 'et praktikophold på plejecentret', 'praktikken'],
        full: sentences(`Et praktikophold på plejecentret fik {${py.obj}|${young}} til at skifte mening.`, `{Det gjorde et|Et} praktikophold{| på plejecentret}.`, `{${py.Sub}|${young}} skiftede mening efter et praktikophold{| på plejecentret}.`),
        en: `What made ${young} change ${py.enHis} mind?`,
      },
      {
        q: `Hvem er ansat med løntilskud?`,
        answers: [newbie, `det er ${newbie}`, `${newbie} er`],
        full: sentences(`${newbie} er ansat med løntilskud.`, `Det er ${newbie}{|, den nye kollega}.`),
        en: 'Who is employed with a wage subsidy?',
      },
      {
        q: `Hvad var ${old} i starten?`,
        answers: ['skeptisk', 'lidt skeptisk', `${pronouns('m').sub} var skeptisk`, 'han var lidt skeptisk'],
        full: sentences(`{${old}|Han} var {lidt |}skeptisk{| i starten}.`),
        en: `What was ${old} at first?`,
      },
    ],
  }
}

// ---------- K5: passive, for/fordi, jo/da, money arithmetic ----------

const PASSIVE_ITEMS = [
  { text: 'Pakken ___ i morgen. (levere, blive-passiv, nutid)', a: ['bliver leveret'], en: 'The parcel will be delivered tomorrow.' },
  { text: 'Varerne ___ gratis til døren. (levere, s-passiv)', a: ['leveres'], en: 'The goods are delivered to the door free of charge.' },
  { text: 'Billetter kan ___ på nettet. (købe)', a: ['købes'], en: 'Tickets can be bought online.' },
  { text: 'Min cykel ___ i går. (stjæle, blive-passiv, datid)', a: ['blev stjålet'], en: 'My bike was stolen yesterday.' },
  { text: 'Brugt sofa ___ billigt. (sælge, s-passiv)', a: ['sælges'], en: 'Used sofa for sale cheaply.' },
  { text: 'Huset er allerede ___. (sælge)', a: ['solgt', 'blevet solgt'], en: 'The house has already been sold.' },
  { text: 'Regningen skal ___ inden fredag. (betale)', a: ['betales'], en: 'The bill must be paid before Friday.' },
  { text: 'Jeg ___ snydt, da jeg købte en telefon på nettet. (blive, datid)', a: ['blev'], en: 'I was cheated when I bought a phone online.' },
  { text: 'Der ___ en ny butik i min gade sidste måned. (åbne, blive-passiv, datid)', a: ['blev åbnet'], en: 'A new shop was opened in my street last month.' },
  { text: 'Kagen ___ i ovnen i 30 minutter. (bage, s-passiv)', a: ['bages'], en: 'The cake is baked in the oven for 30 minutes.' },
  { text: 'Pengene kan ___ tilbage inden for 14 dage. (betale)', a: ['betales'], en: 'The money can be paid back within 14 days.' },
  { text: 'Han har aldrig ___ snydt på nettet. (blive)', a: ['blevet', 'været'], en: 'He has never been cheated online.' },
] as const

function passiveDrill(): GeneratedCloze {
  const it = pick(PASSIVE_ITEMS)
  const m = it.text.match(/^(.*?) \((.*)\)$/)!
  return { text: m[1], hint: `(${m[2]})`, en: it.en, answers: [...it.a] }
}

const FOR_FORDI = [
  { first: 'Hun køber brugt tøj', firstEn: 'She buys second-hand clothes', sub: 'hun', adv: 'ikke', verb: 'har', base: 'have', rest: 'råd til nyt', en: 'she can’t afford new' },
  { first: 'Han sparer op', firstEn: 'He is saving up', sub: 'han', adv: 'gerne', verb: 'vil', base: 'ville', rest: 'købe en lejlighed', en: 'he would like to buy a flat' },
  { first: 'Vi prutter altid om prisen', firstEn: 'We always haggle', sub: 'vi', adv: 'næsten altid', verb: 'får', base: 'få', rest: 'en bedre pris', en: 'we nearly always get a better price' },
  { first: 'Jeg handler ikke på nettet', firstEn: 'I don’t shop online', sub: 'jeg', adv: 'engang', verb: 'blev', base: 'blive', rest: 'snydt', en: 'I was once cheated' },
  { first: 'De investerer i grønne aktier', firstEn: 'They invest in green shares', sub: 'de', adv: 'også', verb: 'vil', base: 'ville', rest: 'gøre noget for klimaet', en: 'they also want to do something for the climate' },
] as const

/** for (main clause order) or fordi (subordinate order). */
function forFordiDrill(): GeneratedCloze {
  const it = pick(FOR_FORDI)
  if (randomInt(0, 1) === 0) {
    return { text: `${it.first}, fordi ___ ${it.rest}.`, hint: `(${it.sub} / ${it.base} / ${it.adv})`, en: `${it.firstEn} because ${it.en}.`, answers: [`${it.sub} ${it.adv} ${it.verb}`] }
  }
  return { text: `${it.first}, for ___ ${it.rest}.`, hint: `(${it.sub} / ${it.base} / ${it.adv})`, en: `${it.firstEn}, for ${it.en}.`, answers: [`${it.sub} ${it.verb} ${it.adv}`] }
}

const JO_DA = [
  { text: 'Peter kommer ikke i dag. Han er ___ syg, som du ved.', a: 'jo', en: 'Peter isn’t coming today. He’s ill, as you know.' },
  { text: 'Man skal ___ give drikkepenge, hvis betjeningen er god!', a: 'da', en: 'You really should tip if the service is good!' },
  { text: 'Vi kan ___ ikke alle sammen vinde i lotto.', a: 'jo', en: 'We can’t all win the lottery, after all.' },
  { text: 'Jeg har ___ ikke glemt din fødselsdag! Gaven kommer i morgen.', a: 'da', en: 'I really haven’t forgotten your birthday! The present is coming tomorrow.' },
  { text: 'Det er ___ helt normalt at prutte om prisen på et loppemarked.', a: 'jo', en: 'It is quite normal to haggle at a flea market, you know.' },
  { text: 'Du kan ___ ikke mene, at vi skal betale 200 kroner for en kop kaffe?', a: 'da', en: 'Surely you can’t mean that we should pay 200 kroner for a cup of coffee?' },
] as const

function joDaDrill(): GeneratedCloze {
  const it = pick(JO_DA)
  return { text: it.text, hint: '(jo / da)', en: it.en, answers: [it.a] }
}

/** Money arithmetic: haggling, tips, sharing a bill. */
function moneyDrill(): GeneratedCloze {
  switch (randomInt(0, 2)) {
    case 0: {
      const ask = randomInt(8, 20) * 100
      const off = randomInt(1, 5) * 50
      return { text: `Sælgeren ville have ${ask} kroner for cyklen, men jeg fik prutet prisen ned med ${off} kroner. Jeg betalte ___ kroner.`, hint: '(number)', en: `The seller wanted ${ask} kroner for the bike, but I haggled the price down by ${off} kroner. I paid ${ask - off} kroner.`, answers: num(ask - off) }
    }
    case 1: {
      const bill = randomInt(3, 9) * 100
      const tip = bill / 10
      return { text: `Regningen var på ${bill} kroner, og vi gav 10 procent i drikkepenge. Vi betalte ___ kroner i alt.`, hint: '(number)', en: `The bill was ${bill} kroner, and we gave a 10 per cent tip. We paid ${bill + tip} kroner altogether.`, answers: num(bill + tip) }
    }
    default: {
      const people = randomInt(2, 5)
      const each = randomInt(4, 15) * 100
      const total = people * each
      return { text: `Vi var ${numberToDanish(people)} på ferie, og sommerhuset kostede ${total} kroner. Vi delte udgifterne, så hver person betalte ___ kroner.`, hint: '(number)', en: `There were ${people} of us on holiday, and the cottage cost ${total} kroner. We shared the expenses, so each person paid ${each} kroner.`, answers: num(each) }
    }
  }
}

const K5_BANKS = [
  wordBank(
    1,
    'Handel på nettet',
    'Flere og flere danskere handler på nettet. Det er nemt, og varerne bliver [[leveret]] direkte til døren. Hvis man ikke er tilfreds, kan man som regel [[returnere]] varen inden for 14 dage – det kaldes [[fortrydelsesret]]. Men man skal passe på: Hvis man køber fra lande uden for EU, kan der komme [[told]] og ekstra [[fragt]] oveni prisen. Og hvert år bliver tusindvis af danskere [[snydt]] af falske webshops. Et godt råd er at tjekke [[anmeldelser]], før man køber, og aldrig at [[overføre]] penge til en sælger, man ikke kender.',
    'More and more Danes shop online. It is easy, and the goods are delivered straight to the door. If you aren’t satisfied, you can usually return the item within 14 days – that is called the right of withdrawal. But you have to be careful: if you buy from countries outside the EU, customs duty and extra shipping can be added to the price. And every year thousands of Danes are cheated by fake web shops. A good tip is to check reviews before you buy, and never to transfer money to a seller you don’t know.',
  ),
  wordBank(
    1,
    'En iværksætter',
    'Ella flyttede til Danmark i 2014. Hun fik et godt job som marketingmedarbejder, men hun var tit stresset. Efter tre år besluttede hun at sige sit job op og blive [[iværksætter]]. Sammen med sin kæreste startede hun en lille [[virksomhed]], der laver økologisk øl. "Det var svært at tage [[springet]]," siger hun. "Som [[lønmodtager]] får man løn hver måned, men som [[selvstændig]] ved man aldrig, hvad man tjener." De første år var hårde, men nu er der [[vækst]] i virksomhedens [[omsætning]], og de håber at kunne ansætte en medarbejder. "Til gengæld er jeg min egen [[chef]]," siger Ella og smiler.',
    'Ella moved to Denmark in 2014. She got a good job as a marketing employee, but she was often stressed. After three years she decided to quit her job and become an entrepreneur. Together with her partner she started a small company that makes organic beer. "It was hard to take the plunge," she says. "As an employee you get paid every month, but as a self-employed person you never know what you will earn." The first years were hard, but now the company’s turnover is growing, and they hope to be able to hire an employee. "On the other hand I am my own boss," says Ella, smiling.',
  ),
  wordBank(
    2,
    'Annoncer og skilte',
    'Brugt barnevogn [[sælges>sælge]] billigt – kan [[hentes>hente]] i Valby. Alle varer [[leveres>levere]] gratis ved køb over 500 kroner. Billetterne kan [[købes>købe]] i døren eller på nettet. Cykler, der står her efter 1. april, vil [[blive>blive]] fjernet. Butikken [[blev>blive]] åbnet i 1987 og har [[været>være]] i samme familie lige siden. Hos os [[bliver>blive]] alle kager bagt på stedet hver morgen.',
    'Used pram for sale cheaply – can be picked up in Valby. All goods are delivered free of charge on purchases over 500 kroner. Tickets can be bought at the door or online. Bikes left here after 1 April will be removed. The shop was opened in 1987 and has been in the same family ever since. Here all cakes are baked on the spot every morning.',
    ['købte'],
  ),
  wordBank(
    2,
    'Snydt på nettet',
    'Sidste år [[fandt>finde]] Clara en næsten ny cykel til salg på nettet. Den kostede kun 1.500 kroner, og sælgeren [[skrev>skrive]], at han boede i Aalborg, så cyklen skulle [[sendes>sende]]. Clara [[overførte>overføre]] pengene med det samme. Men cyklen kom aldrig, og sælgeren svarede ikke længere på hendes beskeder. Hun var blevet [[snydt>snyde]]. "Jeg følte mig så dum," siger hun. Nu [[køber>købe]] hun kun brugte ting, hun selv kan se og [[hente>hente]] – og hun er blevet rigtig god til at [[prutte>prutte]] om prisen.',
    'Last year Clara found an almost new bike for sale online. It only cost 1,500 kroner, and the seller wrote that he lived in Aalborg, so the bike had to be sent. Clara transferred the money immediately. But the bike never came, and the seller stopped answering her messages. She had been cheated. "I felt so stupid," she says. Now she only buys used things she can see and pick up herself – and she has become really good at haggling.',
    ['sælge'],
  ),
]

/** Money in everyday life: cheated online, haggling at a flea market, a start-up's turnover. */
function moneyStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const sexA: Sex = pick(['f', 'm'])
  const pa = pronouns(sexA)
  const a = draw(sexA)
  const sexB: Sex = pick(['f', 'm'])
  const pb = pronouns(sexB)
  const b = draw(sexB)
  const lost = randomInt(6, 15) * 100
  const ask = randomInt(12, 20) * 100
  const paid = ask - randomInt(2, 6) * 100
  const before = randomInt(2, 5) * 100000
  const growth = randomInt(1, 3) * 100000
  const product = pick([
    { da: 'økologisk is', en: 'organic ice cream' },
    { da: 'brugte møbler', en: 'used furniture' },
    { da: 'hjemmelavet sæbe', en: 'homemade soap' },
  ])

  say(`Sidste forår købte ${a} en brugt cykel på nettet. ${pa.Sub} overførte ${lost} kroner til sælgeren, men cyklen blev aldrig sendt. ${pa.Sub} var blevet snydt.`, `Last spring ${a} bought a used bike online. ${pa.En} transferred ${lost} kroner to the seller, but the bike was never sent. ${pa.En} had been cheated.`)
  say(`Nu køber ${a} kun ting, ${pa.sub} selv kan hente. I weekenden fandt ${pa.sub} en cykel på et loppemarked. Sælgeren ville have ${ask} kroner, men ${a} prutede prisen ned til ${paid} kroner.`, `Now ${a} only buys things ${pa.en} can pick up ${pa.en === 'she' ? 'herself' : 'himself'}. At the weekend ${pa.en} found a bike at a flea market. The seller wanted ${ask} kroner, but ${a} haggled the price down to ${paid} kroner.`)
  say(`${genitive(a)} bedste ven, ${b}, er iværksætter. ${pb.Sub} har en lille virksomhed, der sælger ${product.da}.`, `${genitive(a)} best friend, ${b}, is an entrepreneur. ${pb.En} has a small company that sells ${product.en}.`)
  say(`Sidste år havde virksomheden en omsætning på ${before.toLocaleString('da-DK')} kroner, og i år er den steget med ${growth.toLocaleString('da-DK')} kroner.`, `Last year the company had a turnover of ${before.toLocaleString('en-GB')} kroner, and this year it has risen by ${growth.toLocaleString('en-GB')} kroner.`)
  say(`${b}: Det skal fejres! Jeg giver middag i aften.`, `${b}: That calls for a celebration! Dinner is on me tonight.`)
  say(`${a}: Så giver jeg drikkepengene. Tjenerne fortjener jo også lidt.`, `${a}: Then I’ll pay the tip. The waiters deserve a little too, after all.`)

  const saved = ask - paid
  const nowTurnover = before + growth
  return {
    da,
    en,
    questions: [
      {
        q: `Hvor mange penge sparede ${a} ved at prutte om prisen?`,
        answers: [...num(saved), `${saved} kroner`, `${saved} kr`],
        full: sentences(`{${a}|${pa.Sub}} sparede ${numberToDanish(saved)} kroner.`, `${cap(numberToDanish(saved))} kroner.`, `{${a}|${pa.Sub}} sparede ${saved} kroner.`, `${saved} kroner.`),
        almost: { answers: [...num(paid), `${paid} kroner`], hint: 'That is what the bike cost. How much less than the seller wanted?' },
        en: `How much money did ${a} save by haggling?`,
      },
      {
        q: `Hvad gik der galt, da ${a} købte en cykel på nettet?`,
        answers: ['cyklen blev aldrig sendt', `${pa.sub} blev snydt`, `${pa.sub} var blevet snydt`, 'cyklen kom aldrig'],
        full: sentences(`Cyklen blev aldrig sendt{|, så ${pa.sub} var blevet snydt}.`, `{${a}|${pa.Sub}} {blev|var blevet} snydt{|, for cyklen blev aldrig sendt}.`, `Cyklen kom aldrig.`),
        en: `What went wrong when ${a} bought a bike online?`,
      },
      {
        q: `Hvad sælger ${genitive(b)} virksomhed?`,
        answers: [product.da, `den sælger ${product.da}`, `virksomheden sælger ${product.da}`],
        full: sentences(`{Den|${cap(genitive(b))} virksomhed|Virksomheden} sælger ${product.da}.`, `${cap(product.da)}.`),
        en: `What does ${genitive(b)} company sell?`,
      },
      {
        q: 'Hvor stor er virksomhedens omsætning i år?',
        answers: [String(nowTurnover), `${nowTurnover} kroner`, nowTurnover.toLocaleString('da-DK'), `${nowTurnover.toLocaleString('da-DK')} kroner`],
        full: sentences(`Den er på ${nowTurnover.toLocaleString('da-DK')} kroner.`, `{Omsætningen|Den} er på ${nowTurnover} kroner.`, `${nowTurnover.toLocaleString('da-DK')} kroner.`, `${nowTurnover} kroner.`),
        almost: { answers: [String(before), String(growth)], hint: 'Last year’s turnover plus the increase.' },
        en: 'How big is the company’s turnover this year?',
      },
      {
        q: 'Hvem betaler drikkepengene?',
        answers: [a, `det gør ${a}`, `${a} betaler dem`],
        full: sentences(`Det gør ${a}.`, `${a} betaler {dem|drikkepengene}.`),
        almost: { answers: [b, `det gør ${b}`], hint: `${b} pays for the dinner. Who pays the tip?` },
        en: 'Who pays the tip?',
      },
    ],
  }
}

// ---------- K6: al/hel, object pronouns, sin/hans, irregular past ----------

const AL_HEL_NOUNS = [
  { da: 'tid', g: 'en', en: 'time', count: false },
  { da: 'dag', g: 'en', en: 'day', count: true },
  { da: 'uge', g: 'en', en: 'week', count: true },
  { da: 'år', g: 'et', en: 'year', count: true },
  { da: 'weekend', g: 'en', en: 'weekend', count: true },
  { da: 'aften', g: 'en', en: 'evening', count: true },
] as const

/** al/alt/alle and hel/helt/hele. */
function alHelDrill(): GeneratedCloze {
  switch (randomInt(0, 4)) {
    case 0: {
      const n = pick(AL_HEL_NOUNS.filter((x) => x.count && x.da !== 'år' && x.da !== 'uge'))
      return { text: `Hun sad med mobilen ${n.g} ___ ${n.da}.`, hint: '(hel)', en: `She sat with her phone a whole ${n.en}.`, answers: ['hel'] }
    }
    case 1: {
      const n = pick(AL_HEL_NOUNS.filter((x) => x.count))
      const def = n.da === 'år' ? 'året' : n.da === 'uge' ? 'ugen' : n.da === 'aften' ? 'aftenen' : `${n.da}en`
      return { text: `Han har gamet ___ ${def}.`, hint: '(hel)', en: `He has been gaming the whole ${n.en}.`, answers: ['hele'] }
    }
    case 2:
      return pick([
        { text: 'Næsten ___ min fritid går med sociale medier.', hint: '(al)', en: 'Almost all my free time goes on social media.', answers: ['al'] },
        { text: 'Jeg har brugt ___ mine penge på et nyt spil.', hint: '(al)', en: 'I have spent all my money on a new game.', answers: ['alle'] },
        { text: 'Man skal ikke tro på ___, man læser på nettet.', hint: '(al)', en: 'You shouldn’t believe everything you read online.', answers: ['alt'] },
        { text: '___ mine venner har TikTok.', hint: '(al)', en: 'All my friends have TikTok.', answers: ['alle'] },
        { text: 'Hvor har du ___ det tøj fra?', hint: '(al)', en: 'Where did you get all those clothes from?', answers: ['alt'] },
        { text: 'Han spildte ___ den tid på at scrolle.', hint: '(al)', en: 'He wasted all that time scrolling.', answers: ['al'] },
      ] as GeneratedCloze[])
    case 3:
      return pick([
        { text: 'Jeg er ___ enig med dig.', hint: '(hel)', en: 'I completely agree with you.', answers: ['helt'] },
        { text: 'Hun tjekker sin telefon ___ tiden.', hint: '(hel)', en: 'She checks her phone all the time.', answers: ['hele'] },
        { text: '___ familien ser nyheder sammen kl. 19.', hint: '(hel)', en: 'The whole family watches the news together at 7 pm.', answers: ['hele'] },
        { text: 'Det er ___ fint, at du ikke vil være på Facebook.', hint: '(hel)', en: 'It is totally fine that you don’t want to be on Facebook.', answers: ['helt'] },
      ] as GeneratedCloze[])
    default:
      return pick([
        { text: 'Er der nogen, der har set ___ den nye serie?', hint: '(hel)', en: 'Has anyone seen the whole new series?', answers: ['hele'] },
        { text: '___ er gratis på biblioteket.', hint: '(al)', en: 'Everything is free at the library.', answers: ['alt'] },
        { text: '___ har en mobil nu om dage.', hint: '(al)', en: 'Everybody has a mobile nowadays.', answers: ['alle'] },
      ] as GeneratedCloze[])
  }
}

/** Object pronouns: ham, hende, dem, os, jer. */
function objectPronounDrill(): GeneratedCloze {
  const sex: Sex = pick(['f', 'm'])
  const name = nameDrawer()(sex)
  const p = pronouns(sex)
  switch (randomInt(0, 3)) {
    case 0:
      return { text: `Kender du ${name}? – Ja, jeg følger ___ på Instagram.`, hint: `(${p.sub})`, en: `Do you know ${name}? – Yes, I follow ${p.enObj} on Instagram.`, answers: [p.obj] }
    case 1:
      return { text: `Hvor er mine høretelefoner? Har du set ___?`, hint: '(de)', en: 'Where are my headphones? Have you seen them?', answers: ['dem'] }
    case 2:
      return { text: `Vi skrev til ${name}, men ${p.sub} har ikke svaret ___ endnu.`, hint: '(vi)', en: `We wrote to ${name}, but ${p.en} hasn’t answered us yet.`, answers: ['os'] }
    default:
      return { text: `I to er så gode til at game. Må jeg spille med ___?`, hint: '(I)', en: 'You two are so good at gaming. May I play with you?', answers: ['jer'] }
  }
}

const MEDIA_OWN = [
  { da: 'billeder', g: 'pl', en: 'pictures', verb: 'deler', verbEn: 'shares' },
  { da: 'telefon', g: 'en', en: 'phone', verb: 'tjekker', verbEn: 'checks' },
  { da: 'profil', g: 'en', en: 'profile', verb: 'opdaterer', verbEn: 'updates' },
  { da: 'feed', g: 'et', en: 'feed', verb: 'scroller gennem', verbEn: 'scrolls through' },
] as const

/** sin/sit/sine or hans/hendes in the media chapter. */
function sinHansDrillK6(): GeneratedCloze {
  const sex: Sex = pick(['f', 'm'])
  const name = nameDrawer()(sex)
  const p = pronouns(sex)
  const t = pick(MEDIA_OWN)
  const own = t.g === 'pl' ? 'sine' : t.g === 'et' ? 'sit' : 'sin'
  if (randomInt(0, 2) > 0) {
    return { text: `${name} ${t.verb} ___ ${t.da} hver dag.`, hint: `(${p.enHis} own)`, en: `${name} ${t.verbEn} ${p.enHis} ${t.en} every day.`, answers: [own] }
  }
  return { text: `${name} og ___ venner gamer hver fredag aften.`, hint: `(${p.enHis})`, en: `${name} and ${p.enHis} friends game every Friday evening.`, answers: [p.his] }
}

const IRREGULAR_PAST = [
  { base: 'se', past: 'så', rest: 'en dokumentar om misinformation', en: 'watched a documentary about misinformation' },
  { base: 'skrive', past: 'skrev', rest: 'et langt opslag om klimaet', en: 'wrote a long post about the climate' },
  { base: 'tage', past: 'tog', rest: 'en pause fra sociale medier', en: 'took a break from social media' },
  { base: 'give', past: 'gav', rest: 'sin søn en ny telefon', en: 'gave her son a new phone' },
  { base: 'finde', past: 'fandt', rest: 'en fejl i artiklen', en: 'found a mistake in the article' },
  { base: 'sige', past: 'sagde', rest: 'farvel til Facebook', en: 'said goodbye to Facebook' },
  { base: 'vide', past: 'vidste', rest: 'ikke, at nyheden var falsk', en: 'didn’t know that the news was fake' },
  { base: 'læse', past: 'læste', rest: 'avisen på mobilen', en: 'read the newspaper on her phone' },
] as const

function irregularPastDrill(): GeneratedCloze {
  const v = pick(IRREGULAR_PAST)
  return { text: `I går ___ min mor ${v.rest}.`, hint: `(${v.base})`, en: `Yesterday my mother ${v.en}.`, answers: [v.past] }
}

const K6_BANKS = [
  wordBank(
    1,
    'Hvordan følger du med?',
    'Peter er 67 og har [[abonneret]] på den samme avis i 40 år. Han læser den hver morgen, fordi han synes, den er [[troværdig]] og giver ham god [[baggrundsviden]]. Hans datter Laura følger [[derimod]] mest med i nyhederne på sociale medier. Hun [[skimmer]] overskrifterne på vej til arbejde, men hun læser sjældent hele artiklen. "Jeg ved godt, at der bliver spredt meget [[misinformation]]," siger hun. "Derfor prøver jeg at tjekke, hvem [[kilden]] er." Af og til [[orker]] hun slet ikke nyheder. "Det kan være så [[overvældende]] med alle de dårlige nyheder."',
    'Peter is 67 and has subscribed to the same newspaper for 40 years. He reads it every morning because he thinks it is trustworthy and gives him good background knowledge. His daughter Laura, on the other hand, mostly follows the news on social media. She skims the headlines on the way to work, but she rarely reads the whole article. "I know a lot of misinformation is spread," she says. "That is why I try to check who the source is." Now and then she can’t face the news at all. "It can be so overwhelming with all the bad news."',
  ),
  wordBank(
    1,
    'Hvorfor gamer børn?',
    'Mange forældre er bekymrede for, at deres børn bruger for meget [[skærmtid]]. Men forskere siger, at gaming også har positive sider. Børnene er en del af et [[fællesskab]], og de lærer at samarbejde og løse problemer. Mange [[gamer]] sammen med deres venner, selvom de sidder hjemme hver for sig. Det er [[først]] og fremmest det sociale, der er vigtigt for dem. Til [[gengæld]] kan det blive et problem, hvis børnene bliver [[afhængige]] og ikke kan stoppe. "Det handler om at finde en balance," siger en forsker. "Og forældre skal være [[kritiske]] over for spil, der koster penge."',
    'Many parents are worried that their children have too much screen time. But researchers say that gaming also has positive sides. The children are part of a community, and they learn to cooperate and solve problems. Many game with their friends, even though they are sitting at home each on their own. First and foremost it is the social side that matters to them. On the other hand it can become a problem if the children become addicted and can’t stop. "It is about finding a balance," says a researcher. "And parents should be critical of games that cost money."',
  ),
  wordBank(
    2,
    'Al og hel',
    'Min lillesøster brugte en [[hel>hel]] time på TikTok i går aftes. Næsten [[al>al]] hendes fritid går med sociale medier. Hun siger, at [[alle>al]] hendes venner gør det samme, og at hun ikke vil gå glip af noget. Jeg forstår hende godt, men jeg synes, det er [[helt>hel]] vildt, hvor meget tid de bruger. Sidste måned holdt jeg en pause fra sociale medier en [[hel>hel]] uge, og jeg sov meget bedre hele ugen. Man behøver jo ikke at vide [[alt>al]], hvad der sker i [[hele>hel]] verden, hvert eneste minut.',
    'My little sister spent a whole hour on TikTok last night. Almost all her free time goes on social media. She says that all her friends do the same and that she doesn’t want to miss out. I understand her, but I think it is completely crazy how much time they spend. Last month I took a break from social media for a whole week, and I slept much better the whole week. You don’t need to know everything that happens in the whole world every single minute.',
  ),
  wordBank(
    2,
    '48 timer uden sociale medier',
    'I sidste uge [[tog>tage]] Ahmed en udfordring op: 48 timer helt uden sociale medier. Han [[slettede>slette]] apps på sin telefon og [[gav>give]] den til sin kæreste. "Den første dag [[var>være]] svær," fortæller han. "Jeg tog mig selv i at række ud efter telefonen hele tiden." Men dag to [[blev>blive]] bedre. Han [[læste>læse]] en bog, gik en lang tur og ringede til sin mormor. "Jeg [[vidste>vide]] ikke, hvor meget tid jeg brugte på at scrolle," siger han. "Nu har jeg [[sat>sætte]] en grænse på en time om dagen."',
    'Last week Ahmed took on a challenge: 48 hours completely without social media. He deleted the apps on his phone and gave it to his girlfriend. "The first day was hard," he says. "I caught myself reaching for the phone all the time." But day two got better. He read a book, went for a long walk and called his grandmother. "I didn’t know how much time I spent scrolling," he says. "Now I have set a limit of one hour a day."',
    ['finde'],
  ),
]

/** A family and screens: who follows which news, screen time arithmetic, a digital detox. */
function screenStory(): Story {
  const { da, en, say } = storyWriter()
  const draw = nameDrawer()
  const mother = draw('f')
  const father = draw('m')
  const sexK: Sex = pick(['f', 'm'])
  const kid = draw(sexK)
  const pk = pronouns(sexK)
  const kidAge = randomInt(12, 16)
  const weekday = pick([2, 3]) // hours a weekday
  const weekend = weekday + randomInt(1, 3)
  const total = weekday * 5 + weekend * 2
  const paper = pick(['Politiken', 'Jyllands-Posten', 'Berlingske'])

  say(`${mother} og ${father} har en ${pk.sub === 'hun' ? 'datter' : 'søn'}, ${kid}, på ${numberToDanish(kidAge)} år.`, `${mother} and ${father} have a ${sexK === 'f' ? 'daughter' : 'son'}, ${kid}, aged ${kidAge}.`)
  say(`${father} læser ${paper} hver morgen og ser nyhederne på DR om aftenen. ${mother} derimod får de fleste nyheder fra sociale medier og podcasts.`, `${father} reads ${paper} every morning and watches the news on DR in the evening. ${mother}, on the other hand, gets most of her news from social media and podcasts.`)
  say(`${kid} gamer med sine venner ${numberToDanish(weekday)} timer hver hverdag og ${numberToDanish(weekend)} timer om dagen i weekenden.`, `${kid} games with ${pk.enHis} friends ${weekday} hours every weekday and ${weekend} hours a day at the weekend.`)
  say(`${mother} er bekymret, fordi ${kid} sover dårligt og har svært ved at koncentrere sig i skolen.`, `${mother} is worried because ${kid} sleeps badly and finds it hard to concentrate at school.`)
  say(`Familien beslutter at holde en skærmfri weekend. Alle afleverer deres telefoner i en kasse fredag aften.`, `The family decides to have a screen-free weekend. Everyone hands in their phones in a box on Friday evening.`)
  say(`${kid}: Det var faktisk ret hyggeligt. Men næste gang vil jeg have lov til at game lørdag aften!`, `${kid}: It was actually quite nice. But next time I want to be allowed to game on Saturday evening!`)

  return {
    da,
    en,
    questions: [
      {
        q: `Hvor mange timer gamer ${kid} på en uge?`,
        answers: [...num(total), `${total} timer`, `${numberToDanish(total)} timer`],
        full: sentences(`{${kid}|${pk.Sub}} gamer ${numberToDanish(total)} timer{| på en uge| om ugen}.`, `${cap(numberToDanish(total))} timer{| om ugen}.`),
        almost: { answers: [...num(weekday * 7), ...num(weekday + weekend)], hint: 'Five weekdays and two days at the weekend.' },
        en: `How many hours does ${kid} game in a week?`,
      },
      {
        q: 'Hvem læser en avis hver morgen?',
        answers: [father, `det gør ${father}`, `${father} læser ${paper}`],
        full: sentences(`Det gør ${father}.`, `${father} læser {en avis|${paper}} hver morgen.`),
        almost: { answers: [mother, `det gør ${mother}`], hint: `${mother} gets her news from social media and podcasts.` },
        en: 'Who reads a newspaper every morning?',
      },
      {
        q: `Hvorfor er ${mother} bekymret?`,
        answers: [`fordi ${kid} sover dårligt`, `${kid} sover dårligt`, `fordi ${pk.sub} sover dårligt`, `fordi ${pk.sub} har svært ved at koncentrere sig`],
        full: sentences(
          `Fordi {${kid}|${pk.sub}} sover dårligt{| og har svært ved at koncentrere sig i skolen}.`,
          `{${mother}|Hun} er bekymret, fordi {${kid}|${pk.sub}} sover dårligt{| og har svært ved at koncentrere sig}.`,
          `Fordi {${kid}|${pk.sub}} har svært ved at koncentrere sig{| i skolen}.`,
        ),
        en: `Why is ${mother} worried?`,
      },
      {
        q: 'Hvad gør familien med telefonerne fredag aften?',
        answers: ['de afleverer dem i en kasse', 'afleverer dem i en kasse', 'lægger dem i en kasse', 'de lægger dem i en kasse'],
        full: sentences(`De afleverer dem i en kasse.`, `{Alle|De} afleverer {deres telefoner|dem} i en kasse.`, `De lægger {dem|telefonerne} i en kasse.`),
        en: 'What does the family do with the phones on Friday evening?',
      },
      {
        q: `Hvad vil ${kid} have lov til næste gang?`,
        answers: ['at game lørdag aften', 'game lørdag aften', `${pk.sub} vil game lørdag aften`, 'at game om lørdagen'],
        full: sentences(`{${kid}|${pk.Sub}} vil have lov til at game lørdag aften.`, `At game lørdag aften.`, `{${pk.Sub}|${kid}} vil gerne game lørdag aften.`),
        almost: { answers: ['game hele weekenden'], hint: 'Only one evening.' },
        en: `What does ${kid} want to be allowed to do next time?`,
      },
    ],
  }
}

export const dtg4p4: UnitContent = {
  sessionWords: 6,
  drills: [stateChangeDrill, stateChangeDrill, infinitiveDrill, forTilAtDrill],
  story: teamStory,
  wordBanks: K4_BANKS,
}

export const dtg4p5: UnitContent = {
  sessionWords: 6,
  drills: [passiveDrill, passiveDrill, forFordiDrill, joDaDrill, moneyDrill],
  story: moneyStory,
  wordBanks: K5_BANKS,
}

export const dtg4p6: UnitContent = {
  sessionWords: 6,
  drills: [alHelDrill, alHelDrill, objectPronounDrill, sinHansDrillK6, irregularPastDrill],
  story: screenStory,
  wordBanks: K6_BANKS,
}

// ---------- Grammar units ----------

const GRAMMAR_BANKS = {
  passiv: [
    wordBank(
      1,
      'Små annoncer',
      'Næsten ny sofa [[sælges]] – kan afhentes i Vanløse. Værelse [[udlejes]] til rolig studerende. Alle varer [[leveres]] gratis inden for tre dage. Billetter kan [[købes]] i døren eller på nettet. Cykler, der står her efter fredag, vil [[blive]] fjernet. Hunde [[skal]] føres i snor. Opslag må ikke [[fjernes]] før den 1. juni. Kagerne [[bages]] hver morgen i vores eget bageri.',
      'Almost new sofa for sale – can be picked up in Vanløse. Room to let to a quiet student. All goods are delivered free within three days. Tickets can be bought at the door or online. Bikes left here after Friday will be removed. Dogs must be kept on a lead. Notices must not be removed before 1 June. The cakes are baked every morning in our own bakery.',
    ),
    wordBank(
      2,
      'Indbrud',
      'I nat [[blev>blive]] der brudt ind i tre lejligheder i vores opgang. Der [[blev>blive]] stjålet både computere, smykker og kontanter. Hos min nabo var hoveddøren [[blevet>blive]] brudt op, og alle skufferne var [[tømt>tømme]]. Politiet [[blev>blive]] tilkaldt klokken seks i morges. "Sådan nogle sager [[efterforskes>efterforske]] altid grundigt," siger en betjent. Beboerne opfordres til at holde døren låst, og alle mistænkelige personer bør [[meldes>melde]] til politiet.',
      'Last night three flats in our stairwell were broken into. Computers, jewellery and cash were stolen. At my neighbour’s the front door had been forced open, and all the drawers had been emptied. The police were called at six this morning. "Cases like that are always investigated thoroughly," says an officer. Residents are urged to keep the door locked, and all suspicious persons should be reported to the police.',
      ['stjæle'],
    ),
  ],
  alHel: [
    wordBank(
      1,
      'Juleferien',
      'I juleferien var [[hele]] familien samlet hos min mormor. Vi spiste [[al]] den gode mad, hun havde lavet, og bagefter var [[alle]] mætte. Min onkel snakkede om politik en [[hel]] time, og det var lidt kedeligt. Om aftenen så vi en film, og [[alt]] var hyggeligt. Vi blev der et [[helt]] døgn, før vi kørte hjem. Mormor siger, at hun er glad for, at vi kom – også selvom vi spiste [[alle]] småkagerne.',
      'In the Christmas holiday the whole family gathered at my grandmother’s. We ate all the good food she had made, and afterwards everybody was full. My uncle talked about politics for a whole hour, and that was a bit boring. In the evening we watched a film, and everything was cosy. We stayed there a whole day and night before we drove home. Grandma says she is happy we came – even though we ate all the biscuits.',
    ),
    wordBank(
      2,
      'Flytning',
      'Vi har brugt [[hele>hel]] weekenden på at flytte. Vi pakkede [[alt>al]] vores tøj i kasser, og [[alle>al]] vores venner hjalp med at bære. Det tog en [[hel>hel]] dag bare at få sofaen ned ad trappen! Om aftenen var vi [[helt>hel]] færdige. Nu står der kasser i [[hele>hel]] lejligheden, men vi er [[alle>al]] sammen glade for vores nye hjem.',
      'We have spent the whole weekend moving. We packed all our clothes in boxes, and all our friends helped carry. It took a whole day just to get the sofa down the stairs! In the evening we were completely exhausted. Now there are boxes all over the flat, but we are all happy with our new home.',
    ),
  ],
  vaereBlive: [
    wordBank(
      2,
      'En ny begyndelse',
      'Da Amira kom til Danmark i 2018, [[var>være]] hun 27 år. Hun [[havde>have]] en uddannelse som lærer fra Syrien, men hun kunne ikke tale dansk. Det første år [[var>være]] svært, men hun [[fik>få]] hurtigt nye venner på sprogskolen. I 2021 [[blev>blive]] hun ansat på en skole i Vejle, og nu [[er>være]] hun lærer i en 3. klasse. "Jeg har [[fået>få]] et godt liv her," siger hun. "Og jeg er [[blevet>blive]] meget bedre til at cykle i regnvejr!"',
      'When Amira came to Denmark in 2018, she was 27. She had a teacher’s degree from Syria, but she couldn’t speak Danish. The first year was hard, but she quickly made new friends at the language school. In 2021 she was employed at a school in Vejle, and now she teaches a 3rd grade class. "I have got a good life here," she says. "And I have become much better at cycling in the rain!"',
    ),
  ],
  infinitiv: [
    wordBank(
      1,
      'Gode forsætter',
      'Til nytår besluttede jeg at holde op med [[at]] spise slik. Jeg ville også gerne [[løbe]] tre gange om ugen. Det gik fint i en uge, men så gad jeg ikke [[løbe]] i regnvejr. Min kæreste prøvede [[at]] motivere mig, men det er svært [[at]] komme ud af døren, når det er mørkt. Nu har jeg købt et årskort til svømmehallen [[for]] at have en undskyldning mindre. Har du lyst [[til]] at tage med? Lad os bare [[prøve]] på søndag!',
      'At New Year I decided to stop eating sweets. I also wanted to run three times a week. It went fine for a week, but then I couldn’t be bothered to run in the rain. My partner tried to motivate me, but it is hard to get out of the door when it is dark. Now I have bought an annual pass for the swimming pool to have one excuse less. Do you feel like coming along? Let’s just try on Sunday!',
    ),
  ],
  konjunktioner: [
    wordBank(
      1,
      'Ella bliver iværksætter',
      'Ella flyttede til Danmark i 2014 for at bo sammen med sin kæreste, [[og]] hun blev hurtigt glad for at være her, [[selvom]] det var svært at lære sproget. Hun fik et godt job, [[men]] hun var ofte stresset. Hun sagde op, [[da]] hun havde været der i tre år. Det var ikke et svært valg, [[for]] hun havde altid drømt om at blive iværksætter. Arbejdsdagene er ikke blevet kortere, [[end]] de var før, men nu kan hun selv bestemme, [[hvornår]] hun holder fri. [[Hvis]] det går godt, vil de snart ansætte en medarbejder.',
      'Ella moved to Denmark in 2014 to live with her partner, and she quickly came to like being here, even though it was hard to learn the language. She got a good job, but she was often stressed. She quit when she had been there for three years. It wasn’t a hard choice, for she had always dreamt of becoming an entrepreneur. The working days haven’t got shorter than they were before, but now she can decide herself when she takes time off. If things go well, they will soon hire an employee.',
      ['fordi'],
    ),
  ],
}

/** jo or da, and for or fordi together, for the conjunctions unit. */
const CONJ_ITEMS = [
  { text: 'Vi blev hjemme, ___ det regnede.', a: ['fordi', 'for'], en: 'We stayed at home because it was raining.', hint: '(because)' },
  { text: 'Jeg ringer, ___ jeg kommer hjem.', a: ['når'], en: 'I will call when I get home.', hint: '(when)' },
  { text: '___ du har tid, kan du hjælpe mig.', a: ['hvis'], en: 'If you have time, you can help me.', hint: '(if)' },
  { text: 'Hun er ældre, ___ hun ser ud.', a: ['end'], en: 'She is older than she looks.', hint: '(than)' },
  { text: 'Han gik i seng, ___ han ikke var træt.', a: ['selvom', 'selv om'], en: 'He went to bed even though he wasn’t tired.', hint: '(even though)' },
  { text: 'Jeg ved ikke, ___ hun kommer i aften.', a: ['om'], en: 'I don’t know whether she is coming tonight.', hint: '(whether)' },
  { text: 'Det var sent, ___ vi tog en taxa hjem.', a: ['så'], en: 'It was late, so we took a taxi home.', hint: '(so)' },
  { text: 'Han lavede mad, ___ hun gik i bad.', a: ['mens'], en: 'He cooked while she had a shower.', hint: '(while)' },
] as const

function conjunctionDrill(): GeneratedCloze {
  const it = pick(CONJ_ITEMS)
  return { text: it.text, hint: it.hint, en: it.en, answers: [...it.a] }
}

export const dtg4Passiv: UnitContent = {
  sessionWords: 3,
  drills: [passiveDrill, passiveDrill, passiveDrill],
  wordBanks: GRAMMAR_BANKS.passiv,
}

export const dtg4AlHel: UnitContent = {
  sessionWords: 3,
  drills: [alHelDrill, alHelDrill, alHelDrill],
  wordBanks: GRAMMAR_BANKS.alHel,
}

export const dtg4VaereBlive: UnitContent = {
  sessionWords: 3,
  drills: [stateChangeDrill, stateChangeDrill, stateChangeDrill],
  wordBanks: GRAMMAR_BANKS.vaereBlive,
}

export const dtg4Infinitiv: UnitContent = {
  sessionWords: 3,
  drills: [infinitiveDrill, infinitiveDrill, forTilAtDrill],
  wordBanks: GRAMMAR_BANKS.infinitiv,
}

export const dtg4Konjunktioner: UnitContent = {
  sessionWords: 3,
  drills: [forFordiDrill, joDaDrill, conjunctionDrill],
  wordBanks: GRAMMAR_BANKS.konjunktioner,
}
