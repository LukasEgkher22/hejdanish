// All verbs of the verb trainer, with the module(s) of Danish to Go they belong to. The list in
// dtg1Lists.ts is also the word list of the unit "Verber", so the verbs that are only needed here
// (from the other units' words, drills and stories) are added in this file instead.

import { VERBS, type VerbForms } from './dtg1Lists'

export type Module = 1 | 2

export interface TrainerVerb extends VerbForms {
  modules: Module[]
  /** Other accepted past forms, e.g. nyste next to nøs. */
  pastAlt?: string[]
  /** Other accepted perfect forms, with the auxiliary. */
  perfectAlt?: string[]
}

/** Infinitive, present, past, perfect, imperative ("-" if it isn't used), English without "to". */
type Row = [inf: string, present: string, past: string, perfect: string, imperative: string, en: string]

/** Verbs of module 1 that aren't in the word list of the unit "Verber". */
const MORE_MODULE_1: Row[] = [
  ['begynde', 'begynder', 'begyndte', 'har/er begyndt', 'begynd', 'begin'],
  ['bestå', 'består', 'bestod', 'har bestået', 'bestå', 'consist (of) / pass (an exam)'],
  ['blæse', 'blæser', 'blæste', 'har blæst', 'blæs', 'blow / be windy'],
  ['brokke sig', 'brokker sig', 'brokkede sig', 'har brokket sig', 'brok dig', 'complain'],
  ['bruge', 'bruger', 'brugte', 'har brugt', 'brug', 'use / spend'],
  ['dreje', 'drejer', 'drejede', 'har drejet', 'drej', 'turn'],
  ['feste', 'fester', 'festede', 'har festet', 'fest', 'party'],
  ['forstå', 'forstår', 'forstod', 'har forstået', 'forstå', 'understand'],
  ['forurene', 'forurener', 'forurenede', 'har forurenet', 'foruren', 'pollute'],
  ['give', 'giver', 'gav', 'har givet', 'giv', 'give'],
  ['hade', 'hader', 'hadede', 'har hadet', 'had', 'hate'],
  ['hjælpe', 'hjælper', 'hjalp', 'har hjulpet', 'hjælp', 'help'],
  ['holde', 'holder', 'holdt', 'har holdt', 'hold', 'hold / keep'],
  ['høre', 'hører', 'hørte', 'har hørt', 'hør', 'hear / listen to'],
  ['invitere', 'inviterer', 'inviterede', 'har inviteret', 'inviter', 'invite'],
  ['kunne', 'kan', 'kunne', 'har kunnet', '-', 'be able to (can)'],
  ['købe', 'køber', 'købte', 'har købt', 'køb', 'buy'],
  ['lukke', 'lukker', 'lukkede', 'har lukket', 'luk', 'close'],
  ['lære', 'lærer', 'lærte', 'har lært', 'lær', 'learn / teach'],
  ['løbe', 'løber', 'løb', 'har/er løbet', 'løb', 'run'],
  ['mangle', 'mangler', 'manglede', 'har manglet', '-', 'need / lack'],
  ['møde', 'møder', 'mødte', 'har mødt', 'mød', 'meet (somebody)'],
  ['mødes', 'mødes', 'mødtes', 'har mødtes', '-', 'meet (each other)'],
  ['måtte', 'må', 'måtte', 'har måttet', '-', 'be allowed to / have to (may, must)'],
  ['pendle', 'pendler', 'pendlede', 'har pendlet', 'pendl', 'commute'],
  ['punktere', 'punkterer', 'punkterede', 'har/er punkteret', '-', 'get a flat tyre'],
  ['ringe', 'ringer', 'ringede', 'har ringet', 'ring', 'call (phone) / ring'],
  ['skilles', 'skilles', 'skiltes', 'er skilt', '-', 'get divorced / split up'],
  ['skulle', 'skal', 'skulle', 'har skullet', '-', 'have to / be going to (shall)'],
  ['spørge', 'spørger', 'spurgte', 'har spurgt', 'spørg', 'ask'],
  ['starte', 'starter', 'startede', 'har/er startet', 'start', 'start'],
  ['stå', 'står', 'stod', 'har stået', 'stå', 'stand'],
  ['svømme', 'svømmer', 'svømmede', 'har/er svømmet', 'svøm', 'swim'],
  ['synge', 'synger', 'sang', 'har sunget', 'syng', 'sing'],
  ['vaske', 'vasker', 'vaskede', 'har vasket', 'vask', 'wash'],
  ['ville', 'vil', 'ville', 'har villet', '-', 'want to (will)'],
]

