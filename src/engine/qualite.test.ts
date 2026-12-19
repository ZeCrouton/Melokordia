import { describe, expect, it } from 'vitest'
import { CHORDS } from '../content/chords'
import { LESSONS } from '../content/lessons'
import { pitchAt, STRINGS } from './fretboard'
import { PRAISE, TRY_AGAIN } from '../components/exercises/feedback-texts'

/** Garde-fous de qualité : voir CONTENU.md. Ils protègent le ton et l'exactitude du contenu. */

const textsOf = (v: unknown): string[] =>
  typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(textsOf) : v && typeof v === 'object' ? Object.values(v).flatMap(textsOf) : []

describe('ton du contenu', () => {
  const all = [...LESSONS.flatMap((l) => textsOf(l)), ...PRAISE, ...TRY_AGAIN]
  it('reste sobre : pas de point d’exclamation ni de formules enfantines', () => {
    const bad = all.filter((s) => /!/.test(s) || /\b(bravo|oups|super|génial|youpi|pas de panique)\b/i.test(s))
    expect(bad).toEqual([])
  })
  it('ne laisse aucun brouillon dans les textes', () => {
    expect(all.filter((s) => /\.\.\.|\bTODO\b|\bnon,/i.test(s))).toEqual([])
  })
  it('explique chaque réponse : une explication d’au moins une phrase construite', () => {
    const short = LESSONS.flatMap((l) =>
      l.steps.flatMap((s) => (s.kind === 'exercise' && s.exercise.explain.length < 45 ? [`${l.id} : ${s.exercise.prompt} → ${s.exercise.explain}`] : [])),
    )
    expect(short).toEqual([])
  })
  it('donne un indice à chaque exercice', () => {
    const none = LESSONS.flatMap((l) => l.steps.flatMap((s) => (s.kind === 'exercise' && !s.exercise.hint ? [`${l.id} : ${s.exercise.prompt}`] : [])))
    expect(none).toEqual([])
  })
})

describe('exactitude des accords', () => {
  const sounded = (c: (typeof CHORDS)[number]) => STRINGS.map((s, i) => ({ s, f: c.frets[i] })).filter((x) => x.f >= 0)
  it('joue dans chaque accord la fondamentale en note la plus grave (les croix sont justifiées)', () => {
    for (const c of CHORDS) {
      const bass = sounded(c)[0]
      expect(pitchAt(bass.s, bass.f), c.id).toBe(c.root)
    }
  })
  it('ne joue que des notes de l’accord, sans corde à écarter', () => {
    for (const c of CHORDS) {
      const tones = new Set([c.root, (c.root + (c.minor ? 3 : 4)) % 12, (c.root + 7) % 12])
      for (const { s, f } of sounded(c)) expect(tones.has(pitchAt(s, f)), `${c.id} corde ${s}`).toBe(true)
    }
  })
  it('écarte seulement des cordes graves qui n’ont pas la fondamentale pour socle', () => {
    for (const c of CHORDS) {
      const played = sounded(c).map((x) => x.s)
      const first = Math.max(...played)
      expect(played.every((s) => s <= first), c.id).toBe(true)
      expect(c.frets.slice(0, 6 - first).every((f) => f === -1), c.id).toBe(true)
    }
  })
})
