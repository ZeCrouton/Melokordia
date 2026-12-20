import { chordById } from '../content/chords'
import type { ChordId } from '../content/chords'
import { LESSONS } from '../content/lessons'
import { POP_FOLK, TEMPS } from '../content/lessons/rythme'
import { GRILLES, gridStages, LESSON_DRILLS, MORE_PAIRS, PARTNER } from '../content/travail'
import type { Drill } from '../content/travail'
import type { Stroke } from '../content/types'
import { UNIVERSES } from '../content/universes'
import type { Universe } from '../content/universes'
import type { DrillState, SaveData } from '../storage/schema'
import { changeTip, knownChords, practiceScope } from './series'
import { addDays, daysBetween } from './stats'

/** La séance de travail : ce qui vient d'être appris, ce qu'il est temps de revoir, puis de la musique. */

export type Part = 'Échauffement' | 'Ce que tu viens d’apprendre' | 'Le module' | 'Révision' | 'Jouer'
export interface PlannedDrill {
  part: Part
  drill: Drill
  /** Pourquoi cet exercice aujourd'hui. */
  reason: string
}

/** Jours avant le retour d'un exercice, selon le nombre de séances de suite où il était acquis. */
const DELAYS = [1, 3, 7, 14]
/** Le même délai, en toutes lettres. */
export const backIn = (level: number) => ['demain', 'dans 3 jours', 'dans une semaine', 'dans deux semaines'][Math.min(level, DELAYS.length - 1)]
export const delayOf = (level: number) => DELAYS[Math.min(level, DELAYS.length - 1)]

/** Un exercice à retravailler repart de zéro. Refait le même jour, un exercice acquis n'avance pas deux fois : c'est l'oubli entre deux jours qu'on teste. */
export function nextState(prev: DrillState | undefined, ok: boolean, today: string): DrillState {
  if (!ok) return { last: today, level: 0 }
  if (prev?.last === today) return prev
  return { last: today, level: Math.min((prev?.level ?? 0) + 1, DELAYS.length - 1) }
}

/** Un seul coup vers le bas, sur le 1 : le reste de la mesure est laissé au changement d'accord. */
const ONE_STROKE: Stroke[] = ['D', '-', '-', '-', '-', '-', '-', '-']

const cleanDrill = (id: ChordId): Drill => {
  const first = 6 - chordById(id).frets.findIndex((f) => f >= 0)
  return {
    id: `net-${id}`,
    title: `Faire sonner {c:${id}}`,
    body: [
      `Pose {c:${id}} et joue les cordes une par une, de la corde ${first} à la corde 1. Corrige le doigt responsable dès qu’une corde grésille ou s’éteint.`,
      'Enlève ensuite complètement la main, repose l’accord, et recommence : c’est la mise en place qui se travaille, pas seulement la tenue.',
    ],
    goal: 'Trois fois de suite, toutes les cordes sonnent net dès la pose.',
    illustration: { kind: 'chord', chord: id },
    seconds: 90,
    click: false,
    chords: [id],
  }
}

const changeDrill = (a: ChordId, b: ChordId): Drill => ({
  id: `change-${a}-${b}`,
  title: `De {c:${a}} à {c:${b}}`,
  body: ['Gratte un coup, compte jusqu’à 4, change d’accord, et recommence dans l’autre sens. Choisis un tempo où tu arrives toujours à temps.'],
  stages: [
    { title: `{c:${a}}`, text: `Un coup sur le 1 et compte jusqu’à 4. Pendant le 4, prépare {c:${b}}.`, pattern: ONE_STROKE, chord: a, bars: 1 },
    { title: `{c:${b}}`, text: `Un coup sur le 1 et compte jusqu’à 4. Pendant le 4, prépare {c:${a}}.`, pattern: ONE_STROKE, chord: b, bars: 1 },
  ],
  why: [changeTip([a, b]), 'Quand huit changements de suite sont réussis, accélère de 5 battements par minute.'],
  goal: 'Huit changements de suite à temps, avec un accord net à l’arrivée.',
  illustration: { kind: 'chords', chords: [a, b] },
  seconds: 120,
  click: true,
  chords: [a, b],
})

