import type { ChordId } from '../chords'
import type { Pos } from '../../engine/fretboard'
import type { GuitarPart, Illustration, Step, Strum } from '../types'

/** Petites fonctions pour écrire les leçons sans répéter la structure à chaque étape. */

export const info = (title: string, body: string[], illustration?: Illustration): Step => ({ kind: 'info', title, body, illustration })

export const practice = (title: string, body: string[], illustration?: Illustration, seconds?: number, count?: [ChordId, ChordId]): Step => ({
  kind: 'practice',
  title,
  body,
  illustration,
  seconds,
  count,
})

/** `right` est la bonne réponse ; chaque mauvaise réponse vient avec sa raison. L'application mélange l'ordre. */
export const choice = (
  prompt: string,
  right: string,
  wrong: [text: string, why: string][],
  explain: string,
  hint?: string,
  illustration?: Illustration,
): Step => ({
  kind: 'exercise',
  exercise: {
    type: 'choice',
    prompt,
    options: [{ text: right }, ...wrong.map(([text, why]) => ({ text, why }))],
    answer: 0,
    explain,
    hint,
    illustration,
  },
})

export const match = (prompt: string, pairs: [string, string][], explain: string, hint?: string): Step => ({
  kind: 'exercise',
  exercise: { type: 'match', prompt, pairs, explain, hint },
})

export const order = (prompt: string, items: string[], explain: string, hint?: string): Step => ({
  kind: 'exercise',
  exercise: { type: 'order', prompt, items, explain, hint },
})

export const fret = (prompt: string, frets: number, targets: Pos[], explain: string, hint?: string, illustration?: Illustration): Step => ({
  kind: 'exercise',
  exercise: { type: 'fret', prompt, frets, targets, explain, hint, illustration },
})

export const chord = (prompt: string, id: ChordId, explain: string, hint?: string): Step => ({
  kind: 'exercise',
  exercise: { type: 'chord', prompt, chord: id, explain, hint },
})

export const strum = (prompt: string, pattern: Strum[], explain: string, hint?: string): Step => ({
  kind: 'exercise',
  exercise: { type: 'strum', prompt, pattern, explain, hint },
})

/** Toucher une pièce sur le dessin de la guitare. */
export const part = (prompt: string, target: GuitarPart, explain: string, hint?: string): Step => ({
  kind: 'exercise',
  exercise: { type: 'part', prompt, target, explain, hint },
})
