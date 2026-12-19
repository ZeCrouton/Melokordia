import type { ChordId } from '../content/chords'
import type { SaveData, Session } from '../storage/schema'
import { newBadges, type Badge } from './badges'
import { nextState } from './travail'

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
  /** Badges obtenus grâce à cette leçon. */
  badges: Badge[]
}

/** Ajoute le jour à chaque accord placé sans erreur. */
function withChordDays(data: SaveData, chordsOk: ChordId[], today: string) {
  const chordDays = { ...data.profile.chordDays }
  for (const c of chordsOk) if (!chordDays[c]?.includes(today)) chordDays[c] = [...(chordDays[c] ?? []), today]
  return chordDays
}

/** Enregistre les badges mérités avec ces nouvelles données. */
function awardBadges(next: SaveData, today: string): { data: SaveData; badges: Badge[] } {
  const badges = newBadges(next, today)
  return { badges, data: { ...next, profile: { ...next.profile, badges: [...next.profile.badges, ...badges.map((b) => b.id)] } } }
}

/** Enregistre un entraînement libre : le temps et les accords réussis comptent, sans XP, pour qu'on ne puisse pas en gagner en boucle. */
export const applyPracticeResult = (data: SaveData, minutes: number, today: string, chordsOk: ChordId[] = []) =>
  awardBadges(
    { ...data, profile: { ...data.profile, chordDays: withChordDays(data, chordsOk, today) }, sessions: [...data.sessions, { date: today, minutes, xp: 0 }] },
    today,
  )

/** Enregistre un exercice de la séance de travail. La séance ne fait qu'une ligne d'historique : elle s'ajoute aux séances d'`before`, avec le temps total joué. */
export const applyDrillResult = (data: SaveData, before: Session[], drillId: string, ok: boolean, minutes: number, today: string) =>
  awardBadges(
    {
      ...data,
      profile: { ...data.profile, travail: { ...data.profile.travail, [drillId]: nextState(data.profile.travail[drillId], ok, today) } },
      sessions: [...before, { date: today, minutes, xp: 0 }],
    },
    today,
  )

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
  /** Accords placés sans aucune erreur pendant cette leçon. */
  chordsOk: ChordId[] = [],
): LessonOutcome {
  const { earned, score } = lessonScore(fails)
  const firstCompletion = !data.profile.completedLessons.includes(lessonId)
  const xpGained = firstCompletion ? earned : 0
  const prev = data.profile.lessonStats[lessonId]
  const next: SaveData = {
      ...data,
      profile: {
        ...data.profile,
        xp: data.profile.xp + xpGained,
        lastLessonId: lessonId,
        chordDays: withChordDays(data, chordsOk, today),
        completedLessons: firstCompletion ? [...data.profile.completedLessons, lessonId] : data.profile.completedLessons,
        lessonStats: {
          ...data.profile.lessonStats,
          [lessonId]: { bestScore: Math.max(prev?.bestScore ?? 0, score), attempts: (prev?.attempts ?? 0) + 1 },
        },
      },
      sessions: [...data.sessions, { date: today, minutes, xp: xpGained }],
  }
  return { firstCompletion, xpGained, score, ...awardBadges(next, today) }
}
