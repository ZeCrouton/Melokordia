import type { Session } from '../storage/schema'

const pad = (n: number) => String(n).padStart(2, '0')

/** Une durée en toutes lettres : « 45 s », « 1 min 30 », « 2 min ». */
export const duration = (s: number) => (s < 60 ? `${s} s` : s % 60 ? `${Math.floor(s / 60)} min ${s % 60}` : `${s / 60} min`)

/** Jour local au format AAAA-MM-JJ */
export function dayKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const dateOf = (key: string, plus = 0) => {
  const [y, m, d] = key.split('-').map(Number)
  return new Date(y, m - 1, d + plus)
}

/** Le jour situé `n` jours plus tard (ou plus tôt si `n` est négatif). */
export const addDays = (key: string, n: number): string => dayKey(dateOf(key, n))

/** Nombre de jours entre deux dates ; l'arrondi absorbe les changements d'heure. */
export const daysBetween = (from: string, to: string): number => Math.round((dateOf(to).getTime() - dateOf(from).getTime()) / 86_400_000)

const previousDay = (key: string) => addDays(key, -1)

/** Nombre de jours consécutifs pratiqués, en comptant aujourd'hui ou, à défaut, hier. */
export function streak(sessions: Session[], today: string = dayKey()): number {
  const days = new Set(sessions.filter((s) => s.minutes > 0).map((s) => s.date))
  let cursor = days.has(today) ? today : previousDay(today)
  let count = 0
  while (days.has(cursor)) {
    count++
    cursor = previousDay(cursor)
  }
  return count
}

export const practiceDays = (sessions: Session[]) =>
  new Set(sessions.filter((s) => s.minutes > 0).map((s) => s.date)).size

export const minutesOn = (sessions: Session[], day: string) =>
  sessions.filter((s) => s.date === day).reduce((sum, s) => sum + s.minutes, 0)

export const totalMinutes = (sessions: Session[]) => sessions.reduce((sum, s) => sum + s.minutes, 0)
