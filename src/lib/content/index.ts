// Generated content per unit, keyed by unit id.

import { MERGED_INTO } from '../../data/units'
import { pick } from '../random'

import { arbejde } from './arbejde'
import { by } from './by'
import { dtg1p1, dtg1p2, dtg1p3, dtg1p4, dtg1p5, dtg1p6 } from './dtg1'
import { dtg1Adjektiver, dtg1Lande, dtg1Ordstilling, dtg1Penge, dtg1Praep, dtg1Substantiver, dtg1Tid, dtg1Verber } from './dtg1Grammar'
import {
  dtg2Adverbier,
  dtg2KenderVed,
  dtg2Ledsaetninger,
  dtg2Modalverber,
  dtg2Refleksiv,
  dtg2Relativ,
  dtg2Sammenligning,
  dtg2p1,
  dtg2p2,
  dtg2p3,
  dtg2p4,
  dtg2p5,
  dtg2p6,
} from './dtg2'
import { dtg4AlHel, dtg4Infinitiv, dtg4Konjunktioner, dtg4Passiv, dtg4VaereBlive, dtg4p1, dtg4p2, dtg4p3, dtg4p4, dtg4p5, dtg4p6 } from './dtg4'
import { familie } from './familie'
import { fritid } from './fritid'
import { hej } from './hej'
import { hjem } from './hjem'
import { jobs } from './jobs'
import { mad } from './mad'
import { pronomen } from './pronomen'
import { spoergeord } from './spoergeord'
import { tal } from './tal'
import { tid } from './tid'
import type { UnitContent } from './types'
import { vejr } from './vejr'

const OWN: Record<string, UnitContent> = {
  'dtg1-p1': dtg1p1,
  'dtg1-p2': dtg1p2,
  'dtg1-p3': dtg1p3,
  'dtg1-p4': dtg1p4,
  'dtg1-p5': dtg1p5,
  'dtg1-p6': dtg1p6,
  'dtg1-praep': dtg1Praep,
  'dtg1-verber': dtg1Verber,
  'dtg1-substantiver': dtg1Substantiver,
  'dtg1-adjektiver': dtg1Adjektiver,
  'dtg1-ordstilling': dtg1Ordstilling,
  'dtg1-lande': dtg1Lande,
  'dtg1-tid': dtg1Tid,
  'dtg1-penge': dtg1Penge,
  'dtg2-p1': dtg2p1,
  'dtg2-p2': dtg2p2,
  'dtg2-p3': dtg2p3,
  'dtg2-p4': dtg2p4,
  'dtg2-p5': dtg2p5,
  'dtg2-p6': dtg2p6,
  'dtg2-ledsaetninger': dtg2Ledsaetninger,
  'dtg2-relativ': dtg2Relativ,
  'dtg2-sammenligning': dtg2Sammenligning,
  'dtg2-modalverber': dtg2Modalverber,
  'dtg2-adverbier': dtg2Adverbier,
  'dtg2-kender-ved': dtg2KenderVed,
  'dtg2-refleksiv': dtg2Refleksiv,
  'dtg4-p1': dtg4p1,
  'dtg4-p2': dtg4p2,
  'dtg4-p3': dtg4p3,
  'dtg4-p4': dtg4p4,
  'dtg4-p5': dtg4p5,
  'dtg4-p6': dtg4p6,
  'dtg4-passiv': dtg4Passiv,
  'dtg4-al-hel': dtg4AlHel,
  'dtg4-vaere-blive-have-faa': dtg4VaereBlive,
  'dtg4-infinitiv': dtg4Infinitiv,
  'dtg4-konjunktioner': dtg4Konjunktioner,
  hej, pronomen, spoergeord, tal, familie, mad, hjem, tid, by, arbejde, jobs, fritid, vejr }

/** Book units also get the generated exercises and stories of the topic units merged into them. */
function withMerged(own: Record<string, UnitContent>): Record<string, UnitContent> {
  const result: Record<string, UnitContent> = { ...own }
  for (const [from, to] of Object.entries(MERGED_INTO)) {
    const a = result[to] ?? {}
    const b = own[from]
    if (!b) continue
    const stories = [a.story, b.story].filter((s): s is NonNullable<UnitContent['story']> => !!s)
    result[to] = {
      sessionWords: Math.max(a.sessionWords ?? 4, b.sessionWords ?? 4),
      drills: [...(a.drills ?? []), ...(b.drills ?? [])],
      questions: [...(a.questions ?? []), ...(b.questions ?? [])],
      // Each session ends with one of the stories, chosen at random.
      story: stories.length ? () => pick(stories)() : undefined,
    }
    delete result[from]
  }
  return result
}

export const CONTENT: Record<string, UnitContent> = withMerged(OWN)
