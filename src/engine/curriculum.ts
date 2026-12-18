import { LESSONS } from '../content/lessons'
import type { Lesson } from '../content/types'

/** Une leçon est ouverte quand toutes celles qui la précèdent dans le parcours sont terminées. */
export function isUnlocked(lessonId: string, completed: string[]): boolean {
  const i = LESSONS.findIndex((l) => l.id === lessonId)
  if (i < 0) return false
  return LESSONS.slice(0, i).every((l) => completed.includes(l.id))
}

/** La prochaine leçon à faire, ou null si toutes les leçons disponibles sont terminées. */
export function nextLesson(completed: string[]): Lesson | null {
  return LESSONS.find((l) => !completed.includes(l.id)) ?? null
}