/** Verbs that come up for the first time in module 2. */
const MODULE_2: Row[] = [
  ['aflyse', 'aflyser', 'aflyste', 'har aflyst', 'aflys', 'cancel'],
  ['anbefale', 'anbefaler', 'anbefalede', 'har anbefalet', 'anbefal', 'recommend'],
  ['behøve', 'behøver', 'behøvede', 'har behøvet', '-', 'need to'],
  ['bekymre sig', 'bekymrer sig', 'bekymrede sig', 'har bekymret sig', '-', 'worry'],
  ['blande', 'blander', 'blandede', 'har blandet', 'bland', 'mix'],
  ['brække', 'brækker', 'brækkede', 'har brækket', 'bræk', 'break (a bone)'],
  ['dykke', 'dykker', 'dykkede', 'har dykket', 'dyk', 'dive'],
  ['dyrke', 'dyrker', 'dyrkede', 'har dyrket', 'dyrk', 'do (a sport) / grow'],
  ['falde', 'falder', 'faldt', 'er faldet', 'fald', 'fall'],
  ['fejle', 'fejler', 'fejlede', 'har fejlet', '-', 'be wrong with (illness)'],
  ['fiske', 'fisker', 'fiskede', 'har fisket', 'fisk', 'fish'],
  ['foregå', 'foregår', 'foregik', 'har/er foregået', '-', 'take place'],
  ['forelske sig', 'forelsker sig', 'forelskede sig', 'har forelsket sig', '-', 'fall in love'],
  ['foreslå', 'foreslår', 'foreslog', 'har foreslået', 'foreslå', 'suggest'],
  ['forske', 'forsker', 'forskede', 'har forsket', 'forsk', 'do research'],
  ['fryse', 'fryser', 'frøs', 'har frosset', 'frys', 'be cold / freeze'],
  ['føle sig', 'føler sig', 'følte sig', 'har følt sig', '-', 'feel'],
  ['grine', 'griner', 'grinede', 'har grinet', 'grin', 'laugh'],
  ['handle om', 'handler om', 'handlede om', 'har handlet om', '-', 'be about'],
  ['hente', 'henter', 'hentede', 'har hentet', 'hent', 'fetch / pick up'],
  ['hoste', 'hoster', 'hostede', 'har hostet', 'host', 'cough'],
  ['kede sig', 'keder sig', 'kedede sig', 'har kedet sig', '-', 'be bored'],
  ['klatre', 'klatrer', 'klatrede', 'har klatret', 'klatr', 'climb'],
  ['lede efter', 'leder efter', 'ledte efter', 'har ledt efter', 'led efter', 'look for'],
  ['ligne', 'ligner', 'lignede', 'har lignet', '-', 'look like / resemble'],
  ['lægge sig', 'lægger sig', 'lagde sig', 'har lagt sig', 'læg dig', 'lie down'],
  ['melde', 'melder', 'meldte', 'har meldt', 'meld', 'report'],
  ['more sig', 'morer sig', 'morede sig', 'har moret sig', 'mor dig', 'have fun'],
  ['nyse', 'nyser', 'nøs', 'har nyst', 'nys', 'sneeze'],
  ['opleve', 'oplever', 'oplevede', 'har oplevet', 'oplev', 'experience'],
  ['parkere', 'parkerer', 'parkerede', 'har parkeret', 'parker', 'park'],
  ['passe', 'passer', 'passede', 'har passet', 'pas', 'fit / look after'],
  ['rydde op', 'rydder op', 'ryddede op', 'har ryddet op', 'ryd op', 'tidy up'],
  ['ryge', 'ryger', 'røg', 'har røget', 'ryg', 'smoke'],
  ['savne', 'savner', 'savnede', 'har savnet', 'savn', 'miss'],
  ['skynde sig', 'skynder sig', 'skyndte sig', 'har skyndt sig', 'skynd dig', 'hurry'],
  ['slukke', 'slukker', 'slukkede', 'har slukket', 'sluk', 'turn off'],
  ['slutte', 'slutter', 'sluttede', 'har/er sluttet', 'slut', 'end'],
  ['slå sig', 'slår sig', 'slog sig', 'har slået sig', '-', 'hurt oneself (by a knock)'],
  ['smage', 'smager', 'smagte', 'har smagt', 'smag', 'taste'],
  ['smide ud', 'smider ud', 'smed ud', 'har smidt ud', 'smid ud', 'throw out'],
  ['spare op', 'sparer op', 'sparede op', 'har sparet op', 'spar op', 'save up'],
  ['sælge', 'sælger', 'solgte', 'har solgt', 'sælg', 'sell'],
  ['sætte sig', 'sætter sig', 'satte sig', 'har sat sig', 'sæt dig', 'sit down'],
  ['tjekke', 'tjekker', 'tjekkede', 'har tjekket', 'tjek', 'check'],
  ['tjene', 'tjener', 'tjente', 'har tjent', 'tjen', 'earn'],
  ['tænke', 'tænker', 'tænkte', 'har tænkt', 'tænk', 'think (have thoughts)'],
  ['udgive', 'udgiver', 'udgav', 'har udgivet', 'udgiv', 'publish / release'],
  ['udløbe', 'udløber', 'udløb', 'er udløbet', '-', 'run out / expire'],
  ['undervise', 'underviser', 'underviste', 'har undervist', 'undervis', 'teach'],
  ['vandre', 'vandrer', 'vandrede', 'har vandret', 'vandr', 'hike'],
  ['vinde', 'vinder', 'vandt', 'har vundet', 'vind', 'win'],
  ['vise', 'viser', 'viste', 'har vist', 'vis', 'show'],
]

