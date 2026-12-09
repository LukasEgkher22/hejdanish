// Helpers for the verb trainer: which forms to ask for and which answers to accept.

import { VERBS, type VerbForms } from '../data/dtg1Lists'

export type VerbForm = 'present' | 'past' | 'perfect' | 'imperative'

export const FORM_LABELS: Record<VerbForm, { da: string; en: string; example: string }> = {
  present: { da: 'nutid', en: 'present', example: 'jeg læser' },
  past: { da: 'datid', en: 'past', example: 'jeg læste' },
  perfect: { da: 'førnutid', en: 'present perfect', example: 'jeg har læst' },
  imperative: { da: 'bydeform', en: 'imperative', example: 'læs!' },
}

/** The stem the regular endings attach to: "arbejde" → "arbejd", "bo" → "bo". */
function stem(inf: string): string {
  return inf.endsWith('e') ? inf.slice(0, -1) : inf
}

/** Type 1 (-ede/-et), type 2 (-te/-t) or irregular, judged from the past tense. */
export function verbType(v: VerbForms): 1 | 2 | 'irregular' {
  const [verb] = v.inf.split(' ')
  const [past] = v.past.split(' ')
  const s = stem(verb)
  if (past === `${s}ede` || past === `${verb}ede`) return 1
  if (past === `${s}te`) return 2
  return 'irregular'
}

export function verbsFor(irregularOnly: boolean): VerbForms[] {
  return irregularOnly ? VERBS.filter((v) => verbType(v) === 'irregular') : VERBS
}

/** Accepted answers for a form. The perfect is accepted with or without "har"/"er". */
export function formAnswers(v: VerbForms, form: VerbForm): string[] {
  switch (form) {
    case 'present':
      return [v.present]
    case 'past':
      return [v.past]
    case 'perfect': {
      const participle = v.perfect.replace(/^(har\/er|har|er) /, '')
      const aux = v.perfect.startsWith('har/er') ? ['har', 'er'] : [v.perfect.split(' ')[0]]
      return [v.perfect.replace('har/er', 'har'), ...aux.map((a) => `${a} ${participle}`), participle]
    }
    case 'imperative':
      return [v.imperative]
  }
}

/** Forms that exist for this verb (modal-like verbs have no imperative). */
export function formsOf(v: VerbForms): VerbForm[] {
  return v.imperative === '-' ? ['present', 'past', 'perfect'] : ['present', 'past', 'perfect', 'imperative']
}
