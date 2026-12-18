/** Pièces de la guitare représentées sur le schéma. */
export type GuitarPart = 'tete' | 'mecaniques' | 'manche' | 'frettes' | 'caisse' | 'rosace' | 'chevalet'

export type Illustration =
  | { kind: 'parts'; highlight?: GuitarPart[] }
  | { kind: 'strings'; highlight?: 1 | 2 | 3 | 4 | 5 | 6 }

/**
 * Dans tous les textes, {s1} à {s6} sont remplacés par le nom de la note à vide
 * de la corde correspondante (Mi, La… ou E, A…, selon le réglage de l'utilisateur).
 */
export interface ChoiceExercise {
  type: 'choice'
  prompt: string
  /** `why` explique pourquoi un mauvais choix est faux. */
  options: { text: string; why?: string }[]
  /** Indice de la bonne réponse dans `options`. */
  answer: number
  explain: string
  hint?: string
}

export interface MatchExercise {
  type: 'match'
  prompt: string
  /** [élément, sa correspondance] */
  pairs: [string, string][]
  explain: string
  hint?: string
}

export interface OrderExercise {
  type: 'order'
  prompt: string
  /** Les éléments dans le bon ordre ; l'application les mélange. */
  items: string[]
  explain: string
  hint?: string
}

export type Exercise = ChoiceExercise | MatchExercise | OrderExercise

export type Step =
  | { kind: 'info'; title: string; body: string[]; illustration?: Illustration }
  | { kind: 'exercise'; exercise: Exercise }

export interface Lesson {
  id: string
  universeId: string
  title: string
  summary: string
  /** Durée estimée, en minutes */
  minutes: number
  steps: Step[]
}
