import { DTG1_BOOK, DTG1_UNITS } from './dtg1'
import { DTG2_GRAMMAR_UNITS, DTG2_UNITS } from './dtg2'
import { DTG4_GRAMMAR_UNITS, DTG4_UNITS } from './dtg4'
import { DTG1_GRAMMAR, DTG1_GRAMMAR_UNITS } from './dtg1Grammar'
import { JOBS } from './jobs'
import { QUESTION_WORDS_UNIT } from './questionWords'
import type { Unit } from './types'

// Original learning content for a general A1–A2 path.
// Each unit has vocabulary, a short grammar focus and fill-in-the-gap sentences.

export function wordId(unitId: string, da: string): string {
  return `${unitId}:${da}`
}

// The first, general topic units. Most of them now live on inside the Danish to Go units (see
// MERGED_INTO below); pronouns, numbers and jobs stay as units of their own.
const TOPIC_UNITS: Unit[] = [
  {
    id: 'hej',
    title: 'Hej!',
    titleEn: 'Greetings and introductions',
    intro: 'Say hello and goodbye, introduce yourself and ask others where they come from. You practise the present tense (-r) and the most common question words.',
    level: 'A1',
    emoji: '👋',
    grammar: {
      title: 'Personal pronouns and the present tense',
      points: [
        'Pronouns: jeg (I), du (you), han (he), hun (she), vi (we), I (you, plural), de (they).',
        'Danish verbs do not change with the person. Add -r to the infinitive: at hedde → jeg hedder, du hedder, vi hedder.',
        'Questions start with the verb or a question word: Hedder du Anna? Hvad hedder du?',
      ],
    },
    words: [
      { da: 'hej', en: 'hi / hello' },
      { da: 'goddag', en: 'good day (formal hello)' },
      { da: 'godmorgen', en: 'good morning' },
      { da: 'godaften', en: 'good evening' },
      { da: 'godnat', en: 'good night' },
      { da: 'farvel', en: 'goodbye' },
      { da: 'tak', en: 'thanks' },
      { da: 'mange tak', en: 'thank you very much' },
      { da: 'undskyld', en: 'sorry / excuse me' },
      { da: 'ja', en: 'yes' },
      { da: 'nej', en: 'no' },
      { da: 'velkommen', en: 'welcome' },
      { da: 'at hedde', en: 'to be called' },
      { da: 'at komme fra', en: 'to come from' },
      { da: 'at bo', en: 'to live (somewhere)' },
    ],
    cloze: [
      { text: 'Jeg ___ Lukas.', answers: ['hedder'], en: 'My name is Lukas.' },
      { text: 'Hvad hedder ___?', answers: ['du'], en: 'What is your name?' },
      { text: 'Hvor ___ du fra?', answers: ['kommer'], en: 'Where do you come from?' },
      { text: 'Jeg ___ i København.', answers: ['bor'], en: 'I live in Copenhagen.' },
      { text: 'Mange ___!', answers: ['tak'], en: 'Thank you very much!' },
      { text: '___ bor i Aarhus.', answers: ['hun'], en: 'She lives in Aarhus.', hint: '(she)' },
    ],
    questions: [
      { q: 'Hvad siger man om morgenen?', answers: ['godmorgen'], en: 'What do you say in the morning?' },
      { q: 'Hvad siger man om aftenen, før man går i seng?', answers: ['godnat'], en: 'What do you say in the evening before going to bed?' },
      { q: 'Hvad siger man, når man går?', answers: ['farvel', 'hej hej'], en: 'What do you say when you leave?' },
      { q: 'Hvad er det modsatte af ja?', answers: ['nej'], en: 'What is the opposite of yes?' },
      { q: 'Hvad siger man, når man får en gave?', answers: ['tak', 'mange tak', 'tusind tak'], en: 'What do you say when you get a present?' },
      { q: 'Hvad siger man, når man kommer for sent?', answers: ['undskyld'], en: 'What do you say when you are late?' },
      { q: 'Hvad siger man til en gæst, der kommer ind?', answers: ['velkommen'], en: 'What do you say to a guest who comes in?' },
    ],
  },
  {
    id: 'pronomen',
    title: 'Pronominer',
    titleEn: 'Pronouns',
    intro: 'Who is who: jeg/mig, han/ham, min/mit/mine and the tricky sin/sit/sine. Read the table first, then fill in the right form.',
    level: 'A1',
    emoji: '🙋',
    grammar: {
      title: 'Subject, object, possessive and reflexive',
      points: [
        'Subject → object: jeg → mig, du → dig, han → ham, hun → hende, vi → os, I → jer, de → dem. Hun ser ham. Han ser hende.',
        'Things: den for en-words (bilen → den), det for et-words (huset → det). Hvor er nøglen? Jeg kan ikke finde den.',
        'Possessives: min/mit/mine and din/dit/dine follow the noun (min bil, mit hus, mine børn). hans, hendes, vores, jeres and deres never change.',
        'sin/sit/sine mean "his/her/their own" and refer back to the subject: Peter ringer til sin mor (his own mother). Peter ringer til hans mor = someone else\'s mother.',
        'Reflexive verbs use mig, dig, sig, os, jer: Jeg glæder mig. Han vasker sig. De skynder sig.',
      ],
    },
    words: [
      { da: 'jeg', en: 'I' },
      { da: 'mig', en: 'me' },
      { da: 'du', en: 'you (one person)' },
      { da: 'dig', en: 'you (one person, object: I see you)' },
      { da: 'ham', en: 'him' },
      { da: 'hende', en: 'her (object: I see her)' },
      { da: 'os', en: 'us' },
      { da: 'I', en: 'you (several people)' },
      { da: 'jer', en: 'you (several people, object: I see you)' },
      { da: 'dem', en: 'them' },
      { da: 'hans', en: 'his' },
      { da: 'hendes', en: 'her (possessive: her car)' },
      { da: 'vores', en: 'our' },
      { da: 'jeres', en: 'your (several people)' },
      { da: 'deres', en: 'their' },
      { da: 'sig', en: 'himself / herself / themselves' },
    ],
    cloze: [
      { text: 'Jeg elsker ___.', answers: ['dig'], en: 'I love you.', hint: '(you, one person)' },
      { text: 'Kan du hjælpe ___?', answers: ['mig'], en: 'Can you help me?', hint: '(me)' },
      { text: 'Hvor er bogen? Jeg kan ikke finde ___.', answers: ['den'], en: "Where is the book? I can't find it.", hint: '(it)' },
      { text: 'Huset er stort. ___ har fem værelser.', answers: ['det'], en: 'The house is big. It has five rooms.', hint: '(it)' },
      { text: 'Vi glæder ___ til ferien.', answers: ['os'], en: 'We are looking forward to the holiday.' },
      { text: 'Anna besøger ___ mor hver søndag.', answers: ['sin'], en: 'Anna visits her (own) mother every Sunday.', hint: '(her own)' },
    ],
    questions: [
      { q: 'Hvad er objektformen af "hun"?', answers: ['hende'], en: 'What is the object form of "hun"?' },
      { q: 'Hvad er objektformen af "vi"?', answers: ['os'], en: 'What is the object form of "vi"?' },
      { q: 'Hedder det "min hus" eller "mit hus"?', answers: ['mit hus', 'mit'], en: 'Is it "min hus" or "mit hus"?' },
      { q: 'Hedder det "mine børn" eller "min børn"?', answers: ['mine børn', 'mine'], en: 'Is it "mine børn" or "min børn"?' },
      { q: 'Peter vasker sin bil. Hvis bil vasker han?', answers: ['sin egen', 'hans egen', 'sin', 'hans egen bil', 'sin egen bil'], en: 'Peter washes "sin" car. Whose car is he washing?' },
      { q: 'Hvordan siger man "they" som objekt: "Jeg ser ___"?', answers: ['dem', 'jeg ser dem'], en: 'How do you say "them": "Jeg ser ___"?' },
    ],
  },
  {
    id: 'tal',
    title: 'Tal',
    titleEn: 'Numbers and age',
    intro: 'Count from 0 to 100, say how old someone is and read prices. Danish tens from 50 count in twenties, so read the explanation first.',
    level: 'A1',
    emoji: '🔢',
    grammar: {
      title: 'How Danish numbers work',
      points: [
        'From 21 to 99 the ones come first: 21 = enogtyve ("one-and-twenty"), 35 = femogtredive.',
        'The tens from 50 are based on twenty: halvtreds (50), tres (60), halvfjerds (70), firs (80), halvfems (90).',
        'Hundreds: 100 = (et) hundrede, 245 = to hundrede og femogfyrre.',
        'Age: Jeg er 30 år (gammel). Question: Hvor gammel er du?',
        'Ordinals are written with a dot: 1. = første, 2. = anden, 3. = tredje, 4. = fjerde, 5. = femte. Dates use them: den 24. december = den fireogtyvende december.',
      ],
    },
    words: [
      { da: 'nul', en: 'zero' },
      { da: 'en', en: 'one' },
      { da: 'to', en: 'two' },
      { da: 'tre', en: 'three' },
      { da: 'fire', en: 'four' },
      { da: 'fem', en: 'five' },
      { da: 'seks', en: 'six' },
      { da: 'syv', en: 'seven' },
      { da: 'otte', en: 'eight' },
      { da: 'ni', en: 'nine' },
      { da: 'ti', en: 'ten' },
      { da: 'tyve', en: 'twenty' },
      { da: 'halvtreds', en: 'fifty' },
      { da: 'hundrede', en: 'hundred' },
      { da: 'tusind', en: 'thousand' },
      { da: 'gammel', en: 'old' },
      { da: 'første', en: 'first' },
      { da: 'anden', en: 'second' },
      { da: 'tredje', en: 'third' },
      { da: 'fjerde', en: 'fourth' },
      { da: 'fødselsdag', en: 'birthday', gender: 'en' },
    ],
    cloze: [
      { text: 'Hvor ___ er du?', answers: ['gammel'], en: 'How old are you?' },
      { text: 'Jeg er ___ år.', answers: ['femogtyve'], en: 'I am 25 years old.', hint: '(25)' },
      { text: 'Det koster ___ kroner.', answers: ['halvtreds'], en: 'It costs 50 kroner.', hint: '(50)' },
      { text: 'Der er ___ dage i en uge.', answers: ['syv'], en: 'There are seven days in a week.', hint: '(7)' },
      { text: 'Min bus er nummer ___.', answers: ['toogfyrre'], en: 'My bus is number 42.', hint: '(42)' },
    ],
    questions: [
      { q: 'Hvor mange dage er der i en uge?', answers: ['syv'], en: 'How many days are there in a week?' },
      { q: 'Hvor mange måneder er der i et år?', answers: ['tolv'], en: 'How many months are there in a year?' },
      { q: 'Hvor mange minutter er der i en time?', answers: ['tres'], en: 'How many minutes are there in an hour?' },
      { q: 'Hvor mange timer er der i et døgn?', answers: ['fireogtyve'], en: 'How many hours are there in a day (24 hours)?' },
      { q: 'Hvad er det modsatte af ung?', answers: ['gammel'], en: 'What is the opposite of young?' },
    ],
  },
  {
    id: 'familie',
    title: 'Familie',
    titleEn: 'Family',
    intro: 'Talk about your family: parents, siblings, grandparents and the Danish words that tell which side of the family someone is on (farmor, mormor …).',
    level: 'A1',
    emoji: '👨‍👩‍👧',
    grammar: {
      title: 'en and et, and "my"',
      points: [
        'Every noun is either an en-word or an et-word: en mor, et barn. Most nouns are en-words, so learn the article together with the word.',
        '"My" follows the article: min with en-words (min mor), mit with et-words (mit barn), mine in the plural (mine børn).',
        'Some family words have irregular plurals: et barn → børn, en bror → brødre, en datter → døtre, en søster → søstre.',
        "Relatives are built from mor and far: your mother's mother is your mormor, your father's sister is your faster, your mother's brother is your morbror.",
        'Adjectives agree too: min søn er fem år gammel, mit barn er fem år gammelt, mine børn er gamle.',
      ],
    },
    words: [
      { da: 'mor', en: 'mother', gender: 'en' },
      { da: 'far', en: 'father', gender: 'en' },
      { da: 'forældre', en: 'parents' },
      { da: 'bror', en: 'brother', gender: 'en', note: 'plural: brødre' },
      { da: 'søster', en: 'sister', gender: 'en' },
      { da: 'søskende', en: 'siblings' },
      { da: 'barn', en: 'child', gender: 'et', note: 'plural: børn' },
      { da: 'søn', en: 'son', gender: 'en' },
      { da: 'datter', en: 'daughter', gender: 'en' },
      { da: 'kone', en: 'wife', gender: 'en' },
      { da: 'mand', en: 'man / husband', gender: 'en' },
      { da: 'kæreste', en: 'boyfriend / girlfriend', gender: 'en' },
      { da: 'ven', en: 'friend', gender: 'en' },
      { da: 'bedstemor', en: 'grandmother', gender: 'en' },
      { da: 'mormor', en: "grandmother (mother's mother)", gender: 'en' },
      { da: 'farfar', en: "grandfather (father's father)", gender: 'en' },
      { da: 'moster', en: "aunt (mother's sister)", gender: 'en' },
      { da: 'faster', en: "aunt (father's sister)", gender: 'en' },
      { da: 'morbror', en: "uncle (mother's brother)", gender: 'en' },
      { da: 'farbror', en: "uncle (father's brother)", gender: 'en' },
      { da: 'fætter', en: 'cousin (male)', gender: 'en', note: 'plural: fætre' },
      { da: 'kusine', en: 'cousin (female)', gender: 'en' },
      { da: 'familie', en: 'family', gender: 'en' },
    ],
    cloze: [
      { text: 'Det er ___ mor.', answers: ['min'], en: 'That is my mother.', hint: '(my)' },
      { text: '___ barn er tre år gammelt.', answers: ['mit'], en: 'My child is three years old.', hint: '(my)' },
      { text: 'Jeg har to ___.', answers: ['brødre'], en: 'I have two brothers.', hint: '(brothers)' },
      { text: 'Har du ___?', answers: ['børn'], en: 'Do you have children?', hint: '(children)' },
      { text: 'Hun er min ___.', answers: ['søster'], en: 'She is my sister.', hint: '(sister)' },
    ],
    questions: [
      { q: 'Hvad kalder man sin mor og far sammen?', answers: ['forældre', 'mine forældre'], en: 'What do you call your mother and father together?' },
      { q: 'Hvad kalder man sine brødre og søstre sammen?', answers: ['søskende', 'mine søskende'], en: 'What do you call your brothers and sisters together?' },
      { q: 'Hvad kalder man sin mors mor?', answers: ['mormor', 'bedstemor'], en: 'What do you call your mother\'s mother?' },
      { q: 'Hvad kalder man sin fars far?', answers: ['farfar', 'bedstefar'], en: 'What do you call your father\'s father?' },
      { q: 'Hvad er flertal af barn?', answers: ['børn'], en: 'What is the plural of barn (child)?' },
      { q: 'Hvad er flertal af bror?', answers: ['brødre'], en: 'What is the plural of bror (brother)?' },
      { q: 'Hvad hedder din fars bror?', answers: ['farbror', 'min farbror', 'onkel', 'min onkel'], en: 'What is your father\'s brother called?' },
      { q: 'Hedder det min barn eller mit barn?', answers: ['mit barn', 'mit'], en: 'Is it min barn or mit barn?' },
    ],
  },
  {
    id: 'mad',
    title: 'Mad og drikke',
    titleEn: 'Food and drinks',
    intro: 'Order in a cafe, talk about what you like and buy food. You practise en/et with food words and the plural forms.',
    level: 'A1',
    emoji: '🥐',
    grammar: {
      title: 'The definite form and ordering politely',
      points: [
        '"The" is added to the end of the noun: en kop → koppen (the cup), et æble → æblet (the apple).',
        'If the noun ends in -e, only -n or -t is added: en kage → kagen, et æble → æblet.',
        'Order politely with "Jeg vil gerne have …" (I would like …) or "Kan jeg få …?" (Can I have …?).',
      ],
    },
    words: [
      { da: 'brød', en: 'bread', gender: 'et' },
      { da: 'rundstykke', en: 'bread roll', gender: 'et' },
      { da: 'smørrebrød', en: 'open sandwich', gender: 'et' },
      { da: 'kaffe', en: 'coffee', gender: 'en' },
      { da: 'te', en: 'tea', gender: 'en' },
      { da: 'vand', en: 'water', gender: 'et' },
      { da: 'mælk', en: 'milk', gender: 'en' },
      { da: 'øl', en: 'beer', gender: 'en' },
      { da: 'æble', en: 'apple', gender: 'et' },
      { da: 'ost', en: 'cheese', gender: 'en' },
      { da: 'æg', en: 'egg', gender: 'et' },
      { da: 'fisk', en: 'fish', gender: 'en' },
      { da: 'morgenmad', en: 'breakfast', gender: 'en' },
      { da: 'frokost', en: 'lunch', gender: 'en' },
      { da: 'aftensmad', en: 'dinner', gender: 'en' },
    ],
    cloze: [
      { text: 'Jeg vil ___ have en kop kaffe.', answers: ['gerne'], en: 'I would like a cup of coffee.' },
      { text: 'Hvad ___ det?', answers: ['koster'], en: 'How much does it cost?' },
      { text: '___ er rødt.', answers: ['æblet'], en: 'The apple is red.', hint: '(the apple)' },
      { text: 'Jeg drikker ___ til frokost.', answers: ['vand'], en: 'I drink water with lunch.', hint: '(water)' },
      { text: 'Vi spiser ___ klokken syv.', answers: ['aftensmad'], en: 'We eat dinner at seven.', hint: '(dinner)' },
    ],
    questions: [
      { q: 'Hvad hedder måltidet om morgenen?', answers: ['morgenmad'], en: 'What is the meal in the morning called?' },
      { q: 'Hvad hedder måltidet midt på dagen?', answers: ['frokost'], en: 'What is the meal in the middle of the day called?' },
      { q: 'Hvad hedder måltidet om aftenen?', answers: ['aftensmad'], en: 'What is the meal in the evening called?' },
      { q: 'Hvad drikker mange danskere om morgenen? Det er sort og varmt.', answers: ['kaffe', 'en kop kaffe'], en: 'What do many Danes drink in the morning? It is black and hot.' },
      { q: 'Hvordan siger man "the apple" på dansk?', answers: ['æblet'], en: 'How do you say "the apple" in Danish?' },
      { q: 'Hvordan siger man "the cheese" på dansk?', answers: ['osten'], en: 'How do you say "the cheese" in Danish?' },
      { q: 'Hvordan siger man "the bread" på dansk?', answers: ['brødet'], en: 'How do you say "the bread" in Danish?' },
      { q: 'Hvad kommer fra en ko, og er hvidt?', answers: ['mælk'], en: 'What comes from a cow and is white?' },
    ],
  },
  {
    id: 'hjem',
    title: 'Hjemme',
    titleEn: 'At home',
    intro: 'Rooms, furniture and where things are. You practise the definite form (sofaen, bordet) and adjectives with en- and et-words.',
    level: 'A1',
    emoji: '🏠',
    grammar: {
      title: '"Der er" and place words',
      points: [
        '"Der er" means "there is / there are": Der er to værelser.',
        'i = in (i køkkenet), på = on or at (på bordet), ved siden af = next to, under = under.',
        'Plural of many et-words ending in -e adds -r: et værelse → værelser.',
      ],
    },
    words: [
      { da: 'lejlighed', en: 'apartment', gender: 'en' },
      { da: 'hus', en: 'house', gender: 'et' },
      { da: 'værelse', en: 'room', gender: 'et' },
      { da: 'køkken', en: 'kitchen', gender: 'et' },
      { da: 'badeværelse', en: 'bathroom', gender: 'et' },
      { da: 'stue', en: 'living room', gender: 'en' },
      { da: 'soveværelse', en: 'bedroom', gender: 'et' },
      { da: 'seng', en: 'bed', gender: 'en' },
      { da: 'bord', en: 'table', gender: 'et' },
      { da: 'stol', en: 'chair', gender: 'en' },
      { da: 'vindue', en: 'window', gender: 'et' },
      { da: 'dør', en: 'door', gender: 'en' },
      { da: 'køleskab', en: 'fridge', gender: 'et' },
      { da: 'nabo', en: 'neighbour', gender: 'en' },
    ],
    cloze: [
      { text: '___ er tre værelser i lejligheden.', answers: ['der'], en: 'There are three rooms in the apartment.' },
      { text: 'Jeg bor ___ en lejlighed.', answers: ['i'], en: 'I live in an apartment.' },
      { text: 'Kaffen står ___ bordet.', answers: ['på'], en: 'The coffee is on the table.' },
      { text: 'Hvor mange ___ har I?', answers: ['værelser'], en: 'How many rooms do you have?', hint: '(rooms)' },
      { text: 'Min ___ er meget sød.', answers: ['nabo'], en: 'My neighbour is very nice.', hint: '(neighbour)' },
    ],
    questions: [
      { q: 'Hvor laver man mad?', answers: ['i køkkenet', 'køkkenet', 'køkken'], en: 'Where do you cook?' },
      { q: 'Hvor sover man?', answers: ['i soveværelset', 'soveværelset', 'i sengen', 'sengen', 'i en seng'], en: 'Where do you sleep?' },
      { q: 'Hvor tager man et bad?', answers: ['i badeværelset', 'badeværelset', 'badeværelse'], en: 'Where do you take a bath / shower?' },
      { q: 'Hvor holder man mælken kold?', answers: ['i køleskabet', 'køleskabet', 'køleskab'], en: 'Where do you keep the milk cold?' },
      { q: 'Hvad sidder man på?', answers: ['en stol', 'stol', 'stolen'], en: 'What do you sit on?' },
      { q: 'Hvad kalder man en person, der bor ved siden af dig?', answers: ['nabo', 'en nabo', 'min nabo', 'naboen'], en: 'What do you call a person who lives next door?' },
      { q: 'Hvor ser man fjernsyn med familien?', answers: ['i stuen', 'stuen', 'stue'], en: 'Where do you watch TV with the family?' },
    ],
  },
  {
    id: 'tid',
    title: 'Tid og dage',
    titleEn: 'Time and days',
    intro: 'Days, months, the clock and when things happen. You practise om mandagen / i mandags / på mandag and telling the time.',
    level: 'A1',
    emoji: '🕒',
    grammar: {
      title: 'Telling the time',
      points: [
        'Hvad er klokken? – Klokken er tre. (It is three o\'clock.)',
        'Careful: "halv fire" means 3:30, half TO four, not half past.',
        'kvart over tre = 3:15, kvart i fire = 3:45.',
        'Days are written in lower case: mandag, tirsdag, …',
      ],
    },
    words: [
      { da: 'mandag', en: 'Monday' },
      { da: 'tirsdag', en: 'Tuesday' },
      { da: 'onsdag', en: 'Wednesday' },
      { da: 'torsdag', en: 'Thursday' },
      { da: 'fredag', en: 'Friday' },
      { da: 'lørdag', en: 'Saturday' },
      { da: 'søndag', en: 'Sunday' },
      { da: 'i dag', en: 'today' },
      { da: 'i morgen', en: 'tomorrow' },
      { da: 'i går', en: 'yesterday' },
      { da: 'uge', en: 'week', gender: 'en' },
      { da: 'måned', en: 'month', gender: 'en' },
      { da: 'år', en: 'year', gender: 'et' },
      { da: 'time', en: 'hour', gender: 'en' },
      { da: 'minut', en: 'minute', gender: 'et' },
    ],
    cloze: [
      { text: 'Hvad er ___?', answers: ['klokken'], en: 'What time is it?', hint: '(the time)' },
      { text: 'Klokken er ___ fire.', answers: ['halv'], en: 'It is half past three.', hint: '(3:30)' },
      { text: 'Klokken er kvart ___ otte.', answers: ['i'], en: 'It is a quarter to eight.', hint: '(7:45)' },
      { text: 'Jeg arbejder ___ mandag til fredag.', answers: ['fra'], en: 'I work from Monday to Friday.' },
      { text: '___ er det lørdag.', answers: ['i morgen'], en: 'Tomorrow it is Saturday.', hint: '(tomorrow)' },
    ],
    questions: [
      { q: 'Hvor mange dage er der i en uge?', answers: ['syv'], en: 'How many days are there in a week?' },
      { q: 'Hvad hedder dagen før i dag?', answers: ['i går'], en: 'What is the day before today called?' },
      { q: 'Hvad hedder dagen efter i dag?', answers: ['i morgen'], en: 'What is the day after today called?' },
      { q: 'Hvilke to dage er weekend?', answers: ['lørdag og søndag', 'søndag og lørdag'], en: 'Which two days are the weekend?' },
    ],
  },
  {
    id: 'by',
    title: 'I byen',
    titleEn: 'In the city',
    intro: 'Find your way: places in town, directions and transport. You practise i/på/til with places.',
    level: 'A2',
    emoji: '🚲',
    grammar: {
      title: 'Asking the way and the imperative',
      points: [
        'The imperative is the verb without -e: at gå → gå!, at dreje → drej!, at tage → tag!',
        'Directions: til venstre (left), til højre (right), ligeud (straight on).',
        'Transport uses "tage": Jeg tager toget / bussen / metroen. But: Jeg cykler.',
      ],
    },
    words: [
      { da: 'by', en: 'city / town', gender: 'en' },
      { da: 'gade', en: 'street', gender: 'en' },
      { da: 'butik', en: 'shop', gender: 'en' },
      { da: 'supermarked', en: 'supermarket', gender: 'et' },
      { da: 'station', en: 'station', gender: 'en' },
      { da: 'tog', en: 'train', gender: 'et' },
      { da: 'bus', en: 'bus', gender: 'en' },
      { da: 'cykel', en: 'bicycle', gender: 'en' },
      { da: 'bager', en: 'bakery / baker', gender: 'en' },
      { da: 'apotek', en: 'pharmacy', gender: 'et' },
      { da: 'venstre', en: 'left' },
      { da: 'højre', en: 'right (opposite of left)' },
      { da: 'ligeud', en: 'straight ahead' },
      { da: 'tæt på', en: 'close to' },
      { da: 'langt væk', en: 'far away' },
    ],
    cloze: [
      { text: 'Undskyld, ___ ligger stationen?', answers: ['hvor'], en: 'Excuse me, where is the station?' },
      { text: 'Gå ligeud og drej til ___.', answers: ['højre'], en: 'Go straight ahead and turn right.', hint: '(right)' },
      { text: 'Jeg tager ___ til arbejde.', answers: ['toget'], en: 'I take the train to work.', hint: '(the train)' },
      { text: 'Er det langt ___ her?', answers: ['fra'], en: 'Is it far from here?' },
      { text: '___ til venstre ved kirken!', answers: ['drej'], en: 'Turn left at the church!', hint: '(turn)' },
    ],
    questions: [
      { q: 'Hvor køber man medicin?', answers: ['på apoteket', 'apoteket', 'et apotek', 'apotek'], en: 'Where do you buy medicine?' },
      { q: 'Hvor køber man brød?', answers: ['hos bageren', 'bageren', 'en bager', 'bager'], en: 'Where do you buy bread?' },
      { q: 'Hvor tager man toget?', answers: ['på stationen', 'stationen', 'station', 'en station'], en: 'Where do you take the train?' },
      { q: 'Hvad er det modsatte af venstre?', answers: ['højre'], en: 'What is the opposite of left?' },
      { q: 'Hvad er det modsatte af tæt på?', answers: ['langt væk'], en: 'What is the opposite of close to?' },
      { q: 'Hvad er bydeform af "at dreje"?', answers: ['drej'], en: 'What is the imperative of "at dreje" (to turn)?' },
      { q: 'Hvad er bydeform af "at tage"?', answers: ['tag'], en: 'What is the imperative of "at tage" (to take)?' },
      { q: 'Hvad har to hjul, og man træder i pedalerne?', answers: ['en cykel', 'cykel', 'cyklen'], en: 'What has two wheels and you push the pedals?' },
    ],
  },
  {
    id: 'arbejde',
    title: 'Arbejde og studie',
    titleEn: 'Work and study',
    intro: 'Say what you do, where you work or study and how long you have done it. You practise the present perfect (har arbejdet).',
    level: 'A2',
    emoji: '💼',
    grammar: {
      title: 'Modal verbs',
      points: [
        'kan (can), vil (want to), skal (have to / am going to), må (may / must).',
        'After a modal verb, the next verb is in the infinitive without "at": Jeg kan tale dansk.',
        '"Hvad arbejder du med?" is the usual way to ask what someone does for work.',
      ],
    },
    words: [
      { da: 'arbejde', en: 'work / job', gender: 'et' },
      { da: 'job', en: 'job', gender: 'et' },
      { da: 'kollega', en: 'colleague', gender: 'en' },
      { da: 'chef', en: 'boss', gender: 'en' },
      { da: 'møde', en: 'meeting', gender: 'et' },
      { da: 'studerende', en: 'student', gender: 'en' },
      { da: 'universitet', en: 'university', gender: 'et' },
      { da: 'uddannelse', en: 'education', gender: 'en' },
      { da: 'ansøgning', en: 'application', gender: 'en' },
      { da: 'løn', en: 'salary', gender: 'en' },
      { da: 'at arbejde', en: 'to work' },
      { da: 'at studere', en: 'to study' },
      { da: 'at søge', en: 'to apply for / to search' },
      { da: 'at tale', en: 'to speak' },
    ],
    cloze: [
      { text: 'Jeg ___ tale lidt dansk.', answers: ['kan'], en: 'I can speak a little Danish.', hint: '(can)' },
      { text: 'Hvad arbejder du ___?', answers: ['med'], en: 'What do you do for work?' },
      { text: 'Jeg skal til et ___ klokken ti.', answers: ['møde'], en: 'I have a meeting at ten.', hint: '(meeting)' },
      { text: 'Jeg vil gerne ___ et nyt job.', answers: ['søge'], en: 'I would like to apply for a new job.', hint: '(apply for)' },
      { text: 'Min ___ hedder Anne.', answers: ['kollega'], en: 'My colleague is called Anne.', hint: '(colleague)' },
    ],
    questions: [
      { q: 'Hvad kalder man en person, man arbejder sammen med?', answers: ['kollega', 'en kollega', 'min kollega'], en: 'What do you call a person you work with?' },
      { q: 'Hvad kalder man de penge, man får for sit arbejde?', answers: ['løn', 'en løn', 'lønnen'], en: 'What do you call the money you get for your work?' },
      { q: 'Hvad kalder man en person, der studerer?', answers: ['studerende', 'en studerende'], en: 'What do you call a person who studies?' },
      { q: 'Hvad kalder man den person, der leder dit arbejde?', answers: ['chef', 'en chef', 'min chef', 'chefen'], en: 'What do you call the person who leads your work?' },
      { q: 'Hvad skriver man, når man søger et job?', answers: ['en ansøgning', 'ansøgning', 'ansøgningen'], en: 'What do you write when you apply for a job?' },
      { q: 'Hvilket modalverbum betyder "can"?', answers: ['kan'], en: 'Which modal verb means "can"?' },
      { q: 'Hvilket modalverbum betyder "want to"?', answers: ['vil'], en: 'Which modal verb means "want to"?' },
    ],
  },
  {
    id: 'jobs',
    title: 'Job og erhverv',
    titleEn: 'Jobs and professions',
    intro: 'Job titles from many fields. Remember: no article before a job title – Jeg er lærer.',
    level: 'A1',
    emoji: '🧑‍🔧',
    grammar: {
      title: 'Job titles without an article',
      points: [
        'Job titles go without an article: Jeg er lærer (I am a teacher). Han er kok (He is a chef).',
        'With an adjective, the article comes back: Hun er en god lærer. Han er en dygtig kok.',
        'Ask: Hvad laver du? / Hvad arbejder du med? / Hvad arbejder du som? Answer: Jeg er sygeplejerske. / Jeg arbejder som sygeplejerske på et hospital.',
        '"Uddannet" is what you trained as, "læse til" what you are studying to become: Jeg er uddannet ingeniør. Jeg læser til læge.',
        'Many job titles are compounds: tand + læge = tandlæge, kontor + medarbejder = kontormedarbejder, taxi + chauffør = taxichauffør.',
      ],
    },
    words: JOBS.map((j) => ({ da: j.da, en: j.en, alt: j.alt, note: j.pl && j.pl !== j.da ? `plural: ${j.pl}` : undefined })),
    cloze: [
      { text: 'Hvad ___ du med?', answers: ['arbejder'], en: 'What do you do for work?' },
      { text: 'Jeg arbejder ___ tjener på en cafe.', answers: ['som'], en: 'I work as a waiter at a cafe.', hint: '(as)' },
      { text: 'Hun er ___ meget dygtig læge.', answers: ['en'], en: 'She is a very skilled doctor.', hint: '(a)' },
      { text: 'Jeg er ___ ingeniør, men jeg arbejder som lærer.', answers: ['uddannet'], en: 'I trained as an engineer, but I work as a teacher.', hint: '(trained as)' },
      { text: 'Min søn læser ___ læge.', answers: ['til'], en: 'My son is studying to become a doctor.' },
    ],
    questions: [
      { q: 'Hvad kalder man en læge, der arbejder med tænder?', answers: ['tandlæge', 'en tandlæge'], en: 'What do you call a doctor who works with teeth?' },
      { q: 'Hvem hjælper en kvinde, når hun føder?', answers: ['jordemoder', 'jordemor', 'en jordemoder', 'en jordemor'], en: 'Who helps a woman when she gives birth?' },
      { q: 'Hvad er forskellen på en tolk og en oversætter? Hvem oversætter, mens folk taler?', answers: ['tolk', 'en tolk', 'tolken'], en: 'Who translates while people are speaking: a tolk or an oversætter?' },
      { q: 'Hvad kalder man en person, der serverer mad på en restaurant?', answers: ['tjener', 'en tjener'], en: 'What do you call a person who serves food at a restaurant?' },
      { q: 'Hvad kalder man en person, der passer børn i en børnehave?', answers: ['pædagog', 'en pædagog'], en: 'What do you call a person who looks after children in a kindergarten?' },
      { q: 'Hedder det "Jeg er lærer" eller "Jeg er en lærer"?', answers: ['jeg er lærer'], en: 'Is it "Jeg er lærer" or "Jeg er en lærer"?' },
    ],
  },
  {
    id: 'fritid',
    title: 'Fritid',
    titleEn: 'Free time and sport',
    intro: 'Hobbies, sports and what you did at the weekend. You practise gå til / spille and the past tense.',
    level: 'A2',
    emoji: '🏊',
    grammar: {
      title: 'The past tense',
      points: [
        'Many verbs add -ede or -te: at spille → spillede, at lave → lavede, at købe → købte.',
        'Common irregular verbs: at løbe → løb, at se → så, at gå → gik, at drikke → drak.',
        '"Jeg kan godt lide …" means "I like …": Jeg kan godt lide at svømme.',
      ],
    },
    words: [
      { da: 'at løbe', en: 'to run' },
      { da: 'at svømme', en: 'to swim' },
      { da: 'at cykle', en: 'to cycle' },
      { da: 'at træne', en: 'to train / work out' },
      { da: 'at spille', en: 'to play' },
      { da: 'at læse', en: 'to read' },
      { da: 'at lave mad', en: 'to cook' },
      { da: 'klaver', en: 'piano', gender: 'et' },
      { da: 'film', en: 'film', gender: 'en' },
      { da: 'koncert', en: 'concert', gender: 'en' },
      { da: 'weekend', en: 'weekend', gender: 'en' },
      { da: 'hobby', en: 'hobby', gender: 'en' },
      { da: 'sjov', en: 'fun' },
    ],
    cloze: [
      { text: 'I går ___ jeg ti kilometer.', answers: ['løb'], en: 'Yesterday I ran ten kilometres.', hint: '(ran)' },
      { text: 'Jeg spiller ___ hver dag.', answers: ['klaver'], en: 'I play the piano every day.', hint: '(piano)' },
      { text: 'Hvad ___ du i weekenden?', answers: ['lavede'], en: 'What did you do at the weekend?', hint: '(did)' },
      { text: 'Jeg kan godt ___ at svømme.', answers: ['lide'], en: 'I like swimming.' },
      { text: 'Vi ___ en film i aftes.', answers: ['så'], en: 'We watched a film last night.', hint: '(saw)' },
    ],
    questions: [
      { q: 'Hvad er datid af "at løbe"?', answers: ['løb'], en: 'What is the past tense of "at løbe" (to run)?' },
      { q: 'Hvad er datid af "at se"?', answers: ['så'], en: 'What is the past tense of "at se" (to see)?' },
      { q: 'Hvad er datid af "at gå"?', answers: ['gik'], en: 'What is the past tense of "at gå" (to go / walk)?' },
      { q: 'Hvad er datid af "at drikke"?', answers: ['drak'], en: 'What is the past tense of "at drikke" (to drink)?' },
      { q: 'Hvad er datid af "at spille"?', answers: ['spillede'], en: 'What is the past tense of "at spille" (to play)?' },
      { q: 'Hvad er datid af "at købe"?', answers: ['købte'], en: 'What is the past tense of "at købe" (to buy)?' },
      { q: 'Hvad er datid af "at lave"?', answers: ['lavede'], en: 'What is the past tense of "at lave" (to make / do)?' },
      { q: 'Hvad kalder man lørdag og søndag sammen?', answers: ['weekend', 'weekenden', 'en weekend'], en: 'What do you call Saturday and Sunday together?' },
    ],
  },
  {
    id: 'vejr',
    title: 'Vejret',
    titleEn: 'Weather and seasons',
    intro: 'Talk about the weather and the seasons. You practise adjective endings (kold/koldt/kolde) and det regner / det sner.',
    level: 'A2',
    emoji: '🌦️',
    grammar: {
      title: 'Adjectives agree with the noun',
      points: [
        'With en-words the adjective stays as it is: en kold dag.',
        'With et-words add -t: et koldt år, et stort hus.',
        'In the plural add -e: kolde dage, store huse.',
        'Weather often uses "det": det regner (it rains), det blæser (it is windy).',
      ],
    },
    words: [
      { da: 'vejret', en: 'the weather' },
      { da: 'sol', en: 'sun', gender: 'en' },
      { da: 'regn', en: 'rain', gender: 'en' },
      { da: 'sne', en: 'snow', gender: 'en' },
      { da: 'vind', en: 'wind', gender: 'en' },
      { da: 'kold', en: 'cold' },
      { da: 'varm', en: 'warm' },
      { da: 'sommer', en: 'summer', gender: 'en' },
      { da: 'vinter', en: 'winter', gender: 'en' },
      { da: 'forår', en: 'spring', gender: 'et' },
      { da: 'efterår', en: 'autumn', gender: 'et' },
      { da: 'jakke', en: 'jacket', gender: 'en' },
      { da: 'paraply', en: 'umbrella', gender: 'en' },
      { da: 'det regner', en: 'it is raining' },
      { da: 'det blæser', en: 'it is windy' },
    ],
    cloze: [
      { text: 'Det ___ i dag.', answers: ['regner'], en: 'It is raining today.', hint: '(rains)' },
      { text: 'Det er en ___ dag.', answers: ['kold'], en: 'It is a cold day.', hint: '(cold)' },
      { text: 'Det er et ___ hus.', answers: ['stort'], en: 'It is a big house.', hint: '(big)' },
      { text: 'Om vinteren er det ofte ___.', answers: ['koldt'], en: 'In winter it is often cold.', hint: '(cold)' },
      { text: 'Husk din ___! Det regner.', answers: ['paraply'], en: 'Remember your umbrella! It is raining.', hint: '(umbrella)' },
    ],
    questions: [
      { q: 'Hvad er det modsatte af kold?', answers: ['varm'], en: 'What is the opposite of cold?' },
      { q: 'Hvad er det modsatte af varm?', answers: ['kold'], en: 'What is the opposite of warm?' },
      { q: 'Hvad tager man med, når det regner?', answers: ['en paraply', 'paraply', 'paraplyen', 'min paraply'], en: 'What do you take with you when it rains?' },
      { q: 'Hvad falder fra himlen om vinteren? Det er hvidt.', answers: ['sne', 'sneen'], en: 'What falls from the sky in winter? It is white.' },
      { q: 'Et hus er stort. Hvordan skriver man "stor" i "et ___ hus"?', answers: ['stort'], en: 'How do you write "stor" (big) in "et ___ hus"?' },
      { q: 'Hvordan skriver man "kold" i "et ___ år"?', answers: ['koldt'], en: 'How do you write "kold" (cold) in "et ___ år"?' },
      { q: 'Hvordan skriver man "kold" i "to ___ dage"?', answers: ['kolde'], en: 'How do you write "kold" (cold) in "to ___ dage"?' },
    ],
  },
]