const gridDrill = (chords: ChordId[], popFolk: boolean): Drill => ({
  id: `grille-${chords.join('-')}`,
  title: 'Une grille à jouer',
  body: [popFolk ? 'Écoute la grille une fois, puis joue-la en boucle avec le motif pop-folk, un accord par mesure.' : 'Écoute la grille une fois, puis joue-la en boucle, un accord par mesure.'],
  stages: gridStages(chords, popFolk ? POP_FOLK : TEMPS, (c) => (popFolk ? `Le motif pop-folk sur {c:${c}}.` : `Quatre coups vers le bas sur {c:${c}}, en comptant 1, 2, 3, 4.`)),
  why: [...(popFolk ? ['Reviens à un coup par temps si un changement te fait perdre le fil.'] : []), 'Ici, on ne s’arrête pas pour corriger : on joue. Les défauts que tu entends deviennent le travail de la prochaine séance.'],
  goal: 'Quatre tours de suite sans t’arrêter.',
  seconds: 120,
  click: true,
  chords: [...new Set(chords)],
})

/** Les exercices d'une leçon : les siens, puis ceux des accords qu'elle enseigne. */
export function drillsOf(lessonId: string): Drill[] {
  const i = LESSONS.findIndex((l) => l.id === lessonId)
  const ids = LESSONS.map((l) => l.id)
  const before = knownChords(ids.slice(0, i))
  const fresh = knownChords(ids.slice(i, i + 1)).filter((c) => !before.includes(c))
  const last = fresh.at(-1)
  const partner = last && PARTNER[last]
  return [...LESSON_DRILLS.filter((d) => d.lessonId === lessonId), ...fresh.map(cleanDrill), ...(partner ? [changeDrill(partner, last)] : [])]
}

const isChange = (d: Drill) => d.id.startsWith('change-')
const byId = (drills: Drill[]) => [...new Map(drills.map((d) => [d.id, d])).values()]

/** Les changements d'accords à travailler avec ces accords. */
function changesOf(chords: ChordId[]): Drill[] {
  const pairs = [...(Object.entries(PARTNER) as [ChordId, ChordId][]).map(([b, a]): [ChordId, ChordId] => [a, b]), ...MORE_PAIRS].filter((p) => p.every((c) => chords.includes(c)))
  if (!pairs.length && chords.length > 1) pairs.push([chords[0], chords[1]])
  return pairs.map(([a, b]) => changeDrill(a, b))
}

/** Les grilles jouables avec ces accords ; à défaut, les deux premiers en alternance. */
function gridsOf(chords: ChordId[]): ChordId[][] {
  const grids = GRILLES.filter((g) => g.every((c) => chords.includes(c)))
  return grids.length || chords.length < 2 ? grids : [[chords[0], chords[1], chords[0], chords[1]]]
}
const knowsPopFolk = (data: SaveData) => data.settings.mode !== 'debutant' || data.profile.completedLessons.includes('rythme-motifs')

/** Tous les exercices d'un thème que l'élève peut jouer maintenant : ceux des leçons terminées en Débutant, tous dans les autres modes, avec les accords connus. */
export function themeDrills(data: SaveData, u: Universe): Drill[] {
  const { lessons, chords } = practiceScope(data)
  const own = u.lessonIds.filter((id) => lessons.includes(id))
  return byId([
    ...own.flatMap(drillsOf),
    ...(u.id === 'accords' && own.length ? [...chords.map(cleanDrill), ...changesOf(chords)] : []),
    ...(own.includes('enchainer-grille') ? gridsOf(chords).map((g) => gridDrill(g, knowsPopFolk(data))) : []),
  ]).filter((d) => d.chords.every((c) => chords.includes(c)))
}

/** Tout ce que l'élève peut réviser, du plus ancien au plus récent. */
function pool(data: SaveData): Drill[] {
  const { chords } = practiceScope(data)
  const done = data.profile.completedLessons
  const guided = data.settings.mode === 'debutant'
  // Hors du mode Débutant, les accords et les rythmes de base sont considérés comme connus.
  const lessons = LESSONS.filter((l) => done.includes(l.id) || (!guided && (l.universeId === 'accords' || l.universeId === 'rythme')))
  // Les tout premiers gestes quittent les révisions une fois bien acquis : jouer des accords les entretient.
  const basics = new Set(LESSON_DRILLS.filter((d) => /^(decouvrir|mains)-/.test(d.lessonId) && (data.profile.travail[d.id]?.level ?? 0) >= 3).map((d) => d.id))
  const has = (c: ChordId) => chords.includes(c)
  return byId([...lessons.flatMap((l) => drillsOf(l.id)), ...chords.map(cleanDrill), ...changesOf(chords)]).filter((d) => d.chords.every(has) && !basics.has(d.id))
}

const dueOn = (s: DrillState) => addDays(s.last, delayOf(s.level))

