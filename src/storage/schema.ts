import type { Cordes } from '../audio/samples'
import { BASE_CHORDS, CHORDS } from '../content/chords'
import type { ChordId } from '../content/chords'
import { MODES } from '../content/modes'
import type { Mode } from '../content/modes'

export const SCHEMA_VERSION = 8

export type Notation = 'fr' | 'en'
export const GOALS = [5, 10, 15, 20] as const
export type DailyGoal = (typeof GOALS)[number]

export interface Settings {
  notation: Notation
  leftHanded: boolean
  dailyGoalMin: DailyGoal
  reduceMotion: boolean
  /** Volume des sons, de 0 à 1. */
  soundVolume: number
  soundMuted: boolean
  /** Cordes de la guitare de l'élève : les sons joués leur ressemblent. */
  cordes: Cordes
  /** Tempo du métronome et des rythmiques, en battements par minute. */
  bpm: number
  /** Parcours choisi à la première ouverture ; null tant que la question n'a pas reçu de réponse. */
  mode: Mode | null
  /** Accords des exercices, en Perfectionnement et en Libre. En Débutant, ce sont ceux des leçons terminées. */
  accords: ChordId[]
}

/** En dessous, il n'y a pas de changement d'accord à travailler. */
export const MIN_CHORDS = 2

/** Comptage le plus élevé accepté : personne ne change d'accord plus de deux fois par seconde. */
export const MAX_SCORE = 120
/** Comptages gardés par paire d'accords. */
export const KEEP_SCORES = 60

export const BPM_MIN = 40
export const BPM_MAX = 160

export interface Session {
  /** Jour local au format AAAA-MM-JJ */
  date: string
  minutes: number
  xp: number
}

export interface LessonStat {
  /** Meilleur score, de 0 à 1 */
  bestScore: number
  /** Nombre de fois où la leçon a été terminée */
  attempts: number
}

/** Un comptage de changements d'accords en une minute. */
export interface Score {
  date: string
  n: number
}

/** Le suivi d'un exercice de la séance de travail. */
export interface DrillState {
  /** Dernier jour où il a été joué, au format AAAA-MM-JJ. */
  last: string
  /** Nombre de jours de suite où il était acquis, de 0 (à retravailler) à 3. */
  level: number
}

export interface Profile {
  xp: number
  lastLessonId: string | null
  completedLessons: string[]
  lessonStats: Record<string, LessonStat>
  /** Identifiants des badges obtenus. */
  badges: string[]
  /** Pour chaque accord, les jours où il a été placé sans aucune erreur dans l'application. */
  chordDays: Record<string, string[]>
  /** Pour chaque accord, les jours où un exercice qui le contient a été jugé acquis, guitare en main. Deux jours différents = accord maîtrisé. */
  playedDays: Record<string, string[]>
  /** Changements comptés en une minute, du plus ancien au plus récent, pour chaque paire d'accords (« Em-Am »). */
  scores: Record<string, Score[]>
  /** Exercices déjà joués en séance de travail : décide de leur retour. */
  travail: Record<string, DrillState>
}

export interface SaveData {
  app: 'melokordia'
  schemaVersion: number
  settings: Settings
  profile: Profile
  sessions: Session[]
}

export function defaultData(): SaveData {
  return {
    app: 'melokordia',
    schemaVersion: SCHEMA_VERSION,
    settings: { notation: 'fr', leftHanded: false, dailyGoalMin: 10, reduceMotion: false, soundVolume: 0.8, soundMuted: false, cordes: 'acier', bpm: 70, mode: null, accords: [...BASE_CHORDS] },
    profile: { xp: 0, lastLessonId: null, completedLessons: [], lessonStats: {}, badges: [], chordDays: {}, playedDays: {}, scores: {}, travail: {} },
    sessions: [],
  }
}

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v)
const num = (v: unknown, fallback: number) =>
  typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : fallback

const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])

const isDay = (v: unknown): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)

function sanitizeTravail(raw: unknown): Record<string, DrillState> {
  if (!isObj(raw)) return {}
  return Object.fromEntries(Object.entries(raw).flatMap(([id, v]) => (isObj(v) && isDay(v.last) ? [[id, { last: v.last, level: Math.min(3, Math.floor(num(v.level, 0))) }]] : [])))
}