/**
 * Topic units that overlap with a part of the course book are merged into it: their words,
 * sentences, questions and generated exercises join the book unit, so nothing is lost and
 * nothing is asked twice. Progress moves along through WORD_ALIASES.
 */
export const MERGED_INTO: Record<string, string> = {
  hej: 'dtg1-p1',
  familie: 'dtg1-p2',
  hjem: 'dtg1-p2',
  arbejde: 'dtg1-p3',
  mad: 'dtg1-p4',
  fritid: 'dtg1-p5',
  vejr: 'dtg1-p5',
  by: 'dtg1-p6',
  tid: 'dtg1-tid',
}

/** Topic units that stay on their own, filed with the grammar and vocabulary units. */
const STANDALONE = ['pronomen', 'tal', 'jobs']

const norm = (da: string) => da.toLowerCase().replace(/^at /, '')

function mergeInto(target: Unit, sources: Unit[]): Unit {
  const words = [...target.words]
  for (const source of sources) {
    for (const w of source.words) {
      if (!words.some((x) => norm(x.da) === norm(w.da))) words.push(w)
    }
  }
  return {
    ...target,
    words,
    cloze: [...target.cloze, ...sources.flatMap((s) => s.cloze)],
    questions: [...target.questions, ...sources.flatMap((s) => s.questions)],
    learn: [
      ...(target.learn ?? []),
      ...sources.map((s) => ({ title: `Also in this unit: ${s.grammar.title.toLowerCase()}`, points: s.grammar.points })),
    ],
  }
}

