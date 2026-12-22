import { lessonIdsOf } from './lessons'

export interface Universe {
  id: string
  order: number
  title: string
  summary: string
  /** Corde associée (6 = Mi grave … 1 = Mi aigu) : un univers par corde. */
  string: 1 | 2 | 3 | 4 | 5 | 6
  /** Couleur de l'univers (variable CSS). */
  color: string
  /** Identifiants des leçons de l'univers, dans l'ordre. */
  lessonIds: string[]
}

export const UNIVERSES: Universe[] = [
  {
    id: 'decouvrir',
    color: 'var(--color-u1)',
    order: 1,
    title: 'Découvrir sa guitare',
    summary: 'Les parties de la guitare, les six cordes, les frettes et l’accordage.',
    string: 6,
    lessonIds: lessonIdsOf('decouvrir'),
  },
  {
    id: 'mains',
    color: 'var(--color-u2)',
    order: 2,
    title: 'Bien positionner ses mains',
    summary: 'Tenir sa guitare, placer ses doigts, découvrir la main qui gratte.',
    string: 5,
    lessonIds: lessonIdsOf('mains'),
  },
  {
    id: 'accords',
    color: 'var(--color-u3)',
    order: 3,
    title: 'Apprendre les premiers accords',
    summary: 'Les huit premiers accords, un par un, avec leurs schémas.',
    string: 4,
    lessonIds: lessonIdsOf('accords'),
  },
  {
    id: 'rythme',
    color: 'var(--color-u4)',
    order: 4,
    title: 'Apprendre le rythme',
    summary: 'La pulsation, les mouvements vers le bas et vers le haut, le métronome.',
    string: 3,
    lessonIds: lessonIdsOf('rythme'),
  },
  {
    id: 'enchainer',
    color: 'var(--color-u5)',
    order: 5,
    title: 'Enchaîner les accords et jouer',
    summary: 'Passer d’un accord à l’autre en rythme, accompagner des chansons et lire une tablature.',
    string: 2,
    lessonIds: lessonIdsOf('enchainer'),
  },
  {
    id: 'progresser',
    color: 'var(--color-u6)',
    order: 6,
    title: 'Progresser',
    summary: 'Jeu aux doigts, accords barrés et de septième, oreille, suites d’accords, contretemps et premier solo.',
    string: 1,
    lessonIds: lessonIdsOf('progresser'),
  },
]

export function universeProgress(u: Universe, completed: string[]): number {
  if (u.lessonIds.length === 0) return 0
  return u.lessonIds.filter((id) => completed.includes(id)).length / u.lessonIds.length
}
