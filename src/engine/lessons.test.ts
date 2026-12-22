import { describe, expect, it } from 'vitest'
import { LESSONS, lessonIdsOf } from '../content/lessons'
import { CHORDS } from '../content/chords'
import { withNotes } from '../content/notes'
import { UNIVERSES } from '../content/universes'
import { defaultData } from '../storage/schema'
import { isUnlocked, nextLesson } from './curriculum'
import { applyLessonResult, exerciseXp, lessonScore } from './progress'
import { knownChords } from './series'
import { shuffled } from './shuffle'

describe('contenu des leçons', () => {
  it('a des identifiants uniques et des univers existants', () => {
    const ids = LESSONS.map((l) => l.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const l of LESSONS) expect(UNIVERSES.some((u) => u.id === l.universeId)).toBe(true)
  })
  it('contient au moins un exercice par leçon', () => {
    for (const l of LESSONS) expect(l.steps.some((s) => s.kind === 'exercise')).toBe(true)
  })
  it('a des exercices valides, dans les deux notations', () => {
    for (const notation of ['fr', 'en'] as const) {
      for (const l of LESSONS)
        for (const s of l.steps) {
          const all = JSON.stringify(s)
          expect(withNotes(all, notation)).not.toMatch(/\{[scn][:\d]/)
          if (s.kind !== 'exercise') continue
          const e = s.exercise
          expect(e.explain.length).toBeGreaterThan(0)
          if (e.type === 'choice') {
            expect(e.answer).toBeGreaterThanOrEqual(0)
            expect(e.answer).toBeLessThan(e.options.length)
            const texts = e.options.map((o) => withNotes(o.text, notation))
            expect(new Set(texts).size).toBe(texts.length)
            e.options.forEach((o, i) => i !== e.answer && expect(o.why, `${l.id} : ${o.text}`).toBeTruthy())
          }
          if (e.type === 'match') {
            expect(e.pairs.length).toBeGreaterThanOrEqual(2)
            for (const side of [0, 1])
              expect(new Set(e.pairs.map((p) => withNotes(p[side], notation))).size).toBe(e.pairs.length)
          }
          if (e.type === 'order') {
            expect(e.items.length).toBeGreaterThanOrEqual(2)
            expect(new Set(e.items).size).toBe(e.items.length)
          }
          if (e.type === 'fret') {
            expect(e.targets.length).toBeGreaterThan(0)
            for (const p of e.targets) {
              expect(p.fret).toBeGreaterThanOrEqual(0)
              expect(p.fret).toBeLessThanOrEqual(e.frets)
            }
          }
          if (e.type === 'chord') expect(CHORDS.some((c) => c.id === e.chord)).toBe(true)
          if (e.type === 'strum') expect(e.pattern).toHaveLength(8)
        }
    }
  })
  it('a des étapes pratiques et des schémas valides', () => {
    for (const l of LESSONS)
      for (const s of l.steps) {
        const ill = s.kind === 'exercise' ? (s.exercise.type === 'choice' || s.exercise.type === 'fret' ? s.exercise.illustration : undefined) : s.illustration
        if (s.kind === 'practice') {
          expect(s.body.length, l.id).toBeGreaterThan(0)
          if (s.seconds !== undefined) expect(s.seconds).toBeGreaterThan(0)
        }
        if (ill?.kind === 'chords') for (const c of ill.chords) expect(CHORDS.some((x) => x.id === c), `${l.id} : ${c}`).toBe(true)
        if (ill?.kind === 'strum') expect([6, 8]).toContain(ill.pattern.length)
        if (ill?.kind === 'grille') {
          expect([6, 8]).toContain(ill.pattern.length)
          for (const c of ill.chords) expect(CHORDS.some((x) => x.id === c), `${l.id} : ${c}`).toBe(true)
        }
      }
  })
  it('garde des leçons de 3 à 8 minutes, avec au moins une pratique dans l’univers des accords', () => {
    for (const l of LESSONS) {
      expect(l.minutes, l.id).toBeGreaterThanOrEqual(3)
      expect(l.minutes, l.id).toBeLessThanOrEqual(8)
    }
    for (const id of lessonIdsOf('accords')) expect(LESSONS.find((l) => l.id === id)?.steps.some((s) => s.kind === 'practice'), id).toBe(true)
  })
  it('termine chaque leçon d’accords par une grille à jouer, avec le nouvel accord et seulement des accords déjà vus', () => {
    const ids = LESSONS.map((l) => l.id)
    for (const id of lessonIdsOf('accords')) {
      const last = LESSONS.find((l) => l.id === id)!.steps.at(-1)!
      const chords = last.kind === 'practice' && last.illustration?.kind === 'grille' ? last.illustration.chords : []
      expect(chords.length, id).toBeGreaterThan(0)
      const known = knownChords(ids.slice(0, ids.indexOf(id) + 1))
      const before = knownChords(ids.slice(0, ids.indexOf(id)))
      for (const c of chords) expect(known, `${id} : ${c}`).toContain(c)
      for (const c of known) if (!before.includes(c)) expect(chords, id).toContain(c)
    }
  })
  it('relie les leçons à leur univers', () => {
    expect(lessonIdsOf('decouvrir').length).toBe(4)
    expect(lessonIdsOf('accords').length).toBe(7)
    for (const u of UNIVERSES.slice(1)) expect(lessonIdsOf(u.id).length, u.id).toBeGreaterThan(0)
    expect(UNIVERSES[0].lessonIds).toEqual(lessonIdsOf('decouvrir'))
  })
})

describe('déblocage', () => {
  const [first, second] = LESSONS
  it('ouvre seulement la première leçon au départ', () => {
    expect(isUnlocked(first.id, [])).toBe(true)
    expect(isUnlocked(second.id, [])).toBe(false)
  })
  it('ouvre la suivante une fois la précédente terminée', () => {
    expect(isUnlocked(second.id, [first.id])).toBe(true)
  })
  it('refuse une leçon inconnue', () => {
    expect(isUnlocked('nimporte-quoi', [])).toBe(false)
  })
  it('donne la prochaine leçon, puis null quand tout est fait', () => {
    expect(nextLesson([])?.id).toBe(first.id)
    expect(nextLesson([first.id])?.id).toBe(second.id)
    expect(nextLesson(LESSONS.map((l) => l.id))).toBeNull()
  })
})

describe('XP et score', () => {
  it('donne moins d’XP après des erreurs', () => {
    expect([exerciseXp(0), exerciseXp(1), exerciseXp(2), exerciseXp(9)]).toEqual([5, 3, 1, 1])
  })
  it('calcule le score', () => {
    expect(lessonScore([0, 0, 0]).score).toBe(1)
    expect(lessonScore([0, 0, 0]).earned).toBe(20)
    expect(lessonScore([1, 1, 1]).earned).toBe(14)
  })
  it('crédite l’XP, la leçon et la session à la première réussite', () => {
    const out = applyLessonResult(defaultData(), 'a', [0, 0, 1], 4, '2026-12-19')
    expect(out.firstCompletion).toBe(true)
    expect(out.xpGained).toBe(18)
    expect(out.data.profile.xp).toBe(18)
    expect(out.data.profile.completedLessons).toEqual(['a'])
    expect(out.data.profile.lastLessonId).toBe('a')
    expect(out.data.sessions).toEqual([{ date: '2026-12-19', minutes: 4, xp: 18 }])
  })
  it('ne redonne pas d’XP en refaisant une leçon, mais garde le meilleur score', () => {
    const first = applyLessonResult(defaultData(), 'a', [1, 1], 3, '2026-12-19').data
    const again = applyLessonResult(first, 'a', [0, 0], 2, '2026-12-20')
    expect(again.firstCompletion).toBe(false)
    expect(again.xpGained).toBe(0)
    expect(again.data.profile.xp).toBe(first.profile.xp)
    expect(again.data.profile.completedLessons).toEqual(['a'])
    expect(again.data.profile.lessonStats.a).toEqual({ bestScore: 1, attempts: 2 })
  })
  it('ne baisse pas le meilleur score', () => {
    const best = applyLessonResult(defaultData(), 'a', [0], 1, '2026-12-19').data
    const worse = applyLessonResult(best, 'a', [3], 1, '2026-12-20').data
    expect(worse.profile.lessonStats.a.bestScore).toBe(1)
  })
})

describe('shuffled', () => {
  it('garde les mêmes éléments et ne renvoie jamais l’ordre d’origine si demandé', () => {
    const src = [1, 2, 3, 4]
    for (let i = 0; i < 50; i++) {
      const out = shuffled(src, true)
      expect([...out].sort()).toEqual(src)
      expect(out).not.toEqual(src)
    }
  })
})
