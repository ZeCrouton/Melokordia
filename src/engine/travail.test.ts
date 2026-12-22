import { describe, expect, it } from 'vitest'
import { CHORDS } from '../content/chords'
import type { ChordId } from '../content/chords'
import { LESSONS } from '../content/lessons'
import { withNotes } from '../content/notes'
import { GRILLES, LESSON_DRILLS } from '../content/travail'
import type { Drill } from '../content/travail'
import { UNIVERSES } from '../content/universes'
import { defaultData, sanitize } from '../storage/schema'
import type { DrillState, SaveData } from '../storage/schema'
import { applyDrillResult } from './progress'
import { knownChords } from './series'
import { addDays } from './stats'
import { buildSession, drillsOf, finishedModule, minutesOf, nextState, themeDrills } from './travail'

const IDS = LESSONS.map((l) => l.id)
const DAY = '2026-12-19'
const upTo = (id: string) => IDS.slice(0, IDS.indexOf(id) + 1)
const student = (done: string[], travail: Record<string, DrillState> = {}, settings: Partial<SaveData['settings']> = {}): SaveData => {
  const d = defaultData()
  return { ...d, settings: { ...d.settings, mode: 'debutant', ...settings }, profile: { ...d.profile, completedLessons: done, lastLessonId: done.at(-1) ?? null, travail } }
}
const ids = (d: SaveData, day = DAY) => buildSession(d, day).map((p) => p.drill.id)
const shown = (d: Drill): ChordId[] => {
  const it = d.illustration
  const staged = (d.stages ?? []).flatMap((st) => (st.chord ? [st.chord].flat() : []))
  const own: ChordId[] = it?.kind === 'chords' || it?.kind === 'grille' ? it.chords : it?.kind === 'chord' ? [it.chord] : it?.kind === 'strum' && it.chord ? [it.chord] : []
  return [...staged, ...own]
}
const cited = (d: Drill) => [...JSON.stringify([d.title, d.body, d.goal, d.stages, d.why]).matchAll(/\{c:(\w+)\}/g)].map((m) => m[1] as ChordId)

