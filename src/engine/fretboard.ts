import type { Notation } from '../storage/schema'

export type StringNo = 1 | 2 | 3 | 4 | 5 | 6
export const STRINGS: StringNo[] = [6, 5, 4, 3, 2, 1]

/** Hauteur (0 = Do … 11 = Si) de chaque corde à vide, accordage standard. */
const OPEN_PITCH: Record<StringNo, number> = { 6: 4, 5: 9, 4: 2, 3: 7, 2: 11, 1: 4 }

const NAMES: Record<Notation, string[]> = {
  fr: ['Do', 'Do♯', 'Ré', 'Ré♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'],
  en: ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'],
}

export interface Pos {
  string: StringNo
  fret: number
}

/** Hauteur de la note jouée sur une corde, à une case donnée (0 = corde à vide). */
export function pitchAt(string: StringNo, fret: number): number {
  return (OPEN_PITCH[string] + fret) % 12
}

export function pitchName(pitch: number, notation: Notation): string {
  return NAMES[notation][((pitch % 12) + 12) % 12]
}

export function noteName(p: Pos, notation: Notation): string {
  return pitchName(pitchAt(p.string, p.fret), notation)
}

export const isNatural = (pitch: number): boolean => ![1, 3, 6, 8, 10].includes(((pitch % 12) + 12) % 12)

/** Toutes les cases (de 0 à maxFret) qui jouent une même note. */
export function positionsOf(pitch: number, maxFret: number): Pos[] {
  const out: Pos[] = []
  for (const string of STRINGS) for (let fret = 0; fret <= maxFret; fret++) if (pitchAt(string, fret) === pitch) out.push({ string, fret })
  return out
}

export const samePos = (a: Pos, b: Pos): boolean => a.string === b.string && a.fret === b.fret

/** Phrase lisible pour décrire une case : « corde 3, case 2 » ou « corde 3 à vide ». */
export function describePos(p: Pos): string {
  return p.fret === 0 ? `corde ${p.string} à vide` : `corde ${p.string}, case ${p.fret}`
}
