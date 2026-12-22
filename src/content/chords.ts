import type { Notation } from '../storage/schema'
import { pitchName } from '../engine/fretboard'
import type { Pos, StringNo } from '../engine/fretboard'

export type ChordId = 'Em' | 'Am' | 'E' | 'A' | 'D' | 'C' | 'G' | 'Dm' | 'F' | 'A7' | 'D7' | 'Bm'

export interface Chord {
  id: ChordId
  /** Hauteur de la fondamentale (0 = Do). */
  root: number
  minor: boolean
  /** Accord majeur avec une septième mineure, comme La7. */
  seventh?: true
  /** Case par corde, de la 6 à la 1 : -1 = corde non jouée, 0 = à vide. */
  frets: [number, number, number, number, number, number]
  /** Doigt par corde, de la 6 à la 1 : 0 = aucun (corde à vide ou non jouée). */
  fingers: [number, number, number, number, number, number]
}

export const CHORDS: Chord[] = [
  { id: 'Em', root: 4, minor: true, frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0] },
  { id: 'Am', root: 9, minor: true, frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0] },
  { id: 'E', root: 4, minor: false, frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0] },
  { id: 'A', root: 9, minor: false, frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0] },
  { id: 'D', root: 2, minor: false, frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2] },
  { id: 'C', root: 0, minor: false, frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] },
  { id: 'G', root: 7, minor: false, frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3] },
  { id: 'Dm', root: 2, minor: true, frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1] },
  { id: 'F', root: 5, minor: false, frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1] },
  { id: 'A7', root: 9, minor: false, seventh: true, frets: [-1, 0, 2, 0, 2, 0], fingers: [0, 0, 1, 0, 3, 0] },
  { id: 'D7', root: 2, minor: false, seventh: true, frets: [-1, -1, 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3] },
  { id: 'Bm', root: 11, minor: true, frets: [-1, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1] },
]

/** Les accords de l'univers « Apprendre les premiers accords », dans l'ordre de CHORDS. */
export const BASE_CHORDS: ChordId[] = ['Em', 'Am', 'E', 'A', 'D', 'C', 'G', 'Dm']

export const chordById = (id: ChordId): Chord => CHORDS.find((c) => c.id === id) as Chord

/** Les notes de l'accord (0 = Do) : fondamentale, tierce, quinte, et septième s'il y en a une. */
export const tones = (c: Chord): number[] => [0, c.minor ? 3 : 4, 7, ...(c.seventh ? [10] : [])].map((n) => (c.root + n) % 12)

const STRING_ORDER: StringNo[] = [6, 5, 4, 3, 2, 1]

/** Symbole de l'accord selon la notation : « Mim » / « Em », « Do » / « C »… */
export function chordSymbol(c: Chord, notation: Notation): string {
  const root = pitchName(c.root, notation)
  return `${root}${c.minor ? 'm' : c.seventh ? '7' : ''}`
}

/** Nom complet en toutes lettres : « Mi mineur » / « E minor ». */
export function chordName(c: Chord, notation: Notation): string {
  if (c.seventh) return chordSymbol(c, notation)
  const root = pitchName(c.root, notation)
  if (notation === 'fr') return c.minor ? `${root} mineur` : `${root} majeur`
  return c.minor ? `${root} minor` : `${root} major`
}

/** Les cases à appuyer (corde, case, doigt), sans les cordes à vide ni les cordes muettes. */
export function fretted(c: Chord): (Pos & { finger: number })[] {
  const out: (Pos & { finger: number })[] = []
  STRING_ORDER.forEach((string, i) => {
    if (c.frets[i] > 0) out.push({ string, fret: c.frets[i], finger: c.fingers[i] })
  })
  return out
}

/** Le barré d'un accord : la case où un même doigt appuie sur plusieurs cordes, de la plus grave à la plus aiguë. */
export function barre(c: Chord): { fret: number; from: StringNo; to: StringNo } | null {
  const held = fretted(c).filter((p, _, all) => all.some((q) => q !== p && q.finger === p.finger))
  return held.length ? { fret: held[0].fret, from: held[0].string, to: held[held.length - 1].string } : null
}

/** Les deux cordes de la basse alternée : la fondamentale, puis la corde voisine (la 4 pour Sol, plus stable que la 5). */
export function basses(c: Chord): [Pos, Pos] {
  const root = STRING_ORDER[c.frets.findIndex((f) => f >= 0)]
  const other = (c.id === 'G' ? 4 : root - 1) as StringNo
  return [root, other].map((string) => ({ string, fret: c.frets[6 - string] })) as [Pos, Pos]
}

export function mutedStrings(c: Chord): StringNo[] {
  return STRING_ORDER.filter((_, i) => c.frets[i] === -1)
}

export function openStrings(c: Chord): StringNo[] {
  return STRING_ORDER.filter((_, i) => c.frets[i] === 0)
}
