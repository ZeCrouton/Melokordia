import type { ChordId } from '../chords'
import type { Pos } from '../../engine/fretboard'
import type { GuitarPart, Illustration, Step, Strum } from '../types'

/** Petites fonctions pour écrire les leçons sans répéter la structure à chaque étape. */

export const info = (title: string, body: string[], illustration?: Illustration): Step => ({ kind: 'info', title, body, illustration })

export const practice = (title: string, body: string[], illustration?: Illustration, seconds?: number): Step => ({
  kind: 'practice',
  title,
  body,
  illustration,
  seconds,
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

export const fret = (prompt: string, frets: number, targets: Pos[], explain: string, hint?: string): Step => ({
  kind: 'exercise',
  exercise: { type: 'fret', prompt, frets, targets, explain, hint },
})

export const chord = (prompt: string, id: ChordId, explain: string, hint?: string): Step => ({
  kind: 'exercise',
  exercise: { type: 'chord', prompt, chord: id, explain, hint },
})

export const strum = (prompt: string, pattern: Strum[], explain: string, hint?: string): Step => ({
  kind: 'exercise',
  exercise: { type: 'strum', prompt, pattern, explain, hint },
})

/** Choix où chaque réponse est un dessin (avec une courte légende). `right` est la bonne. */
export const picChoice = (
  prompt: string,
  right: [text: string, picture: Illustration],
  wrong: [text: string, picture: Illustration, why: string][],
  explain: string,
  hint?: string,
): Step => ({
  kind: 'exercise',
  exercise: {
    type: 'choice',
    prompt,
    options: [{ text: right[0], picture: right[1] }, ...wrong.map(([text, picture, why]) => ({ text, picture, why }))],
    answer: 0,
    explain,
    hint,
  },
})

/** Toucher une pièce sur le dessin de la guitare. */
export const part = (prompt: string, target: GuitarPart, explain: string, hint?: string): Step => ({
  kind: 'exercise',
  exercise: { type: 'part', prompt, target, explain, hint },
})