function sanitizeChordDays(raw: unknown): Record<string, string[]> {
  if (!isObj(raw)) return {}
  return Object.fromEntries(Object.entries(raw).map(([id, days]) => [id, [...new Set(strings(days).filter(isDay))]]))
}

function sanitizeScores(raw: unknown): Record<string, Score[]> {
  if (!isObj(raw)) return {}
  return Object.fromEntries(
    Object.entries(raw).map(([pair, list]) => [pair, (Array.isArray(list) ? list : []).flatMap((x) => (isObj(x) && isDay(x.date) ? [{ date: x.date, n: Math.min(MAX_SCORE, Math.floor(num(x.n, 0))) }] : [])).slice(-KEEP_SCORES)]),
  )
}

function sanitizeStats(raw: unknown): Record<string, LessonStat> {
  if (!isObj(raw)) return {}
  const out: Record<string, LessonStat> = {}
  for (const [id, v] of Object.entries(raw)) {
    if (!isObj(v)) continue
    out[id] = { bestScore: Math.min(1, num(v.bestScore, 0)), attempts: Math.floor(num(v.attempts, 0)) }
  }
  return out
}

/** Reconstruit des données valides à partir d'un objet inconnu : champ invalide = valeur par défaut. */
export function sanitize(raw: unknown): SaveData {
  const base = defaultData()
  if (!isObj(raw)) return base
  const s = isObj(raw.settings) ? raw.settings : {}
  const p = isObj(raw.profile) ? raw.profile : {}
  const sessions = Array.isArray(raw.sessions) ? raw.sessions : []
  const completedLessons = strings(p.completedLessons)
  const accords = CHORDS.map((c) => c.id).filter((id) => strings(s.accords).includes(id))
  return {
    app: 'melokordia',
    schemaVersion: SCHEMA_VERSION,
    settings: {
      notation: s.notation === 'en' ? 'en' : 'fr',
      leftHanded: s.leftHanded === true,
      dailyGoalMin: GOALS.find((g) => g === s.dailyGoalMin) ?? base.settings.dailyGoalMin,
      reduceMotion: s.reduceMotion === true,
      soundVolume: typeof s.soundVolume === 'number' && s.soundVolume >= 0 && s.soundVolume <= 1 ? s.soundVolume : base.settings.soundVolume,
      soundMuted: s.soundMuted === true,
      cordes: s.cordes === 'nylon' ? 'nylon' : 'acier',
      bpm: typeof s.bpm === 'number' && s.bpm >= BPM_MIN && s.bpm <= BPM_MAX ? Math.round(s.bpm) : base.settings.bpm,
      // Qui a déjà suivi des leçons avant l'arrivée des modes reste dans le parcours débutant, sans question.
      mode: MODES.find((m) => m.id === s.mode)?.id ?? (completedLessons.length ? 'debutant' : null),
      accords: accords.length >= MIN_CHORDS ? accords : base.settings.accords,
    },
    profile: {
      xp: num(p.xp, 0),
      lastLessonId: typeof p.lastLessonId === 'string' ? p.lastLessonId : null,
      completedLessons,
      lessonStats: sanitizeStats(p.lessonStats),
      badges: strings(p.badges),
      chordDays: sanitizeChordDays(p.chordDays),
      playedDays: sanitizeChordDays(p.playedDays),
      scores: sanitizeScores(p.scores),
      travail: sanitizeTravail(p.travail),
    },
    sessions: sessions.flatMap((x) =>
      isObj(x) && isDay(x.date)
        ? [{ date: x.date, minutes: num(x.minutes, 0), xp: num(x.xp, 0) }]
        : [],
    ),
  }
}

/** Lit un fichier de sauvegarde exporté. Lève une Error au message lisible si le fichier n'est pas valable. */
export function parseImport(text: string): SaveData {
  let raw: unknown
  try {
    raw = JSON.parse(text)
  } catch {
    throw new Error("Ce fichier n'est pas une sauvegarde valable.")
  }
  if (!isObj(raw) || raw.app !== 'melokordia') {
    throw new Error("Ce fichier ne vient pas de Melokordia.")
  }
  if (typeof raw.schemaVersion !== 'number' || raw.schemaVersion > SCHEMA_VERSION) {
    throw new Error('Cette sauvegarde vient d’une version plus récente. Mets l’application à jour.')
  }
  return sanitize(raw)
}
