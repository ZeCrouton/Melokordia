export type Mode = 'debutant' | 'perfectionnement' | 'libre'

export interface ModeInfo {
  id: Mode
  title: string
  /** La réponse à « Où en es-tu avec la guitare ? ». */
  answer: string
  text: string
}

export const MODES: ModeInfo[] = [
  {
    id: 'debutant',
    title: 'Débutant',
    answer: 'Je débute',
    text: 'Un parcours complet, depuis la découverte de l’instrument. Chaque leçon ouvre la suivante, et les exercices s’ouvrent au fil des leçons.',
  },
  {
    id: 'perfectionnement',
    title: 'Perfectionnement',
    answer: 'Je connais les bases',
    text: 'Tu sais placer {c:Em}, {c:Am}, {c:C}, {c:G}, {c:D}, {c:E}, {c:A} et {c:Dm}, et tenir une rythmique simple. Le parcours commence aux changements d’accords. Les leçons de base restent ouvertes pour réviser.',
  },
  {
    id: 'libre',
    title: 'Libre',
    answer: 'Je veux juste m’entraîner',
    text: 'Pas de parcours à suivre. Tous les exercices sont ouverts, et tu choisis les accords que tu travailles.',
  },
]

export const modeInfo = (mode: Mode | null): ModeInfo => MODES.find((m) => m.id === mode) ?? MODES[0]
