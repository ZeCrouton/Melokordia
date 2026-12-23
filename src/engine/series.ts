import { barre, BASE_CHORDS, chordById, fretted, openStrings } from '../content/chords'
import type { Chord, ChordId } from '../content/chords'
import { LESSONS } from '../content/lessons'
import { pairQuestion, suiteQuestion } from '../content/lessons/approfondir'
import { FINGERS } from '../content/notes'
import type { Exercise, Strum } from '../content/types'
import type { SaveData } from '../storage/schema'
import { describePos, STRINGS } from './fretboard'
import type { StringNo } from './fretboard'
import { shuffled } from './shuffle'

/** Les séries d'entraînement libre : chaque question porte seulement sur ce que l'élève est censé connaître (voir practiceScope). */

export interface Family {
  id: 'visuelle' | 'placement' | 'accords' | 'rythmes' | 'oreille' | 'changements'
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
  { id: 'placement', title: 'Placement des doigts', text: 'Trouver sur le manche la bonne case pour un accord, un barré ou un accordage.', color: 'var(--color-u2)', opensWith: 'decouvrir-accordage', size: 8 },
  { id: 'accords', title: 'Mémorisation des accords', text: 'Placer un accord de mémoire, trouver le doigt qui fait grésiller une corde, préparer un changement.', color: 'var(--color-u3)', opensWith: 'accords-premiers', size: 8 },
  { id: 'rythmes', title: 'Rythmes à l’oreille', text: 'Retrouver à l’oreille les coups d’un motif, du plus simple au plus difficile.', color: 'var(--color-u4)', opensWith: 'rythme-motifs', size: 5 },
  { id: 'oreille', title: 'Majeur ou mineur, à l’oreille', text: 'Entendre si un accord est majeur ou mineur, seul puis dans une suite.', color: 'var(--color-u6)', opensWith: 'progresser-majeur-mineur', size: 8 },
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

/** Une corde grésille : retrouver de tête le doigt qui la tient. */
const buzzQuestions = (id: ChordId): Exercise[] => {
  const c = chordById(id)
  const held = (n: number) => fretted(c).filter((p) => p.finger === n)
  return fretted(c).map(({ string, finger }) => ({
    type: 'choice',
    prompt: `Tu joues {c:${id}} et seule la corde ${string} grésille. Quel doigt corriges-tu ?`,
    options: [finger, ...[1, 2, 3, 4].filter((n) => n !== finger)].map((n) => ({
      text: capital(fingerName(n)),
      why: n === finger ? undefined : held(n).length ? `${capital(fingerName(n))} appuie ailleurs : ${held(n).map(describePos).join(' ; ')}.` : `${capital(fingerName(n))} n’est pas posé dans {c:${id}}.`,
    })),
    answer: 0,
    explain: `Dans {c:${id}}, la corde ${string} est tenue par ${fingerName(finger)}. Rapproche-le de la frette, sans reposer tout l’accord.`,
    hint: `Refais la forme dans le vide : quel doigt vient sur la corde ${string} ?`,
  }))
}

/** La corde où commence le geste : toujours la note qui donne son nom à l'accord. */
const startQuestion = (id: ChordId): Exercise => {
  const c = chordById(id)
  const first = 6 - c.frets.findIndex((f) => f >= 0)
  return {
    type: 'choice',
    prompt: `Tu grattes {c:${id}} vers le bas. Par quelle corde commence ton geste ?`,
    options: [first, ...[6, 5, 4, 3].filter((n) => n !== first)].map((n) => ({
      text: `La corde ${n}`,
      why: n === first ? undefined : n > first ? `La corde ${n} sonnerait plus grave que {n:${c.root}}, la note qui doit servir de socle.` : `Tu laisserais de côté la corde ${first}, qui joue {n:${c.root}}, le socle de l’accord.`,
    })),
    answer: 0,
    explain: `La corde ${first} joue {n:${c.root}}, la note qui donne son nom à l’accord : elle doit être la plus grave que l’on entend.`,
    hint: 'La note la plus grave est celle qui donne son nom à l’accord. Sur quelle corde se trouve-t-elle ?',
  }
}

const FINGER_SETS = [[], [1], [2], [3], [1, 2], [2, 3], [1, 3]]

/** Les doigts qui restent posés d'un accord à l'autre, quand il y en a. */
const stayQuestions = (known: ChordId[]): Exercise[] =>
  known.flatMap((a, i) =>
    known.slice(i + 1).flatMap((b): Exercise[] => {
      const stay = stayingFingers(a, b)
      if (!stay.length) return []
      const name = (set: number[]) => (set.length ? capital(listed(set.map(fingerName))) : 'Aucun, ils bougent tous')
      const where = (id: ChordId, n: number) => fretted(chordById(id)).filter((p) => p.finger === n).map(describePos).join(' ; ') || 'nulle part'
      const why = (set: number[]) => {
        if (!set.length) return 'Au moins un doigt appuie exactement au même endroit dans les deux accords.'
        const moved = set.find((n) => !stay.includes(n))
        return moved ? `${capital(fingerName(moved))} change de place : {c:${a}}, ${where(a, moved)} ; {c:${b}}, ${where(b, moved)}.` : 'C’est juste, mais un autre doigt peut rester posé lui aussi.'
      }
      const wrong = shuffled(FINGER_SETS.filter((x) => x.join() !== stay.join())).slice(0, 3)
      return [
        {
          type: 'choice',
          prompt: `Tu passes de {c:${a}} à {c:${b}}. Que laisses-tu posé ?`,
          options: [{ text: name(stay) }, ...wrong.map((x) => ({ text: name(x), why: why(x) }))],
          answer: 0,
          explain: changeTip([a, b]),
          hint: 'Place les deux accords l’un après l’autre dans ta tête : quelles cases ont-ils en commun, avec le même doigt ?',
        },
      ]
    }),
  )

/** La forme de Fa se déplace : l'index choisit l'accord. */
const barreQuestion = (fret: number, pitch: number): Exercise => ({
  type: 'fret',
  prompt: `Avec la forme barrée de {c:F}, tu veux jouer {n:${pitch}} majeur. Touche la corde 6 à la case où ton index se pose.`,
  frets: 7,
  targets: [{ string: 6, fret }],
  explain: `À la case ${fret}, la corde 6 donne {n:${pitch}} : toute la forme sonne alors {n:${pitch}} majeur, sans changer un seul doigt.`,
  hint: 'L’index joue la note qui donne son nom à l’accord. À la case 1, c’est {n:5}, et chaque case monte d’un demi-ton.',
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

/** Nombre de temps où la main passe sans gratter. */
export const silentBeats = (p: Strum[]) => [0, 2, 4, 6].filter((i) => p[i] === '-').length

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

/** Des suites courantes avec un seul accord mineur, qui occupe chaque place aussi souvent que les autres. */
const SUITES: ChordId[][] = [
  ['Em', 'G', 'D', 'A'],
  ['Am', 'C', 'G', 'D'],
  ['G', 'Em', 'C', 'D'],
  ['C', 'Am', 'G', 'C'],
  ['G', 'D', 'Em', 'C'],
  ['D', 'G', 'Em', 'A'],
  ['G', 'C', 'D', 'Em'],
  ['C', 'G', 'D', 'Am'],
]

/**
 * Les questions d'écoute, de la plus facile à la plus difficile : même basse, basses différentes, suite de quatre accords.
 * Toujours sur les accords de base, même décochés : on les écoute, on ne les joue pas, et sans mineur la réponse serait toujours la même.
 */
function earLevels(): Exercise[][] {
  const pairs = BASE_CHORDS.flatMap((a) => BASE_CHORDS.filter((b) => b !== a).map((b): [ChordId, ChordId] => [a, b]))
  const sameRoot = ([a, b]: [ChordId, ChordId]) => chordById(a).root === chordById(b).root
  const ask = (p: [ChordId, ChordId]) => pairQuestion(...p)
  return [pairs.filter(sameRoot).map(ask), pairs.filter((p) => !sameRoot(p)).map(ask), SUITES.map(suiteQuestion)]
}

/** Toutes les questions possibles d'une famille pour cet élève. */
export function seriesPool(id: Family['id'], completed: string[], chords = knownChords(completed)): Exercise[] {
  switch (id) {
    case 'visuelle':
      return [...lessonExercises(completed).filter((e) => e.type === 'part'), ...STRINGS.map(openStringQuestion), ...chords.map((c) => diagramQuestion(c, chords))]
    case 'placement':
      return [
        ...(completed.includes('decouvrir-accordage') ? ([6, 5, 4, 3, 2] as const).map(tuningQuestion) : []),
        ...chords.flatMap(fingerQuestions),
        ...(completed.includes('progresser-fa') ? [barreQuestion(3, 7), barreQuestion(5, 9), barreQuestion(7, 11)] : []),
      ]
    case 'accords':
      return [...chords.map(placeQuestion), ...chords.map((c) => shuffled(buzzQuestions(c))[0]), ...chords.map(startQuestion), ...stayQuestions(chords)]
    case 'rythmes':
      // Chaque motif sonne sur un accord connu tiré au hasard : un même accord à chaque question lasse vite l'oreille.
      return MOTIFS.map((m) => rhythmQuestion(m, shuffled(chords.length ? chords : ['Em' as ChordId])[0]))
    case 'oreille':
      return earLevels().flat()
    case 'changements':
      return []
  }
}

export function buildSeries(f: Family, completed: string[], chords?: ChordId[]): Exercise[] {
  if (f.id === 'oreille') {
    const [near, far, suites] = earLevels().map((l) => shuffled(l))
    // Une question par réponse possible : tirées au hasard, les paires de majeurs reviendraient trop souvent.
    const each = [0, 1, 2, 3].map((n) => far.find((e) => e.type === 'choice' && e.answer === n)!)
    return [...near.slice(0, 2), ...shuffled(each), ...suites.slice(0, 2)]
  }
  const pool = shuffled(seriesPool(f.id, completed, chords))
  if (f.id !== 'rythmes') return pool.slice(0, f.size)
  // Du plus simple au plus difficile : chaque temps sans coup oblige à garder la pulsation soi-même.
  const level = (min: number, max: number, n: number) => pool.filter((e) => e.type === 'strum' && silentBeats(e.pattern) >= min && silentBeats(e.pattern) <= max).slice(0, n)
  return [...level(0, 0, 2), ...level(1, 1, 2), ...level(2, 3, 1)]
}

/** Deux accords à enchaîner, différents de la paire précédente quand c'est possible. */
export function pickPair(known: ChordId[], previous: ChordId[] = []): [ChordId, ChordId] {
  const pairs = known.flatMap((a, i) => known.slice(i + 1).map((b): [ChordId, ChordId] => [a, b]))
  const fresh = pairs.filter((p) => p.some((c) => !previous.includes(c)))
  return shuffled(fresh.length ? fresh : pairs)[0]
}

/** Un doigt garde sa place s'il appuie exactement au même endroit : l'index posé sur une corde n'est pas l'index en barré. */
function stayingFingers(a: ChordId, b: ChordId): number[] {
  const placed = (id: ChordId, finger: number) => fretted(chordById(id)).filter((p) => p.finger === finger).map(describePos).join()
  return [1, 2, 3, 4].filter((n) => placed(a, n) && placed(a, n) === placed(b, n))
}

/** Un doigt qui reste sur sa corde et n'avance ou ne recule que d'une case : il peut glisser au lieu de se lever. */
const slidingFinger = (a: ChordId, b: ChordId) => {
  const single = (id: ChordId) => fretted(chordById(id)).filter((p) => p.fret !== barre(chordById(id))?.fret)
  return single(a).find((p) => single(b).some((q) => q.finger === p.finger && q.string === p.string && Math.abs(q.fret - p.fret) === 1))
}

/** Ce que les doigts ont à faire entre deux accords : ceux qui restent posés, sinon celui qui glisse. */
export function changeTip([a, b]: [ChordId, ChordId]): string {
  const stay = stayingFingers(a, b)
  const slide = slidingFinger(a, b)
  if (!stay.length && slide) return `${capital(fingerName(slide.finger))} reste sur la corde ${slide.string} et glisse d’une case : garde-le au contact sans appuyer, il guide les autres doigts.`
  if (!stay.length) return 'Aucun doigt ne garde sa place : lève-les tous d’un coup et pose-les d’un coup, pour que le changement tienne en un seul mouvement.'
  const names = capital(listed(stay.map(fingerName)))
  return `${names} ${stay.length > 1 ? 'gardent leur' : 'garde sa'} place dans les deux accords : laisse-${stay.length > 1 ? 'les posés' : 'le posé'}, tu auras moins de doigts à déplacer.`
}
