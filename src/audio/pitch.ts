import { chordById } from '../content/chords'
import type { ChordId } from '../content/chords'
import type { StringNo } from '../engine/fretboard'

/** Numéro MIDI de chaque corde à vide, accordage standard : Mi2 La2 Ré3 Sol3 Si3 Mi4. */
const OPEN_MIDI: Record<StringNo, number> = { 6: 40, 5: 45, 4: 50, 3: 55, 2: 59, 1: 64 }

export const midiAt = (string: StringNo, fret: number): number => OPEN_MIDI[string] + fret

/** Fréquence en hertz d'une note MIDI (La4 = 69 = 440 Hz). */
export const freqOfMidi = (midi: number): number => 440 * 2 ** ((midi - 69) / 12)

export const freqAt = (string: StringNo, fret: number): number => freqOfMidi(midiAt(string, fret))

export interface ChordNote {
  string: StringNo
  fret: number
}

const ORDER: StringNo[] = [6, 5, 4, 3, 2, 1]

/** Les cordes jouées d'un accord, de la plus grave à la plus aiguë (les cordes en croix sont écartées). `null` : les six cordes à vide. */
export function chordNotes(id: ChordId | null): ChordNote[] {
  if (!id) return ORDER.map((string) => ({ string, fret: 0 }))
  const c = chordById(id)
  return ORDER.flatMap((string, i) => (c.frets[i] >= 0 ? [{ string, fret: c.frets[i] }] : []))
}
