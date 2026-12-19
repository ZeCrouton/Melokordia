import type { Notation } from '../storage/schema'
import { pitchName } from '../engine/fretboard'
import type { Pos, StringNo } from '../engine/fretboard'

export type ChordId = 'Em' | 'Am' | 'E' | 'A' | 'D' | 'C' | 'G' | 'Dm'

export interface Chord {
  id: ChordId
  /** Hauteur de la fondamentale (0 = Do). */
  root: number
  minor: boolean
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
]

/** Les accords de l'univers « Apprendre les premiers accords », dans l'ordre de CHORDS. */
export const BASE_CHORDS: ChordId[] = ['Em', 'Am', 'E', 'A', 'D', 'C', 'G', 'Dm']

export const chordById = (id: ChordId): Chord => CHORDS.find((c) => c.id === id) as Chord

const STRING_ORDER: StringNo[] = [6, 5, 4, 3, 2, 1]

/** Symbole de l'accord selon la notation : « Mim » / « Em », « Do » / « C »… */
export function chordSymbol(c: Chord, notation: Notation): string {
  const root = pitchName(c.root, notation)
  return c.minor ? `${root}m` : root
}

/** Nom complet en toutes lettres : « Mi mineur » / « E minor ». */
export function chordName(c: Chord, notation: Notation): string {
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

export function mutedStrings(c: Chord): StringNo[] {
  return STRING_ORDER.filter((_, i) => c.frets[i] === -1)
}

export function openStrings(c: Chord): StringNo[] {
  return STRING_ORDER.filter((_, i) => c.frets[i] === 0)
}
