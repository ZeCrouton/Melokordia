import { barre, chordById, fretted, openStrings } from '../content/chords'
import type { Chord, ChordId } from '../content/chords'
import { LESSONS } from '../content/lessons'
import { FINGERS } from '../content/notes'
import type { Exercise, Strum } from '../content/types'
import type { SaveData } from '../storage/schema'
import { describePos, STRINGS } from './fretboard'
import type { StringNo } from './fretboard'
import { shuffled } from './shuffle'

/** Les séries d'entraînement libre : chaque question porte seulement sur ce que l'élève est censé connaître (voir practiceScope). */

export interface Family {
  id: 'visuelle' | 'placement' | 'accords' | 'rythmes' | 'changements'
  title: string
  text: string
  color: string
  /** La leçon qui ouvre la série : avant elle, il manque une notion pour répondre. */
  opensWith: string
  /** Nombre de questions d'une série, si l'élève en connaît assez. Zéro pour les changements, qui ne sont pas des questions. */
  size: number
}

export const FAMILIES: Family[] = [
  { id: 'visuelle', title: 'Reconnaissance visuelle', text: 'Retrouver une corde, une partie de la guitare ou le schéma d’un accord.', color: 'var(--color-u1)', opensWith: 'decouvrir-manche', size: 8 },
  { id: 'placement', title: 'Placement des doigts', text: 'Trouver sur le manche la bonne case pour une note, un accord ou un accordage.', color: 'var(--color-u2)', opensWith: 'decouvrir-manche', size: 8 },
  { id: 'accords', title: 'Mémorisation des accords', text: 'Placer un accord de mémoire à partir de son nom, et l’inverse.', color: 'var(--color-u3)', opensWith: 'accords-premiers', size: 8 },
  { id: 'rythmes', title: 'Rythmes à l’oreille', text: 'Retrouver à l’oreille les coups d’un motif.', color: 'var(--color-u4)', opensWith: 'rythme-motifs', size: 5 },
  { id: 'changements', title: 'Changements d’accords', text: 'Passer d’un accord à l’autre sur ta guitare, à un tempo qui monte.', color: 'var(--color-u5)', opensWith: 'enchainer-changer', size: 0 },
]

export const familyById = (id: string | undefined) => FAMILIES.find((f) => f.id === id)

const lessonExercises = (completed: string[]): Exercise[] =>
  LESSONS.filter((l) => completed.includes(l.id)).flatMap((l) => l.steps.flatMap((s) => (s.kind === 'exercise' ? [s.exercise] : [])))

/** Les accords déjà placés dans une leçon terminée. */
export const knownChords = (completed: string[]): ChordId[] => [...new Set(lessonExercises(completed).flatMap((e) => (e.type === 'chord' ? [e.chord] : [])))]

/** Ce sur quoi portent les exercices : les leçons terminées en Débutant ; toutes les notions et les accords cochés dans les autres modes. */
export function practiceScope({ settings, profile }: SaveData): { lessons: string[]; chords: ChordId[] } {
  if (settings.mode === 'perfectionnement' || settings.mode === 'libre') return { lessons: LESSONS.map((l) => l.id), chords: settings.accords }
  return { lessons: profile.completedLessons, chords: knownChords(profile.completedLessons) }
}

const fingerName = (n: number) => {
  const name = FINGERS[n - 1].name.toLowerCase()
  return /^[ai]/.test(name) ? `l’${name}` : `le ${name}`
}
const capital = (s: string) => s[0].toUpperCase() + s.slice(1)
const listed = (items: (string | number)[]) => (items.length > 1 ? `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}` : String(items[0]))

const positions = (c: Chord) => fretted(c).map(describePos).join(' ; ')
const fingering = (c: Chord) => {
  const bar = barre(c)
  const free = fretted(c).filter((p) => !bar || p.fret !== bar.fret)
  return [...(bar ? [`l’index (1) en barré à la case ${bar.fret}`] : []), ...free.map((p) => `${fingerName(p.finger)} (${p.finger}) sur la ${describePos(p)}`)].join(' ; ')
}
const shape = (c: Chord) => `${new Set(fretted(c).map((p) => p.finger)).size} doigts et ${fretted(c).length + openStrings(c).length} cordes jouées`

