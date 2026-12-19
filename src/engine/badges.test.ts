import { describe, expect, it } from 'vitest'
import { LESSONS, lessonIdsOf } from '../content/lessons'
import { defaultData, sanitize } from '../storage/schema'
import { BASE_CHORDS } from '../content/chords'
import { BADGES, isMastered } from './badges'
import { applyLessonResult } from './progress'

const play = (d = defaultData(), id = 'decouvrir-parties', day = '2026-12-01', chords: Parameters<typeof applyLessonResult>[5] = []) =>
  applyLessonResult(d, id, [0, 0], 5, day, chords)

describe('badges', () => {
  it('ont des identifiants uniques et une condition lisible', () => {
    expect(new Set(BADGES.map((b) => b.id)).size).toBe(BADGES.length)
    for (const b of BADGES) expect(b.how.length).toBeGreaterThan(15)
  })
  it('donne « Premier pas » à la première leçon, une seule fois', () => {
    const a = play()
    expect(a.badges.map((b) => b.id)).toContain('premiere-lecon')
    expect(play(a.data, 'decouvrir-cordes').badges.map((b) => b.id)).not.toContain('premiere-lecon')
  })
  it('n’accorde pas de badge pour de l’activité vide : rien sans leçon', () => {
    expect(BADGES.filter((b) => b.test(defaultData(), '2026-12-01'))).toEqual([])
  })
  it('ne maîtrise un accord qu’après deux jours différents sans erreur', () => {
    const a = play(defaultData(), 'accords-premiers', '2026-12-01', ['Em'])
    expect(a.badges.map((b) => b.id)).toContain('premier-accord')
    expect(isMastered(a.data, 'Em')).toBe(false)
    const sameDay = play(a.data, 'accords-premiers', '2026-12-01', ['Em'])
    expect(isMastered(sameDay.data, 'Em')).toBe(false)
    const nextDay = play(a.data, 'accords-premiers', '2026-12-02', ['Em'])
    expect(isMastered(nextDay.data, 'Em')).toBe(true)
    expect(nextDay.badges.map((b) => b.id)).toContain('accord-maitrise')
  })
  it('donne « Six accords maîtrisés » seulement quand tous les accords de base le sont', () => {
    let d = defaultData()
    for (const day of ['2026-12-01', '2026-12-02']) d = play(d, 'accords-premiers', day, BASE_CHORDS.slice(0, 5)).data
    expect(d.profile.badges).not.toContain('six-accords')
    d = play(d, 'accords-memo', '2026-12-03', BASE_CHORDS).data
    d = play(d, 'accords-memo', '2026-12-04', BASE_CHORDS).data
    expect(d.profile.badges).toContain('six-accords')
  })
  it('récompense un univers terminé', () => {
    let d = defaultData()
    for (const id of lessonIdsOf('decouvrir')) d = play(d, id).data
    expect(d.profile.badges).toContain('univers-decouvrir')
    expect(d.profile.badges).not.toContain('univers-mains')
  })
  it('compte trois jours de suite', () => {
    let d = defaultData()
    d = play(d, LESSONS[0].id, '2026-12-01').data
    d = play(d, LESSONS[0].id, '2026-12-02').data
    expect(d.profile.badges).not.toContain('serie-3')
    expect(play(d, LESSONS[0].id, '2026-12-03').badges.map((b) => b.id)).toContain('serie-3')
  })
  it('survit à une sauvegarde abîmée', () => {
    const p = sanitize({ app: 'melokordia', profile: { badges: ['premiere-lecon', 4], chordDays: { Em: ['2026-12-01', 'oups', '2026-12-01'], G: 'x' } } }).profile
    expect(p.badges).toEqual(['premiere-lecon'])
    expect(p.chordDays).toEqual({ Em: ['2026-12-01'], G: [] })
  })
})
