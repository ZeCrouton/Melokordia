import type { Session } from '../storage/schema'

const pad = (n: number) => String(n).padStart(2, '0')

/** Jour local au format AAAA-MM-JJ */
export function dayKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function previousDay(key: string): string {
  const [y, m, d] = key.split('-').map(Number)
  return dayKey(new Date(y, m - 1, d - 1))
}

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