describe('exercices de travail', () => {
  const all = [...IDS.flatMap(drillsOf), ...buildSession(student(IDS), DAY).map((p) => p.drill)]
  it('en propose pour chaque leçon, sauf la première, où l’on ne joue pas encore', () => {
    expect(IDS.filter((id) => !drillsOf(id).length)).toEqual(['decouvrir-parties'])
    expect(LESSON_DRILLS.every((d) => IDS.includes(d.lessonId))).toBe(true)
    expect(new Set(LESSON_DRILLS.map((d) => d.id)).size).toBe(LESSON_DRILLS.length)
  })
  it('a des textes complets et sobres, dans les deux notations', () => {
    for (const d of all)
      for (const n of ['fr', 'en'] as const) {
        expect(withNotes(JSON.stringify(d), n), d.id).not.toMatch(/\{[scn][:\d]|undefined|!|\b(bravo|oups|super|génial)\b/i)
        expect(d.goal.length, d.id).toBeGreaterThan(20)
        expect(d.body.length + (d.stages?.length ?? 0) + (d.why?.length ?? 0), d.id).toBeGreaterThan(1)
      }
  })
  it('déclare tous les accords qu’il montre ou nomme', () => {
    for (const d of all) for (const c of [...shown(d), ...cited(d)]) expect(d.chords, `${d.id} : ${c}`).toContain(c)
  })
  it('a des grilles jouables avec les accords enseignés', () => {
    for (const g of GRILLES) for (const c of g) expect(CHORDS.some((x) => x.id === c)).toBe(true)
  })
})

describe('programme de la séance', () => {
  it('ne contient jamais un accord pas encore vu, ni deux fois le même exercice, à chaque étape du parcours', () => {
    for (const id of IDS) {
      const plan = buildSession(student(upTo(id)), DAY)
      const known = knownChords(upTo(id))
      for (const p of plan) for (const c of p.drill.chords) expect(known, `${id} : ${p.drill.id}`).toContain(c)
      expect(new Set(plan.map((p) => p.drill.id)).size).toBe(plan.length)
      expect(minutesOf(plan), id).toBeLessThanOrEqual(12)
      if (IDS.indexOf(id) >= IDS.indexOf('accords-sol')) expect(minutesOf(plan), id).toBeGreaterThanOrEqual(8)
    }
    expect(buildSession(student([]), DAY)).toEqual([])
    expect(buildSession(student(['decouvrir-parties']), DAY)).toEqual([])
  })
  it('suit l’ordre annoncé : échauffement, nouveauté, révision, grille avec le nouvel accord', () => {
    const plan = buildSession(student(upTo('accords-sol')), DAY)
    expect([...new Set(plan.map((p) => p.part))]).toEqual(['Échauffement', 'Ce que tu viens d’apprendre', 'Révision', 'Jouer'])
    expect(plan.filter((p) => p.part === 'Ce que tu viens d’apprendre').map((p) => p.drill.id)).toEqual(['net-G', 'change-C-G'])
    expect(plan.at(-1)!.drill.chords).toContain('G')
  })
  it('fait revenir en premier ce qui est à retravailler, et laisse reposer ce qui est acquis', () => {
    const done = upTo('accords-sol')
    const yesterday = addDays(DAY, -1)
    const plan = ids(student(done, { 'change-Em-Am': { last: yesterday, level: 0 }, 'coups-reguliers': { last: yesterday, level: 1 }, 'net-G': { last: yesterday, level: 1 } }))
    expect(plan).toContain('change-Em-Am')
    expect(plan).not.toContain('coups-reguliers')
    expect(plan).not.toContain('net-G')
    const later = buildSession(student(done, { 'coups-reguliers': { last: yesterday, level: 1 } }), addDays(DAY, 2))
    expect(later.find((p) => p.drill.id === 'coups-reguliers')?.reason).toBe('Acquis, vu il y a 3 jours')
  })
  it('redonne le lendemain une grille à retravailler', () => {
    const done = upTo('accords-memo')
    expect(ids(student(done, { 'grille-Em-Am-Em-Am': { last: addDays(DAY, -1), level: 0 } })).at(-1)).toBe('grille-Em-Am-Em-Am')
  })
  it('laisse partir les tout premiers gestes une fois bien acquis', () => {
    const old = { last: '2026-01-01', level: 3 }
    expect(ids(student(upTo('accords-sol'), { 'cordes-viser': old }))).not.toContain('cordes-viser')
    expect(ids(student(upTo('accords-sol'), { 'cordes-viser': { ...old, level: 2 } }))).toContain('cordes-viser')
  })
  it('change de grille d’une séance à l’autre', () => {
    const done = upTo('accords-memo')
    const first = ids(student(done)).at(-1)!
    expect(ids(student(done, { [first]: { last: DAY, level: 1 } }), addDays(DAY, 1)).at(-1)).not.toBe(first)
  })
  it('consolide un module entier en une quinzaine de minutes', () => {
    for (const u of UNIVERSES.slice(2)) {
      const plan = buildSession(student(upTo(u.lessonIds.at(-1)!)), DAY, u.id)
      const own = u.lessonIds.flatMap(drillsOf).map((d) => d.id)
      expect(minutesOf(plan), u.id).toBeGreaterThanOrEqual(8)
      expect(minutesOf(plan), u.id).toBeLessThanOrEqual(16)
      for (const p of plan) if (p.part === 'Le module') expect(own).toContain(p.drill.id)
    }
    expect(finishedModule('accords-memo', upTo('accords-memo'))?.id).toBe('accords')
    expect(finishedModule('accords-memo', ['accords-memo'])).toBeUndefined()
    expect(finishedModule('accords-sol', IDS)).toBeUndefined()
  })
  it('part des accords cochés dans les autres modes', () => {
    for (const mode of ['perfectionnement', 'libre'] as const)
      for (const accords of [['G', 'Dm'], ['Em', 'Am', 'F']] as ChordId[][]) {
        const plan = buildSession(student([], {}, { mode, accords }), DAY)
        for (const p of plan) for (const c of p.drill.chords) expect(accords).toContain(c)
        expect(plan.some((p) => p.drill.id.startsWith('change-'))).toBe(true)
        expect(plan.at(-1)!.part).toBe('Jouer')
        expect(minutesOf(plan)).toBeGreaterThanOrEqual(8)
      }
  })
})

describe('exercices au choix, par thème', () => {
  it('en a au moins quatre par thème, et une dizaine en rythme, une fois tout appris', () => {
    for (const u of UNIVERSES) expect(themeDrills(student(IDS), u).length, u.id).toBeGreaterThanOrEqual(4)
    expect(themeDrills(student(IDS), UNIVERSES[3]).length).toBeGreaterThanOrEqual(10)
  })
  it('ne propose que ce qui a été vu, et toujours les exercices de la leçon terminée', () => {
    for (const id of IDS) {
      const data = student(upTo(id))
      const known = knownChords(upTo(id))
      const all = UNIVERSES.map((u) => themeDrills(data, u))
      for (const d of all.flat()) for (const c of d.chords) expect(known, `${id} : ${d.id}`).toContain(c)
      for (const list of all) expect(new Set(list.map((d) => d.id)).size).toBe(list.length)
      const ids = all.flat().map((d) => d.id)
      for (const d of drillsOf(id)) expect(ids, id).toContain(d.id)
    }
  })
  it('ouvre tous les thèmes dans les autres modes, avec les accords cochés seulement', () => {
    for (const accords of [['Em', 'Am'], ['C', 'F'], ['G', 'Dm']] as ChordId[][])
      for (const u of UNIVERSES) {
        const list = themeDrills(student([], {}, { mode: 'libre', accords }), u)
        expect(list.length, `${u.id} ${accords}`).toBeGreaterThan(0)
        for (const d of list) for (const c of d.chords) expect(accords).toContain(c)
      }
  })
})

describe('retour des exercices', () => {
  it('espace les retours de 3, 7 puis 14 jours, et revient au lendemain en cas de difficulté', () => {
    let s = nextState(undefined, true, DAY)
    expect(s).toEqual({ last: DAY, level: 1 })
    expect(nextState(s, true, DAY)).toBe(s)
    for (let i = 1; i < 6; i++) s = nextState(s, true, addDays(DAY, i))
    expect(s.level).toBe(3)
    expect(nextState(s, false, DAY)).toEqual({ last: DAY, level: 0 })
    expect(nextState({ last: DAY, level: 0 }, true, DAY).level).toBe(0)
  })
  it('traverse un mois, une année et un changement d’heure', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2026-03-28', 3)).toBe('2026-03-31')
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28')
  })
  it('enregistre chaque exercice dans une seule séance, dont le temps et l’XP s’additionnent', () => {
    const start = student(upTo('accords-sol'))
    const a = applyDrillResult(start, start.sessions, { id: 'net-G', chords: ['G'] }, { ok: true, seconds: 90, minutes: 2 }, DAY).data
    const b = applyDrillResult(a, start.sessions, { id: 'change-C-G', chords: ['C', 'G'] }, { ok: false, seconds: 120, minutes: 4 }, DAY).data
    expect(b.sessions).toEqual([{ date: DAY, minutes: 4, xp: 7 }])
    expect(b.profile.travail).toEqual({ 'net-G': { last: DAY, level: 1 }, 'change-C-G': { last: DAY, level: 0 } })
    expect(b.profile.xp).toBe(start.profile.xp + 7)
    // Seul un exercice acquis compte pour la maîtrise d'un accord.
    expect(b.profile.playedDays).toEqual({ G: [DAY] })
    expect(sanitize(JSON.parse(JSON.stringify(b)))).toEqual(b)
  })
  it('donne le même XP quel que soit le verdict, une fois par jour, et rien si l’exercice est à peine lancé', () => {
    const start = student([])
    const drill = { id: 'net-G', chords: ['G'] as ChordId[] }
    const play = (d: typeof start, ok: boolean, seconds: number, day = DAY) => applyDrillResult(d, d.sessions, drill, { ok, seconds, minutes: 1 }, day)
    expect(play(start, true, 90).xpGained).toBe(play(start, false, 90).xpGained)
    const once = play(start, true, 90)
    expect(once.xpGained).toBe(3)
    expect(play(once.data, true, 90).xpGained).toBe(0)
    expect(play(once.data, true, 90, addDays(DAY, 1)).xpGained).toBe(3)
    expect(play(start, true, 5).xpGained).toBe(0)
    expect(play(start, true, 5).data.profile.playedDays).toEqual({})
    const near = { ...start, profile: { ...start.profile, xp: 48 } }
    expect(play(near, true, 90).levelUp).toBe(2)
  })
  it('écarte un suivi abîmé, et accepte une ancienne sauvegarde sans suivi', () => {
    expect(sanitize({ profile: { travail: { a: { last: 'hier', level: 1 }, b: { last: DAY, level: 99 }, c: 4 } } }).profile.travail).toEqual({ b: { last: DAY, level: 3 } })
    expect(sanitize({ profile: {} }).profile.travail).toEqual({})
  })
})

describe('exercices guidés', () => {
  const guided = [...IDS.flatMap(drillsOf)].filter((d) => d.stages)
  it('chaque étape a une consigne courte, une mesure complète et un nombre de mesures', () => {
    expect(guided.length).toBeGreaterThan(0)
    for (const d of guided) {
      expect(d.stages!.length, d.id).toBeGreaterThanOrEqual(2)
      for (const st of d.stages!) {
        // Une seule durée de mesure par exercice : le lecteur la prend dans la première étape.
        expect([6, 8], `${d.id} : ${st.title}`).toContain(st.pattern.length)
        expect(st.pattern, `${d.id} : ${st.title}`).toHaveLength(d.stages![0].pattern.length)
        expect(st.bars, `${d.id} : ${st.title}`).toBeGreaterThan(0)
        expect(st.text.split(/[.!?]/).filter(Boolean).length, `${d.id} : ${st.title}`).toBeLessThanOrEqual(3)
      }
    }
  })
})
