import type { ChordId } from './chords'
import type { Pos } from '../engine/fretboard'

/** Pièces de la guitare représentées sur le schéma. */
export type GuitarPart = 'tete' | 'mecaniques' | 'manche' | 'frettes' | 'caisse' | 'rosace' | 'chevalet'

/** Un coup de main droite : D = vers le bas, U = vers le haut, - = on ne gratte pas. */
export type Strum = 'D' | 'U' | '-'

/** Un coup d'accompagnement : B1 et B2 sont les deux basses d'un accord, jouées seules ; un chiffre est une corde jouée seule, pour un arpège. */
export type Stroke = Strum | 'B1' | 'B2' | '1' | '2' | '3' | '4' | '5' | '6'

/** Une note par croche, huit par mesure ; null laisse sonner la note précédente. */
export type Melody = (Pos | null)[]

export type Illustration =
  | { kind: 'parts'; highlight?: GuitarPart[] }
  | { kind: 'strings'; highlight?: 1 | 2 | 3 | 4 | 5 | 6 }
  | { kind: 'chord'; chord: ChordId; hideName?: boolean }
  /** `first` : première case montrée, pour un schéma plus loin sur le manche. */
  | { kind: 'fretboard'; first?: number; frets: number; marks: (Pos & { label?: string; finger?: number })[]; names?: boolean }
  /** Plusieurs accords côte à côte. */
  | { kind: 'chords'; chords: ChordId[] }
  /** Une mesure à 4 temps découpée en 8 : 1 et 2 et 3 et 4 et. */
  | { kind: 'strum'; pattern: Stroke[]; chord?: ChordId }
  /** Une grille : un accord par mesure, avec une rythmique, qu'on peut écouter. */
  | { kind: 'grille'; chords: ChordId[]; pattern: Stroke[]; /** L'élève joue avec un capodastre : l'application, qui joue sans, ne l'accompagne pas. */ seul?: true }
  /** Une mélodie à écouter. `marks` : toutes les notes de la position, avec leur doigt. */
  | { kind: 'melodie'; melody: Melody; frets: number; marks: (Pos & { finger?: number })[] }
  /** Une forme d'accord jouée derrière un capodastre, à comparer avec la même forme sans lui. */
  | { kind: 'capo'; chord: ChordId; fret: number }
  /** L'accordeur, utilisable sur place. */
  | { kind: 'accordeur' }
  /** La main gauche avec le numéro de chaque doigt. */
  | { kind: 'hand' }
  /** Une personne assise avec sa guitare. `bon` est la bonne position ; `annotated` ajoute les consignes. */
  | { kind: 'posture'; variant: 'bon' | 'manche-bas' | 'manche-plat'; annotated?: boolean }
  /** Un doigt posé sur une corde, vu de dessus, dans une case. */
  | { kind: 'appui'; variant: 'bon' | 'loin' | 'erreurs' }
  /** Le manche vu par le bout, avec la place du pouce. */
  | { kind: 'pouce' }
  /** Le médiator tenu entre le pouce et l'index. */
  | { kind: 'mediator' }

/**
 * Dans tous les textes, {s1} à {s6} sont remplacés par le nom de la note à vide
 * de la corde correspondante (Mi, La… ou E, A…, selon le réglage de l'utilisateur).
 * {c:Em} donne le nom d'un accord, et {n:5} celui d'une note (0 = Do, 5 = Fa, 11 = Si).
 */
export interface ChoiceExercise {
  type: 'choice'
  prompt: string
  /** `why` explique pourquoi un mauvais choix est faux. */
  options: { text: string; why?: string; picture?: Illustration }[]
  /** Indice de la bonne réponse dans `options`. */
  answer: number
  explain: string
  hint?: string
  /** Schéma affiché au-dessus des réponses. */
  illustration?: Illustration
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

/** Toucher une case du manche : `targets` liste toutes les cases acceptées. */
export interface FretExercise {
  type: 'fret'
  prompt: string
  frets: number
  targets: Pos[]
  /** Affiche le nom de la note sur les cases pointées une fois validé. */
  explain: string
  hint?: string
}

/** Placer ses doigts : l'élève touche chaque case de l'accord, une par corde. */
export interface ChordExercise {
  type: 'chord'
  prompt: string
  chord: ChordId
  explain: string
  hint?: string
}

/** Reproduire une rythmique de 8 coups : l'élève choisit bas, haut ou pause pour chaque case. */
export interface StrumExercise {
  type: 'strum'
  prompt: string
  pattern: Strum[]
  /** L'accord sur lequel le motif est joué ; Mi mineur si absent. Varié d'une question à l'autre pour que l'oreille se concentre sur le rythme. */
  chord?: ChordId
  explain: string
  hint?: string
}

/** Toucher une pièce sur le dessin de la guitare. */
export interface PartExercise {
  type: 'part'
  prompt: string
  target: GuitarPart
  explain: string
  hint?: string
}

export type Exercise = PartExercise | ChoiceExercise | MatchExercise | OrderExercise | FretExercise | ChordExercise | StrumExercise

export type Step =
  | { kind: 'info'; title: string; body: string[]; illustration?: Illustration }
  | { kind: 'exercise'; exercise: Exercise }
  /** « À toi de jouer » : l'élève le fait sur sa vraie guitare, puis dit qu'il a essayé. Pas de note, pas d'erreur. */
  | { kind: 'practice'; title: string; body: string[]; illustration?: Illustration; seconds?: number; /** L'élève compte ses changements entre ces deux accords, et son chiffre est gardé. */ count?: [ChordId, ChordId] }

export interface Lesson {
  id: string
  universeId: string
  title: string
  summary: string
  /** Durée estimée, en minutes */
  minutes: number
  steps: Step[]
}