const openStringQuestion = (s: StringNo): Exercise => ({
  type: 'fret',
  prompt: `Touche la corde à vide qui donne ${s === 6 ? 'le {s6} le plus grave' : s === 1 ? 'le {s1} le plus aigu' : `la note {s${s}}`}.`,
  frets: 3,
  targets: [{ string: s, fret: 0 }],
  explain: `La corde ${s} à vide donne {s${s}}. De la corde 6 à la corde 1, les notes sont {s6}, {s5}, {s4}, {s3}, {s2}, {s1}.`,
  hint: `${s === 6 ? 'C’est la corde la plus épaisse.' : 'Pars de la corde 6, {s6}, et récite les notes à vide.'} Une corde à vide se touche au-dessus de la grosse barre.`,
})

const intervalQuestion = (string: StringNo, from: number, to: number): Exercise => {
  const gap = `${Math.abs(to - from)} demi-tons plus ${to > from ? 'haut' : 'bas'}`
  return {
    type: 'fret',
    prompt: `Tu joues la corde ${string}, case ${from}. Touche la note située ${gap}, sur la même corde.`,
    frets: 7,
    targets: [{ string, fret: to }],
    explain: `Une case vaut un demi-ton, et la note monte en allant vers la caisse : ${gap} que la case ${from}, c’est la case ${to}.`,
    hint: 'Une case vaut un demi-ton. La note monte vers la caisse et descend vers la tête.',
  }
}

const tuningQuestion = (from: 6 | 5 | 4 | 3 | 2): Exercise => ({
  type: 'fret',
  prompt: `Tu accordes la corde ${from - 1} à partir de la corde ${from}. Sur quelle case de la corde ${from} appuies-tu ?`,
  frets: 7,
  targets: [{ string: from, fret: from === 3 ? 4 : 5 }],
  explain:
    from === 3
      ? 'La case 4 de la corde 3 joue la même note que la corde 2 à vide, {s2}. C’est la seule paire de cordes voisines séparée de 4 demi-tons au lieu de 5.'
      : `La case 5 de la corde ${from} joue la même note que la corde ${from - 1} à vide, {s${from - 1}} : 5 demi-tons séparent ces deux cordes.`,
  hint: 'Le numéro de la case est le nombre de demi-tons entre les deux cordes : 5 partout, sauf entre les cordes 3 et 2.',
})

const fingerQuestions = (id: ChordId): Exercise[] => {
  const c = chordById(id)
  // Un doigt en barré touche plusieurs cordes : la question n'aurait pas une seule réponse.
  return fretted(c).filter((p) => p.fret !== barre(c)?.fret).map((p) => ({
    type: 'fret',
    prompt: `Pour {c:${id}}, où poses-tu ${fingerName(p.finger)} (${p.finger}) ?`,
    frets: 4,
    targets: [{ string: p.string, fret: p.fret }],
    explain: `{c:${id}} se place ainsi : ${fingering(c)}.`,
    hint: `${capital(fingerName(p.finger))} se pose à la case ${p.fret}. Il reste à trouver la corde.`,
  }))
}

const placeQuestion = (id: ChordId): Exercise => {
  const c = chordById(id)
  return { type: 'chord', prompt: `Place tes doigts pour {c:${id}}, de mémoire.`, chord: id, explain: `${capital(fingering(c))}.`, hint: `{c:${id}} se joue avec ${shape(c)}.` }
}

const others = (id: ChordId, known: ChordId[]) => shuffled(known.filter((k) => k !== id)).slice(0, 3)

const nameQuestion = (id: ChordId, known: ChordId[]): Exercise => ({
  type: 'choice',
  prompt: 'Quel est cet accord ?',
  illustration: { kind: 'chord', chord: id, hideName: true },
  options: [{ text: `{c:${id}}` }, ...others(id, known).map((k) => ({ text: `{c:${k}}`, why: `{c:${k}} se place autrement : ${positions(chordById(k))}.` }))],
  answer: 0,
  explain: `C’est {c:${id}}. Ses doigts vont ici : ${positions(chordById(id))}.`,
  hint: 'Regarde d’abord les croix, puis le nombre de doigts et leur place.',
})

const diagramQuestion = (id: ChordId, known: ChordId[]): Exercise => {
  const option = (k: ChordId) => ({ text: capital(positions(chordById(k))), picture: { kind: 'chord' as const, chord: k, hideName: true } })
  return {
    type: 'choice',
    prompt: `Quel schéma montre {c:${id}} ?`,
    options: [option(id), ...others(id, known).map((k) => ({ ...option(k), why: `Ce schéma est celui de {c:${k}}.` }))],
    answer: 0,
    explain: `{c:${id}} se joue avec ${shape(chordById(id))} : ${positions(chordById(id))}.`,
    hint: `{c:${id}} se joue avec ${shape(chordById(id))}.`,
  }
}

