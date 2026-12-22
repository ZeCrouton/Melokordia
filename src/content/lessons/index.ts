import type { Lesson } from '../types'
import { ACCORDS } from './accords'
import { ACCORDS_SUITE } from './accords-suite'
import { CHANSONS } from './chansons'
import { DECOUVRIR } from './decouvrir'
import { ENCHAINER } from './enchainer'
import { ACCORDAGE, MAINS } from './mains'
import { PERFECTIONNEMENT } from './perfectionnement'
import { PROGRESSER } from './progresser'
import { RYTHME } from './rythme'

/** Toutes les leçons, dans l'ordre du parcours : un univers après l'autre. C'est cet ordre qui décide du déblocage. */
export const LESSONS: Lesson[] = [
  ...DECOUVRIR,
  ...ACCORDAGE,
  ...MAINS,
  ...ACCORDS,
  ...ACCORDS_SUITE,
  ...RYTHME,
  ...ENCHAINER,
  ...CHANSONS,
  ...PROGRESSER,
  ...PERFECTIONNEMENT,
]

export const lessonById = (id: string | undefined): Lesson | undefined => LESSONS.find((l) => l.id === id)
export const lessonIdsOf = (universeId: string): string[] =>
  LESSONS.filter((l) => l.universeId === universeId).map((l) => l.id)