/** Verbs of module 1 that module 2 teaches again, alone or in a phrase (have råd til, stå på ski). */
const ALSO_MODULE_2 = new Set([
  'bade', 'blive', 'flytte', 'få', 'glæde sig', 'have', 'håbe', 'kende', 'kunne', 'lave', 'leje', 'læse',
  'mene', 'måtte', 'se', 'skulle', 'sove', 'stå', 'synes', 'tage', 'tro', 'vide', 'ville',
])

const ALTERNATIVES: Record<string, Pick<TrainerVerb, 'pastAlt' | 'perfectAlt'>> = {
  nyse: { pastAlt: ['nyste'] },
  grine: { pastAlt: ['grinte'], perfectAlt: ['har grint'] },
}

const forms = ([inf, present, past, perfect, imperative, en]: Row): VerbForms => ({ inf, present, past, perfect, imperative, en })

export const TRAINER_VERBS: TrainerVerb[] = [
  ...[...VERBS, ...MORE_MODULE_1.map(forms)].map((v): TrainerVerb => ({ ...v, modules: ALSO_MODULE_2.has(v.inf) ? [1, 2] : [1] })),
  ...MODULE_2.map((row): TrainerVerb => ({ ...forms(row), modules: [2] })),
]
  .map((v) => ({ ...v, ...ALTERNATIVES[v.inf] }))
  .sort((a, b) => a.inf.localeCompare(b.inf, 'da'))
