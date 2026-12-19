import type { Lesson } from '../types'
import { ACCORDS } from './accords'
import { DECOUVRIR } from './decouvrir'

/** Toutes les leçons, dans l'ordre du parcours : un univers après l'autre. C'est cet ordre qui décide du déblocage. */
export const LESSONS: Lesson[] = [...DECOUVRIR, ...ACCORDS]

export const lessonById = (id: string | undefined): Lesson | undefined => LESSONS.find((l) => l.id === id)
export const lessonIdsOf = (universeId: string): string[] =>
  LESSONS.filter((l) => l.universeId === universeId).map((l) => l.id)
