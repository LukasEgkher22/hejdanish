// Job titles, grouped by field. Used for the "Job og erhverv" word list and its generated
// exercises. Add a job here and it shows up in both. In Danish, job titles go without an article:
// "Jeg er lærer" (I am a teacher).

export interface Job {
  da: string
  en: string
  field: string
  /** Other accepted spellings or synonyms. */
  alt?: string[]
  /** Plural, for the jobs where it is useful to practise. */
  pl?: string
  enPl?: string
  /** Where the job is done, e.g. "på et hospital" (with the preposition). */
  place?: string
  placeEn?: string
  /** What the person does, as a Danish present-tense phrase: "hjælper syge mennesker". */
  does?: string
  doesEn?: string
}

export const FIELDS: Record<string, string> = {
  sundhed: 'Sundhed (health)',
  byggeri: 'Byggeri og konstruktion (building)',
  skole: 'Skole og uddannelse (school and education)',
  kontor: 'Virksomhed og kontor (company and office)',
  okonomi: 'Økonomi og jura (finance and law)',
  medier: 'Medier, design og kunst (media, design and art)',
  mad: 'Mad og service (food and service)',
  butik: 'Butik og transport (shop and transport)',
  forskning: 'Forskning og teknik (research and technology)',
}

export const JOBS: Job[] = [
  // Sundhed
  { da: 'læge', en: 'doctor', field: 'sundhed', pl: 'læger', enPl: 'doctors', place: 'på et hospital', placeEn: 'at a hospital', does: 'hjælper syge mennesker', doesEn: 'helps sick people' },
  { da: 'sygeplejerske', en: 'nurse', field: 'sundhed', pl: 'sygeplejersker', enPl: 'nurses', place: 'på et hospital', placeEn: 'at a hospital', does: 'passer patienter', doesEn: 'looks after patients' },
  { da: 'tandlæge', en: 'dentist', field: 'sundhed', pl: 'tandlæger', enPl: 'dentists', place: 'på en tandklinik', placeEn: 'at a dental clinic', does: 'arbejder med tænder', doesEn: 'works with teeth' },
  { da: 'jordemoder', en: 'midwife', field: 'sundhed', alt: ['jordemor'], place: 'på en fødeafdeling', placeEn: 'on a maternity ward', does: 'hjælper kvinder, når de føder', doesEn: 'helps women give birth' },
  { da: 'SOSU-assistent', en: 'social and health care assistant', field: 'sundhed', alt: ['sosu-assistent', 'social- og sundhedsassistent'], place: 'på et plejehjem', placeEn: 'at a care home', does: 'hjælper ældre mennesker', doesEn: 'helps elderly people' },
  { da: 'apoteker', en: 'pharmacist', field: 'sundhed', place: 'på et apotek', placeEn: 'at a pharmacy', does: 'sælger medicin', doesEn: 'sells medicine' },
  { da: 'optiker', en: 'optician', field: 'sundhed', place: 'i en brillebutik', placeEn: 'in a glasses shop', does: 'tester øjne og sælger briller', doesEn: 'tests eyes and sells glasses' },
  { da: 'laborant', en: 'laboratory technician', field: 'sundhed', place: 'i et laboratorium', placeEn: 'in a laboratory', does: 'tager prøver og laver analyser', doesEn: 'takes samples and runs analyses' },
  { da: 'socialrådgiver', en: 'social worker', field: 'sundhed', place: 'i kommunen', placeEn: 'at the municipality', does: 'hjælper familier med problemer', doesEn: 'helps families with problems' },

  // Byggeri
  { da: 'arkitekt', en: 'architect', field: 'byggeri', pl: 'arkitekter', enPl: 'architects', place: 'på en tegnestue', placeEn: 'at an architects’ office', does: 'tegner huse', doesEn: 'designs houses' },
  { da: 'ingeniør', en: 'engineer', field: 'byggeri', pl: 'ingeniører', enPl: 'engineers', place: 'i et firma', placeEn: 'at a company', does: 'beregner og designer tekniske løsninger', doesEn: 'calculates and designs technical solutions' },
  { da: 'bygningsingeniør', en: 'civil engineer', field: 'byggeri', place: 'i et ingeniørfirma', placeEn: 'at an engineering firm', does: 'beregner broer og bygninger', doesEn: 'calculates bridges and buildings' },
  { da: 'bygningskonstruktør', en: 'architectural technologist', field: 'byggeri', place: 'på en byggeplads', placeEn: 'on a building site', does: 'planlægger byggeprojekter', doesEn: 'plans building projects' },
  { da: 'maler', en: 'painter (house painter)', field: 'byggeri', place: 'i et malerfirma', placeEn: 'at a painting company', does: 'maler vægge og huse', doesEn: 'paints walls and houses' },
  { da: 'tømrer', en: 'carpenter', field: 'byggeri', place: 'på en byggeplads', placeEn: 'on a building site', does: 'bygger huse af træ', doesEn: 'builds houses of wood' },

  // Skole og uddannelse
  { da: 'lærer', en: 'teacher', field: 'skole', pl: 'lærere', enPl: 'teachers', place: 'på en skole', placeEn: 'at a school', does: 'underviser børn', doesEn: 'teaches children' },
  { da: 'folkeskolelærer', en: 'primary school teacher', field: 'skole', place: 'på en folkeskole', placeEn: 'at a primary school', does: 'underviser børn fra 6 til 16 år', doesEn: 'teaches children aged 6 to 16' },
  { da: 'gymnasielærer', en: 'high school teacher', field: 'skole', place: 'på et gymnasium', placeEn: 'at a high school', does: 'underviser unge fra 16 til 19 år', doesEn: 'teaches young people aged 16 to 19' },
  { da: 'pædagog', en: 'childcare worker (pedagogue)', field: 'skole', pl: 'pædagoger', enPl: 'childcare workers', place: 'i en børnehave', placeEn: 'at a kindergarten', does: 'passer børn i en børnehave', doesEn: 'looks after children in a kindergarten' },
  { da: 'underviser', en: 'lecturer / instructor', field: 'skole', place: 'på et universitet', placeEn: 'at a university', does: 'underviser voksne', doesEn: 'teaches adults' },
  { da: 'forsker', en: 'researcher', field: 'skole', pl: 'forskere', enPl: 'researchers', place: 'på et universitet', placeEn: 'at a university', does: 'laver forskning og skriver artikler', doesEn: 'does research and writes articles' },
  { da: 'studerende', en: 'student', field: 'skole', pl: 'studerende', enPl: 'students', place: 'på et universitet', placeEn: 'at a university', does: 'læser til eksamen', doesEn: 'studies for exams' },
  { da: 'ph.d.-studerende', en: 'PhD student', field: 'skole', alt: ['phd-studerende', 'ph.d. studerende'] },
  { da: 'bibliotekar', en: 'librarian', field: 'skole', place: 'på et bibliotek', placeEn: 'at a library', does: 'hjælper folk med at finde bøger', doesEn: 'helps people find books' },

  // Virksomhed og kontor
  { da: 'medarbejder', en: 'employee', field: 'kontor', pl: 'medarbejdere', enPl: 'employees' },
  { da: 'kontormedarbejder', en: 'office worker', field: 'kontor', place: 'på et kontor', placeEn: 'in an office', does: 'skriver e-mails og holder møder', doesEn: 'writes emails and has meetings' },
  { da: 'administrativ medarbejder', en: 'administrative employee', field: 'kontor' },
  { da: 'HR-medarbejder', en: 'HR employee', field: 'kontor', alt: ['hr-medarbejder', 'hr medarbejder'] },
  { da: 'personalechef', en: 'HR manager / personnel director', field: 'kontor', place: 'i en stor virksomhed', placeEn: 'at a big company', does: 'ansætter nye medarbejdere', doesEn: 'hires new employees' },
  { da: 'sekretær', en: 'secretary', field: 'kontor', place: 'på et kontor', placeEn: 'in an office', does: 'tager telefonen og planlægger møder', doesEn: 'answers the phone and plans meetings' },
  { da: 'receptionist', en: 'receptionist', field: 'kontor', place: 'på et hotel', placeEn: 'at a hotel', does: 'tager imod gæster', doesEn: 'welcomes guests' },
  { da: 'konsulent', en: 'consultant', field: 'kontor', pl: 'konsulenter', enPl: 'consultants', place: 'i et konsulentfirma', placeEn: 'at a consulting firm', does: 'giver gode råd til virksomheder', doesEn: 'gives advice to companies' },
  { da: 'energikonsulent', en: 'energy consultant', field: 'kontor', does: 'giver råd om energi', doesEn: 'gives advice about energy' },
  { da: 'landbrugskonsulent', en: 'agricultural consultant', field: 'kontor', does: 'giver råd til landmænd', doesEn: 'gives advice to farmers' },
  { da: 'administrator', en: 'administrator', field: 'kontor' },
  { da: 'tolk', en: 'interpreter', field: 'kontor', does: 'oversætter, mens folk taler', doesEn: 'translates while people speak' },
  { da: 'oversætter', en: 'translator', field: 'kontor', does: 'oversætter tekster', doesEn: 'translates texts' },

  // Økonomi og jura
  { da: 'økonom', en: 'economist', field: 'okonomi', place: 'i et ministerium', placeEn: 'at a ministry', does: 'analyserer økonomien', doesEn: 'analyses the economy' },
  { da: 'revisor', en: 'accountant (auditor)', field: 'okonomi', place: 'i et revisionsfirma', placeEn: 'at an accounting firm', does: 'kontrollerer regnskaber', doesEn: 'checks accounts' },
  { da: 'controller', en: 'controller', field: 'okonomi' },
  { da: 'analytiker', en: 'analyst', field: 'okonomi' },
  { da: 'systemanalytiker', en: 'system analyst', field: 'okonomi' },
  { da: 'bankassistent', en: 'bank assistant', field: 'okonomi', place: 'i en bank', placeEn: 'at a bank' },
  { da: 'bankrådgiver', en: 'bank advisor', field: 'okonomi', place: 'i en bank', placeEn: 'at a bank', does: 'giver råd om lån og penge', doesEn: 'gives advice about loans and money' },
  { da: 'advokat', en: 'lawyer', field: 'okonomi', pl: 'advokater', enPl: 'lawyers', place: 'på et advokatkontor', placeEn: 'at a law firm', does: 'hjælper folk i retten', doesEn: 'helps people in court' },
  { da: 'jurist', en: 'law graduate (legal expert)', field: 'okonomi' },

  // Medier, design og kunst
  { da: 'journalist', en: 'journalist', field: 'medier', pl: 'journalister', enPl: 'journalists', place: 'på en avis', placeEn: 'at a newspaper', does: 'skriver artikler til avisen', doesEn: 'writes articles for the newspaper' },
  { da: 'fotograf', en: 'photographer', field: 'medier', pl: 'fotografer', enPl: 'photographers', does: 'tager billeder', doesEn: 'takes pictures' },
  { da: 'pressefotograf', en: 'press photographer', field: 'medier', place: 'på en avis', placeEn: 'at a newspaper', does: 'tager billeder til avisen', doesEn: 'takes pictures for the newspaper' },
  { da: 'designer', en: 'designer', field: 'medier' },
  { da: 'webdesigner', en: 'web designer', field: 'medier', does: 'designer hjemmesider', doesEn: 'designs websites' },
  { da: 'grafiker', en: 'graphic designer', field: 'medier', alt: ['grafisk designer', 'webgrafiker'], does: 'laver plakater og logoer', doesEn: 'makes posters and logos' },
  { da: 'billedkunstner', en: 'visual artist (painter)', field: 'medier', does: 'maler billeder', doesEn: 'paints pictures' },
  { da: 'kunsthistoriker', en: 'art historian', field: 'medier', place: 'på et museum', placeEn: 'at a museum' },
  { da: 'musiker', en: 'musician', field: 'medier', pl: 'musikere', enPl: 'musicians', does: 'spiller koncerter', doesEn: 'plays concerts' },
  { da: 'pianist', en: 'pianist', field: 'medier', does: 'spiller klaver', doesEn: 'plays the piano' },

  // Mad og service
  { da: 'kok', en: 'chef / cook', field: 'mad', pl: 'kokke', enPl: 'chefs', place: 'på en restaurant', placeEn: 'at a restaurant', does: 'laver mad til gæsterne', doesEn: 'cooks for the guests' },
  { da: 'tjener', en: 'waiter', field: 'mad', pl: 'tjenere', enPl: 'waiters', place: 'på en café', placeEn: 'at a café', does: 'serverer mad og drikke', doesEn: 'serves food and drinks' },
  { da: 'frisør', en: 'hairdresser', field: 'mad', pl: 'frisører', enPl: 'hairdressers', place: 'i en frisørsalon', placeEn: 'in a hair salon', does: 'klipper hår', doesEn: 'cuts hair' },

  // Butik og transport
  { da: 'butiksassistent', en: 'shop assistant', field: 'butik', alt: ['salgsassistent'], place: 'i et supermarked', placeEn: 'in a supermarket', does: 'sidder ved kassen og fylder varer op', doesEn: 'sits at the till and stocks shelves' },
  { da: 'sælger', en: 'salesperson', field: 'butik', pl: 'sælgere', enPl: 'salespeople', place: 'i en bilforretning', placeEn: 'at a car dealership', does: 'sælger biler', doesEn: 'sells cars' },
  { da: 'chauffør', en: 'driver', field: 'butik', pl: 'chauffører', enPl: 'drivers', does: 'kører en lastbil', doesEn: 'drives a lorry' },
  { da: 'taxichauffør', en: 'taxi driver', field: 'butik', does: 'kører taxi', doesEn: 'drives a taxi' },

  // Forskning og teknik
  { da: 'programmør', en: 'programmer', field: 'forskning', pl: 'programmører', enPl: 'programmers', place: 'i et IT-firma', placeEn: 'at an IT company', does: 'skriver kode', doesEn: 'writes code' },
  { da: 'datalog', en: 'computer scientist', field: 'forskning' },
  { da: 'tekniker', en: 'technician', field: 'forskning' },
  { da: 'miljøtekniker', en: 'environmental technician', field: 'forskning', does: 'måler forurening', doesEn: 'measures pollution' },
  { da: 'kemiker', en: 'chemist', field: 'forskning', place: 'i et laboratorium', placeEn: 'in a laboratory' },
  { da: 'kemiingeniør', en: 'chemical engineer', field: 'forskning' },
  { da: 'biolog', en: 'biologist', field: 'forskning', does: 'studerer dyr og planter', doesEn: 'studies animals and plants' },
]
