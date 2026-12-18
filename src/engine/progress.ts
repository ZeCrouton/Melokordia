import type { SaveData } from '../storage/schema'

/** XP d'un exercice : 5 du premier coup, 3 après une erreur, 1 ensuite. */
export const exerciseXp = (fails: number) => (fails === 0 ? 5 : fails === 1 ? 3 : 1)
export const COMPLETION_BONUS = 5

/** Score de 0 à 1 d'une leçon, à partir du nombre d'erreurs par exercice. */
export function lessonScore(fails: number[]) {
  const earned = fails.reduce((sum, f) => sum + exerciseXp(f), 0) + COMPLETION_BONUS
  const max = fails.length * 5 + COMPLETION_BONUS
  return { earned, max, score: earned / max }
}

export interface LessonOutcome {
  data: SaveData
  xpGained: number
  firstCompletion: boolean
  score: number
}

/**
 * Enregistre la fin d'une leçon. L'XP n'est gagné qu'à la première réussite :
 * refaire une leçon sert à s'entraîner, pas à gonfler son niveau.
 */
export function applyLessonResult(
  data: SaveData,
  lessonId: string,
  fails: number[],
  minutes: number,
  today: string,
): LessonOutcome {
  const { earned, score } = lessonScore(fails)
  const firstCompletion = !data.profile.completedLessons.includes(lessonId)
  const xpGained = firstCompletion ? earned : 0
  const prev = data.profile.lessonStats[lessonId]
  return {
    firstCompletion,
    xpGained,
    score,
    data: {
      ...data,
      profile: {
        ...data.profile,
        xp: data.profile.xp + xpGained,
        lastLessonId: lessonId,
        completedLessons: firstCompletion ? [...data.profile.completedLessons, lessonId] : data.profile.completedLessons,
        lessonStats: {
          ...data.profile.lessonStats,
          [lessonId]: { bestScore: Math.max(prev?.bestScore ?? 0, score), attempts: (prev?.attempts ?? 0) + 1 },
        },
      },
      sessions: [...data.sessions, { date: today, minutes, xp: xpGained }],
    },
  }
}
