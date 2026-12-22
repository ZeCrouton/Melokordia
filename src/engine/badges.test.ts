import { describe, expect, it } from 'vitest'
import { LESSONS, lessonIdsOf } from '../content/lessons'
import { defaultData, sanitize } from '../storage/schema'
import type { ChordId } from '../content/chords'
import { BADGES, isMastered } from './badges'
import { applyDrillResult, applyLessonResult } from './progress'

const play = (d = defaultData(), id = 'decouvrir-parties', day = '2026-12-01', chords: Parameters<typeof applyLessonResult>[5] = []) =>
  applyLessonResult(d, id, [0, 0], 5, day, chords)
/** Un exercice joué guitare en main et jugé acquis. */
const strum = (d: ReturnType<typeof defaultData>, id: string, day: string, chords: ChordId[]) => applyDrillResult(d, d.sessions, { id, chords }, { ok: true, seconds: 90, minutes: 2 }, day)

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
  it('ne maîtrise un accord qu’après deux jours différents guitare en main', () => {
    const a = strum(defaultData(), 'net-Em', '2026-12-01', ['Em'])
    expect(a.badges.map((b) => b.id)).toEqual(['premier-accord'])
    expect(isMastered(a.data, 'Em')).toBe(false)
    expect(isMastered(strum(a.data, 'change-Em-Am', '2026-12-01', ['Em', 'Am']).data, 'Em')).toBe(false)
    const nextDay = strum(a.data, 'net-Em', '2026-12-02', ['Em'])
    expect(isMastered(nextDay.data, 'Em')).toBe(true)
    expect(nextDay.badges.map((b) => b.id)).toContain('accord-maitrise')
  })
  it('ne confond pas savoir placer un accord à l’écran et savoir le jouer', () => {
    let d = defaultData()
    for (const day of ['2026-12-01', '2026-12-02']) d = play(d, 'accords-premiers', day, ['Em']).data
    expect(isMastered(d, 'Em')).toBe(false)
    expect(d.profile.badges).not.toContain('premier-accord')
  })
  it('donne « Six accords maîtrisés » seulement quand tous les accords de base le sont', () => {
    let d = defaultData()
    for (const day of ['2026-12-01', '2026-12-02']) d = strum(d, 'x', day, ['Em', 'Am', 'C', 'G', 'D']).data
    expect(d.profile.badges).not.toContain('six-accords')
    for (const day of ['2026-12-03', '2026-12-04']) d = strum(d, 'x', day, ['E']).data
    expect(d.profile.badges).toContain('six-accords')
  })
  it('récompense une grille, un morceau et des changements réellement joués, pas la leçon terminée', () => {
    let d = defaultData()
    for (const id of lessonIdsOf('enchainer')) d = play(d, id).data
    for (const b of ['changement', 'grille', 'morceau']) expect(d.profile.badges).not.toContain(b)
    const tooShort = applyDrillResult(d, d.sessions, { id: 'grille-Em-Am-Em-Am', chords: ['Em', 'Am'] }, { ok: true, seconds: 5, minutes: 1 }, '2026-12-01')
    expect(tooShort).toMatchObject({ badges: [], xpGained: 0 })
    expect(applyDrillResult(tooShort.data, d.sessions, { id: 'grille-Em-Am-Em-Am', chords: ['Em', 'Am'] }, { ok: true, seconds: 90, minutes: 2 }, '2026-12-01').xpGained).toBe(3)
    d = strum(d, 'grille-Em-Am-Em-Am', '2026-12-01', ['Em', 'Am']).data
    expect(d.profile.badges).toContain('grille')
    d = strum(d, 'clair-de-la-lune', '2026-12-01', ['G', 'D']).data
    expect(d.profile.badges).toContain('morceau')
    const count = (n: number) => applyDrillResult(d, d.sessions, { id: 'minute-Am-Em', chords: ['Em', 'Am'], count: ['Em', 'Am'] }, { ok: true, seconds: 60, minutes: 1, score: n }, '2026-12-01').data.profile.badges
    expect(count(19)).not.toContain('changement')
    expect(count(20)).toContain('changement')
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