/** Les rythmiques de 4 à 7 coups où la main descend sur les temps et remonte sur les « et », avec le premier temps toujours joué. */
const MOTIFS: Strum[][] = Array.from({ length: 256 }, (_, n) => Array.from({ length: 8 }, (_, i): Strum => ((n >> i) & 1 ? (i % 2 ? 'U' : 'D') : '-'))).filter((p) => {
  const strokes = p.filter((s) => s !== '-').length
  return p[0] === 'D' && strokes >= 4 && strokes <= 7
})

const beats = (p: Strum[], stroke: Strum) => p.flatMap((s, i) => (s === stroke ? [Math.floor(i / 2) + 1] : []))

const rhythmQuestion = (pattern: Strum[], chord: ChordId): Exercise => {
  const up = beats(pattern, 'U')
  return {
    type: 'strum',
    prompt: 'Retrouve ce motif à l’oreille.',
    pattern,
    chord,
    explain: `Vers le bas sur ${listed(beats(pattern, 'D'))}${up.length ? `, vers le haut sur le « et » qui suit ${listed(up)}` : ''}. Ailleurs, la main passe sans gratter.`,
    hint: 'La main descend sur les chiffres et remonte sur les « et ». Réécoute en suivant la case qui s’allume : y a-t-il un coup à cet endroit ?',
  }
}

/** Toutes les questions possibles d'une famille pour cet élève. */
export function seriesPool(id: Family['id'], completed: string[], chords = knownChords(completed)): Exercise[] {
  switch (id) {
    case 'visuelle':
      return [...lessonExercises(completed).filter((e) => e.type === 'part'), ...STRINGS.map(openStringQuestion), ...chords.map((c) => diagramQuestion(c, chords))]
    case 'placement':
      return [
        ...shuffled(STRINGS.flatMap((s) => [1, 2, 3, 4, 5].flatMap((f) => [f - 3, f - 2, f + 2].filter((to) => to > 0).map((to) => intervalQuestion(s, f, to))))).slice(0, 8),
        ...(completed.includes('decouvrir-accordage') ? ([6, 5, 4, 3, 2] as const).map(tuningQuestion) : []),
        ...chords.flatMap(fingerQuestions),
      ]
    case 'accords':
      return [...chords.map(placeQuestion), ...chords.map((c) => nameQuestion(c, chords))]
    case 'rythmes':
      // Chaque motif sonne sur un accord connu tiré au hasard : un même accord à chaque question lasse vite l'oreille.
      return MOTIFS.map((m) => rhythmQuestion(m, shuffled(chords.length ? chords : ['Em' as ChordId])[0]))
    case 'changements':
      return []
  }
}

export const buildSeries = (f: Family, completed: string[], chords?: ChordId[]): Exercise[] => shuffled(seriesPool(f.id, completed, chords)).slice(0, f.size)

/** Deux accords à enchaîner, différents de la paire précédente quand c'est possible. */
export function pickPair(known: ChordId[], previous: ChordId[] = []): [ChordId, ChordId] {
  const pairs = known.flatMap((a, i) => known.slice(i + 1).map((b): [ChordId, ChordId] => [a, b]))
  const fresh = pairs.filter((p) => p.some((c) => !previous.includes(c)))
  return shuffled(fresh.length ? fresh : pairs)[0]
}

/** Ce que les doigts ont à faire entre deux accords : ceux qui restent posés, s'il y en a. */
export function changeTip([a, b]: [ChordId, ChordId]): string {
  // Un doigt garde sa place s'il appuie exactement au même endroit : l'index posé sur une corde n'est pas l'index en barré.
  const placed = (id: ChordId, finger: number) => fretted(chordById(id)).filter((p) => p.finger === finger).map(describePos).join()
  const stay = fretted(chordById(a)).filter((p) => placed(a, p.finger) === placed(b, p.finger))
  if (!stay.length) return 'Aucun doigt ne garde sa place : lève-les tous d’un coup et pose-les d’un coup, pour que le changement tienne en un seul mouvement.'
  const names = capital(listed(stay.map((p) => fingerName(p.finger))))
  return `${names} ${stay.length > 1 ? 'gardent leur' : 'garde sa'} place dans les deux accords : laisse-${stay.length > 1 ? 'les posés' : 'le posé'}, tu auras moins de doigts à déplacer.`
}
