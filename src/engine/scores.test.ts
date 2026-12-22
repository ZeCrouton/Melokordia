import { describe, expect, it } from 'vitest'
import { defaultData, KEEP_SCORES, sanitize } from '../storage/schema'
import { applyLessonResult } from './progress'
import { bestOf, pairKey, scoreIsGood, scoresOf, scoreText, withScore } from './scores'

const of = (...n: number[]) => n.map((x, i) => ({ date: `2026-12-0${i + 1}`, n: x }))

describe('changements en une minute', () => {
  it('garde le même score dans les deux sens, du plus ancien au plus récent', () => {
    expect(pairKey(['Em', 'Am'])).toBe(pairKey(['Am', 'Em']))
    let scores = withScore({}, ['Em', 'Am'], 12, '2026-12-01')
    scores = withScore(scores, ['Am', 'Em'], 15, '2026-12-02')
    expect(scores['Am-Em'].map((s) => s.n)).toEqual([12, 15])
    for (let i = 0; i < 80; i++) scores = withScore(scores, ['Em', 'Am'], i, '2026-12-03')
    expect(scores['Am-Em']).toHaveLength(KEEP_SCORES)
  })
  it('juge acquis un bon chiffre ou un progrès, et seulement ça', () => {
    expect([scoreIsGood([], 19), scoreIsGood([], 20), scoreIsGood(of(10), 11), scoreIsGood(of(10), 10), scoreIsGood(of(30), 25)]).toEqual([false, true, true, false, true])
  })
  it('compare avec la dernière fois et le meilleur résultat', () => {
    expect(bestOf(of(14, 18, 12))).toBe(18)
    expect(scoreText([], 1)).toMatch(/^1 changement :/)
    expect(scoreText(of(14, 18, 12), 20)).toMatch(/meilleur résultat, contre 18/)
    expect(scoreText(of(14, 18, 12), 15)).toMatch(/contre 12 la dernière fois.*reste 18/)
    expect(scoreText(of(12), 12)).toMatch(/comme la dernière fois/)
    expect(scoreText(of(12), 8)).toMatch(/contre 12/)
  })
  it('enregistre le chiffre compté pendant une leçon, avec la leçon', () => {
    const out = applyLessonResult(defaultData(), 'enchainer-changer', [0], 5, '2026-12-01', [], [{ pair: ['Em', 'Am'], n: 14 }])
    expect(out.data.profile.completedLessons).toEqual(['enchainer-changer'])
    expect(scoresOf(out.data, ['Em', 'Am'])).toEqual([{ date: '2026-12-01', n: 14 }])
    expect(sanitize(JSON.parse(JSON.stringify(out.data))).profile).toEqual(out.data.profile)
  })
  it('accepte une ancienne sauvegarde sans scores, et écarte ce qui est abîmé', () => {
    const old = sanitize({ app: 'melokordia', schemaVersion: 7, profile: { xp: 80, badges: ['accord-maitrise'], chordDays: { Em: ['2026-12-01', '2026-12-02'] } } })
    expect(old.profile).toMatchObject({ xp: 80, badges: ['accord-maitrise'], playedDays: {}, scores: {} })
    expect(sanitize({ profile: { scores: { 'Am-Em': [{ date: 'hier', n: 3 }, { date: '2026-12-01', n: 9999 }, 4], x: 'y' } } }).profile.scores).toEqual({ 'Am-Em': [{ date: '2026-12-01', n: 120 }], x: [] })
  })
})
