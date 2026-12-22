import { describe, expect, it } from 'vitest'
import { barre, basses, CHORDS } from '../content/chords'
import { LESSONS } from '../content/lessons'
import { AU_CLAIR } from '../content/lessons/mains'
import { withNotes } from '../content/notes'
import { PENTATONIQUE } from '../content/lessons/perfectionnement'
import { seriesPool } from './series'
import { pitchAt, samePos, STRINGS } from './fretboard'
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

describe('intérêt des questions', () => {
  const ids = LESSONS.map((l) => l.id)
  const series = (['visuelle', 'placement', 'accords', 'rythmes'] as const).flatMap((f) => seriesPool(f, ids))
  const exercises = [...LESSONS.flatMap((l) => l.steps.flatMap((s) => (s.kind === 'exercise' ? [s.exercise] : []))), ...series]
  it('parle de guitare, pas des codes de l’application', () => {
    const codes = /flèche|\brouge|\bbleue?\b|couleur|case vide|\bB[12]\b/i
    expect(exercises.flatMap(textsOf).filter((s) => codes.test(s))).toEqual([])
  })
  it('ne laisse pas deviner la bonne réponse à sa longueur', () => {
    const lengths = LESSONS.flatMap((l) => l.steps.flatMap((s) => (s.kind === 'exercise' && s.exercise.type === 'choice' ? [s.exercise] : []))).map((e) => {
      const n = e.options.map((o) => withNotes(o.text, 'fr').length)
      return { q: e.prompt, right: n[e.answer], wrong: Math.max(...n.filter((_, i) => i !== e.answer)) }
    })
    expect(lengths.filter((x) => x.right > x.wrong * 1.25 && x.right - x.wrong > 3).map((x) => x.q)).toEqual([])
    expect(lengths.filter((x) => x.right > x.wrong).length / lengths.length).toBeLessThan(0.3)
  })
  it('donne un indice qui aide à réfléchir, sans renvoyer en arrière', () => {
    expect(exercises.map((e) => e.hint ?? '').filter((h) => /\brelis|\bétape|premier schéma/i.test(h))).toEqual([])
  })
  it('ne demande jamais de recopier', () => {
    expect(exercises.filter((e) => /reprodui|recopie/i.test(e.prompt)).map((e) => e.prompt)).toEqual([])
    // La consigne ne donne pas la case à toucher.
    for (const e of exercises) if (e.type === 'fret') for (const p of e.targets) expect(e.prompt).not.toMatch(new RegExp(`corde ${p.string}, case ${p.fret}\\b`))
    // Un motif à retrouver à l'oreille n'est pas dessiné ailleurs dans la leçon.
    for (const l of LESSONS) {
      const drawn = l.steps.flatMap((s) => (s.kind !== 'exercise' && (s.illustration?.kind === 'strum' || s.illustration?.kind === 'grille') ? [s.illustration.pattern.join('')] : []))
      for (const s of l.steps) if (s.kind === 'exercise' && s.exercise.type === 'strum') expect(drawn, l.id).not.toContain(s.exercise.pattern.join(''))
    }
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
  it('joue une basse alternée faite de la fondamentale puis d’une autre note de l’accord', () => {
    for (const c of CHORDS) {
      const [b1, b2] = basses(c)
      expect(pitchAt(b1.string, b1.fret), c.id).toBe(c.root)
      expect([(c.root + (c.minor ? 3 : 4)) % 12, (c.root + 7) % 12], c.id).toContain(pitchAt(b2.string, b2.fret))
    }
    expect(CHORDS.filter(barre).map((c) => c.id)).toEqual(['F'])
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

describe('exactitude des mélodies', () => {
  const melodiesOf = (lessons: typeof LESSONS) => lessons.flatMap((l) => l.steps.flatMap((s) => (s.kind !== 'exercise' && s.illustration?.kind === 'melodie' ? [s.illustration] : [])))
  const melodies = melodiesOf(LESSONS)
  const solos = melodiesOf(LESSONS.filter((l) => l.id === 'progresser-pentatonique'))
  it('utilise la gamme pentatonique de La mineur : La, Do, Ré, Mi, Sol', () => {
    expect([...new Set(PENTATONIQUE.map((p) => pitchAt(p.string, p.fret)))].sort((a, b) => a - b)).toEqual([0, 2, 4, 7, 9])
    // Un doigt par case, à partir de la case 5.
    for (const p of PENTATONIQUE) expect(p.finger).toBe(p.fret - 4)
  })
  it('ne joue que des notes montrées sur le manche, par mesures entières', () => {
    expect(melodies.length).toBeGreaterThan(0)
    for (const m of melodies) {
      expect(m.melody.length % 8).toBe(0)
      for (const n of m.melody) if (n) expect(m.marks.some((p) => samePos(p, n))).toBe(true)
    }
  })
  it('joue « Au clair de la lune » : Sol Sol Sol La Si La, Sol Si La La Sol', () => {
    const notes = AU_CLAIR.kind === 'melodie' ? AU_CLAIR.melody.flatMap((n) => (n ? [pitchAt(n.string, n.fret)] : [])) : []
    expect(notes).toEqual([7, 7, 7, 9, 11, 9, 7, 11, 9, 9, 7])
  })
  it('termine les phrases sur la note annoncée : La pour la réponse', () => {
    for (const m of solos.slice(2)) {
      const last = m.melody.findLast((n) => n !== null)!
      expect(pitchAt(last.string, last.fret)).toBe(9)
    }
  })
})