/** Plus le nombre est petit, plus c'est urgent : à retravailler, acquis mais à revoir, jamais fait, pas encore à revoir, déjà fait aujourd'hui. */
function urgency(s: DrillState | undefined, today: string): number {
  if (!s) return 2
  if (s.last >= today) return 4
  if (dueOn(s) > today) return 3
  return s.level === 0 ? 0 : 1
}

export function reasonOf(s: DrillState | undefined, today: string): string {
  if (!s) return 'Pas encore travaillé'
  const days = daysBetween(s.last, today)
  const ago = days <= 0 ? 'aujourd’hui' : days === 1 ? 'hier' : `il y a ${days} jours`
  return s.level === 0 ? `À retravailler, vu ${ago}` : `Acquis, vu ${ago}`
}

/** La séance du jour (environ 10 minutes), ou celle d'un module entier (environ 15). Vide tant qu'il n'y a rien à travailler. */
export function buildSession(data: SaveData, today: string, universeId?: string): PlannedDrill[] {
  const states = data.profile.travail
  const all = pool(data)
  const sorted = (drills: Drill[]) =>
    drills
      .map((d, i) => ({ d, i, s: states[d.id] }))
      .sort((a, b) => urgency(a.s, today) - urgency(b.s, today) || (a.s && b.s ? dueOn(a.s).localeCompare(dueOn(b.s)) : 0) || b.i - a.i)
      .map((x) => x.d)
  const plan = (part: Part, drills: Drill[]): PlannedDrill[] => drills.map((drill) => ({ part, drill, reason: reasonOf(states[drill.id], today) }))
  const time = (drills: Drill[]) => drills.reduce((sum, d) => sum + d.seconds, 0)

  const module = UNIVERSES.find((u) => u.id === universeId)
  const lesson = data.profile.lastLessonId
  const focus = module
    ? sorted(byId(module.lessonIds.flatMap(drillsOf))).slice(0, 5)
    : lesson && data.profile.completedLessons.includes(lesson)
      ? drillsOf(lesson).filter((d) => urgency(states[d.id], today) < 3).slice(0, 3)
      : []
  const free = (used: Drill[]) => all.filter((d) => !used.some((u) => u.id === d.id))

  const warm = sorted(free(focus).filter((d) => d.id.startsWith('net-')))[0] ?? free(focus).find((d) => d.id === 'quatre-doigts')
  const start = warm ? [warm] : []

  const chords = [...new Set([...practiceScope(data).chords, ...focus.flatMap((d) => d.chords)])]
  const popFolk = knowsPopFolk(data)
  const grids = gridsOf(chords)
  const news = focus.flatMap((d) => d.chords)
  const withNews = grids.filter((g) => g.some((c) => news.includes(c)))
  // D'abord une grille à retravailler, sinon celle jouée il y a le plus longtemps ; à égalité, la plus riche.
  const played = (g: Drill) => states[g.id]?.last ?? ''
  const built = (gs: ChordId[][]) => gs.map((g) => gridDrill(g, popFolk)).reverse().sort((a, b) => played(a).localeCompare(played(b)))
  const grid = built(grids).find((g) => urgency(states[g.id], today) === 0) ?? built(withNews.length ? withNews : grids)[0]
  const end = grid ? [grid] : []

  const review: Drill[] = []
  if (!module) {
    const queue = sorted(free([...focus, ...start]))
    // Changer d'accord est le cœur du travail : chaque séance en contient un, juste après ce qui est à retravailler.
    const change = focus.some(isChange) ? undefined : queue.find((d) => isChange(d) && urgency(states[d.id], today) < 3)
    const hard = queue.filter((d) => urgency(states[d.id], today) === 0)
    for (const d of byId([...hard, ...(change ? [change] : []), ...queue])) {
      const total = time([...start, ...focus, ...review, ...end])
      // Un exercice acquis récemment ne sert qu'à éviter une séance trop courte.
      if ((review.length && total + d.seconds > 630) || (urgency(states[d.id], today) >= 3 && total >= 300)) break
      review.push(d)
    }
  }
  return [...plan('Échauffement', start), ...plan(module ? 'Le module' : 'Ce que tu viens d’apprendre', focus), ...plan('Révision', review), ...plan('Jouer', end)]
}

export const minutesOf = (plan: PlannedDrill[]) => Math.round(plan.reduce((sum, p) => sum + p.drill.seconds, 0) / 60)

/** Le module qui se termine avec cette leçon, s'il y en a un : tout y est terminé et c'était la dernière de ses leçons dans l'ordre. */
export const finishedModule = (lessonId: string, completed: string[]) => UNIVERSES.find((u) => u.lessonIds.at(-1) === lessonId && u.lessonIds.every((id) => completed.includes(id)))
