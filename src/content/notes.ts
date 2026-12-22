import type { Notation } from '../storage/schema'
import { pitchName } from '../engine/fretboard'
import { chordById, chordName } from './chords'
import type { ChordId } from './chords'

/** Cordes à vide d'une guitare accordée normalement, de la plus grave (6) à la plus aiguë (1). */
const OPEN_STRINGS = { 6: ['Mi', 'E'], 5: ['La', 'A'], 4: ['Ré', 'D'], 3: ['Sol', 'G'], 2: ['Si', 'B'], 1: ['Mi', 'E'] } as const

export function openStringName(string: 1 | 2 | 3 | 4 | 5 | 6, notation: Notation): string {
  return OPEN_STRINGS[string][notation === 'fr' ? 0 : 1]
}

/** Doigts de la main gauche : la couleur de chaque doigt est la même dans toute l'application. */
export const FINGERS = [
  { n: 1, name: 'Index', color: 'var(--color-finger-1)' },
  { n: 2, name: 'Majeur', color: 'var(--color-finger-2)' },
  { n: 3, name: 'Annulaire', color: 'var(--color-finger-3)' },
  { n: 4, name: 'Auriculaire', color: 'var(--color-finger-4)' },
] as const

/** Sans médiator, chaque doigt a sa corde : le pouce (p) les basses, l'index (i), le majeur (m) et l'annulaire (a) les cordes 3, 2 et 1. */
export const plucking = (string: number): { letter: string; name: string } =>
  string === 3 ? { letter: 'i', name: 'index' } : string === 2 ? { letter: 'm', name: 'majeur' } : string === 1 ? { letter: 'a', name: 'annulaire' } : { letter: 'p', name: 'pouce' }

/** Remplace {c:Em} par le nom de l'accord, {n:5} par celui de la note, et {s1} à {s6} par le nom de la note à vide de la corde, selon le réglage de notation. Un signe de ponctuation ne passe jamais seul à la ligne. */
export function withNotes(text: string, notation: Notation): string {
  return text
    .replace(/\{c:(\w+)\}/g, (_, id) => chordName(chordById(id as ChordId), notation))
    .replace(/\{n:(\d+)\}/g, (_, n) => pitchName(Number(n), notation))
    .replace(/\{s([1-6])\}/g, (_, n) => openStringName(Number(n) as 1 | 2 | 3 | 4 | 5 | 6, notation))
    .replace(/ ([;:?»])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
}
