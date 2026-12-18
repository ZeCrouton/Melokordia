export interface Universe {
  id: string
  order: number
  title: string
  summary: string
  /** Corde associée (6 = Mi grave … 1 = Mi aigu) : un univers par corde. */
  string: 1 | 2 | 3 | 4 | 5 | 6
  /** Identifiants des leçons, ajoutés à la phase 2. */
  lessonIds: string[]
}

export const UNIVERSES: Universe[] = [
  {
    id: 'decouvrir',
    order: 1,
    title: 'Découvrir sa guitare',
    summary: 'Les parties de la guitare, les six cordes, les frettes et l’accordage.',
    string: 6,
    lessonIds: [],
  },
  {
    id: 'mains',
    order: 2,
    title: 'Bien positionner ses mains',
    summary: 'Tenir sa guitare, placer ses doigts, découvrir la main droite.',
    string: 5,
    lessonIds: [],
  },
  {
    id: 'accords',
    order: 3,
    title: 'Apprendre les premiers accords',
    summary: 'Em, Am, C, G, D et E, un par un, avec leurs diagrammes.',
    string: 4,
    lessonIds: [],
  },
  {
    id: 'rythme',
    order: 4,
    title: 'Apprendre le rythme',
    summary: 'La pulsation, les mouvements vers le bas et vers le haut, le métronome.',
    string: 3,
    lessonIds: [],
  },
  {
    id: 'enchainer',
    order: 5,
    title: 'Enchaîner les accords et jouer',
    summary: 'Passer d’un accord à l’autre en rythme et accompagner un premier morceau.',
    string: 2,
    lessonIds: [],
  },
  {
    id: 'progresser',
    order: 6,
    title: 'Progresser',
    summary: 'Accords barrés, arpèges, nouvelles rythmiques.',
    string: 1,
    lessonIds: [],
  },
]

export function universeProgress(u: Universe, completed: string[]): number {
  if (u.lessonIds.length === 0) return 0
  return u.lessonIds.filter((id) => completed.includes(id)).length / u.lessonIds.length
}
