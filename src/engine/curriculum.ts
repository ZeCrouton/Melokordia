import { LESSONS } from '../content/lessons'
import type { Mode } from '../content/modes'
import type { Lesson } from '../content/types'

/** Le parcours de perfectionnement commence ici : tout ce qui précède est considéré comme connu. */
const ADVANCED_FROM = LESSONS.findIndex((l) => l.id === 'enchainer-changer')

/** Les leçons à suivre dans l'ordre, selon le mode. En Libre, il n'y a pas de parcours. */
export const pathOf = (mode: Mode | null): Lesson[] => (mode === 'libre' ? [] : mode === 'perfectionnement' ? LESSONS.slice(ADVANCED_FROM) : LESSONS)

/** Une leçon est ouverte si elle est terminée, hors du parcours du mode, ou si toutes celles qui la précèdent dans ce parcours sont terminées. */
export function isUnlocked(lessonId: string, completed: string[], mode: Mode | null = null): boolean {
  if (!LESSONS.some((l) => l.id === lessonId)) return false
  const path = pathOf(mode)
  const i = path.findIndex((l) => l.id === lessonId)
  return completed.includes(lessonId) || path.slice(0, Math.max(0, i)).every((l) => completed.includes(l.id))
}

/** La prochaine leçon du parcours, ou null s'il est terminé ou s'il n'y en a pas. */
export function nextLesson(completed: string[], mode: Mode | null = null): Lesson | null {
  return pathOf(mode).find((l) => !completed.includes(l.id)) ?? null
}