/** Old word id → new word id, for words whose unit was merged into a book unit. */
export const WORD_ALIASES: Record<string, string> = {}

/** Words whose spelling changed (the optional accent on é was dropped); their progress moves along. */
const RENAMED: Record<string, string> = { café: 'cafe', 'på café': 'på cafe', 'God idé!': 'God ide!' }

function buildUnits(): Unit[] {
  const book = [...DTG1_UNITS, ...DTG1_GRAMMAR_UNITS, QUESTION_WORDS_UNIT]
  const merged = book.map((u) => {
    const sources = TOPIC_UNITS.filter((t) => MERGED_INTO[t.id] === u.id)
    if (!sources.length) return u
    const result = mergeInto(u, sources)
    for (const s of sources) {
      for (const w of s.words) {
        const kept = result.words.find((x) => norm(x.da) === norm(w.da))!
        WORD_ALIASES[wordId(s.id, w.da)] = wordId(u.id, kept.da)
      }
    }
    return result
  })
  const standalone = STANDALONE.map((id) => ({ ...TOPIC_UNITS.find((t) => t.id === id)!, book: DTG1_GRAMMAR }))
  const grammarOrder = ['dtg1-praep', 'pronomen', 'spoergeord', 'dtg1-verber', 'dtg1-substantiver', 'dtg1-adjektiver', 'dtg1-ordstilling', 'dtg1-lande', 'tal', 'dtg1-tid', 'dtg1-penge', 'jobs']
  const all = [...merged, ...standalone, ...DTG2_UNITS, ...DTG2_GRAMMAR_UNITS, ...DTG4_UNITS, ...DTG4_GRAMMAR_UNITS]
  const ordered = [
    ...all.filter((u) => u.book === DTG1_BOOK),
    ...grammarOrder.map((id) => all.find((u) => u.id === id)!),
    ...DTG2_UNITS,
    ...DTG2_GRAMMAR_UNITS,
    ...DTG4_UNITS,
    ...DTG4_GRAMMAR_UNITS,
  ]
  // Anything not placed above still shows up, so a new unit can't get lost.
  const units = [...ordered, ...all.filter((u) => !ordered.includes(u))]
  for (const u of units) {
    for (const w of u.words) {
      for (const [old, now] of Object.entries(RENAMED)) if (w.da === now) WORD_ALIASES[wordId(u.id, old)] = wordId(u.id, now)
    }
  }
  // Follow chains (a merged topic unit's word that was renamed afterwards) to the final id.
  for (const [from, to] of Object.entries(WORD_ALIASES)) {
    let target = to
    for (let i = 0; i < 5 && WORD_ALIASES[target] && WORD_ALIASES[target] !== target; i++) target = WORD_ALIASES[target]
    WORD_ALIASES[from] = target
  }
  return units
}

/** All units: Danish to Go 1 with its grammar and vocabulary, then Danish to Go 2 with its own. */
export const UNITS: Unit[] = buildUnits()


