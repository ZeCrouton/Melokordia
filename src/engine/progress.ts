import type { ChordId } from '../content/chords'
import type { SaveData, Session } from '../storage/schema'
import type { Drill } from '../content/travail'
import { newBadges, type Badge } from './badges'
import { levelInfo } from './level'
import { withScore } from './scores'
import type { Pair } from './scores'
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

/** Ajoute le jour à chaque accord réussi. */
function withDays(days: Record<string, string[]>, chords: ChordId[], today: string) {
  const out = { ...days }
  for (const c of chords) if (!out[c]?.includes(today)) out[c] = [...(out[c] ?? []), today]
  return out
}

/** Enregistre les badges mérités avec ces nouvelles données. */
function awardBadges(next: SaveData, today: string): { data: SaveData; badges: Badge[] } {
  const badges = newBadges(next, today)
  return { badges, data: { ...next, profile: { ...next.profile, badges: [...next.profile.badges, ...badges.map((b) => b.id)] } } }
}

/** Enregistre un entraînement libre : le temps et les accords réussis comptent, sans XP, pour qu'on ne puisse pas en gagner en boucle. */
export const applyPracticeResult = (data: SaveData, minutes: number, today: string, chordsOk: ChordId[] = []) =>
  awardBadges(
    { ...data, profile: { ...data.profile, chordDays: withDays(data.profile.chordDays, chordsOk, today) }, sessions: [...data.sessions, { date: today, minutes, xp: 0 }] },
    today,
  )

/** Secondes jouées en dessous desquelles un exercice ne compte pas. */
export const MIN_PLAYED = 30
/** XP d'un exercice joué : un point par demi-minute. Le même que l'exercice soit acquis ou à retravailler, pour que l'élève puisse se juger honnêtement. */
export const drillXp = (seconds: number) => Math.floor(seconds / MIN_PLAYED)

export interface DrillOutcome {
  data: SaveData
  badges: Badge[]
  xpGained: number
  levelUp: number | null
}

/**
 * Enregistre un exercice joué guitare en main. Une séance ne fait qu'une ligne d'historique : elle s'ajoute aux séances d'`before`,
 * avec le temps total joué. L'XP n'est donné qu'une fois par jour et par exercice : c'est revenir qui compte, pas répéter pour des points.
 */
export function applyDrillResult(
  data: SaveData,
  before: Session[],
  drill: Pick<Drill, 'id' | 'chords' | 'count'>,
  { ok, seconds, minutes, score }: { ok: boolean; /** Joués pour cet exercice. */ seconds: number; /** Total de la séance. */ minutes: number; /** Changements comptés. */ score?: number },
  today: string,
): DrillOutcome {
  // À peine lancé : rien n'est retenu, et l'exercice reste à jouer pour de bon le même jour.
  if (seconds < MIN_PLAYED) return { data, badges: [], xpGained: 0, levelUp: null }
  const { profile } = data
  const previous = profile.travail[drill.id]
  const xpGained = previous?.last === today ? 0 : drillXp(seconds)
  const xpSoFar = data.sessions[before.length]?.xp ?? 0
  const next: SaveData = {
    ...data,
    profile: {
      ...profile,
      xp: profile.xp + xpGained,
      playedDays: ok ? withDays(profile.playedDays, drill.chords, today) : profile.playedDays,
      scores: drill.count && score !== undefined ? withScore(profile.scores, drill.count, score, today) : profile.scores,
      travail: { ...profile.travail, [drill.id]: nextState(previous, ok, today) },
    },
    sessions: [...before, { date: today, minutes, xp: xpSoFar + xpGained }],
  }
  const level = levelInfo(next.profile.xp).level
  return { xpGained, levelUp: level > levelInfo(profile.xp).level ? level : null, ...awardBadges(next, today) }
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
  /** Accords placés sans aucune erreur pendant cette leçon. */
  chordsOk: ChordId[] = [],
  /** Changements comptés pendant la leçon. */
  counted: { pair: Pair; n: number }[] = [],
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
        chordDays: withDays(data.profile.chordDays, chordsOk, today),
        scores: counted.reduce((all, x) => withScore(all, x.pair, x.n, today), data.profile.scores),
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
