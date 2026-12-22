import { describe, expect, it } from 'vitest'
import { defaultData, parseImport, SCHEMA_VERSION } from '../storage/schema'
import { levelInfo } from './level'
import { dayKey, minutesOn, practiceDays, streak } from './stats'

describe('levelInfo', () => {
  it('commence au niveau 1 avec 0 XP', () => {
    const l = levelInfo(0)
    expect(l.level).toBe(1)
    expect(l.xpIntoLevel).toBe(0)
    expect(l.xpForLevel).toBe(50)
  })
  it('passe au niveau 2 à 50 XP et au niveau 3 à 200 XP', () => {
    expect(levelInfo(49).level).toBe(1)
    expect(levelInfo(50).level).toBe(2)
    expect(levelInfo(199).level).toBe(2)
    expect(levelInfo(200).level).toBe(3)
  })
  it('garde le dernier titre au-delà du dernier niveau', () => {
    expect(levelInfo(1_000_000).title).toBe('Guitariste assidu')
  })
})

describe('streak', () => {
  const s = (date: string, minutes = 5) => ({ date, minutes, xp: 0 })
  it('vaut 0 sans session', () => {
    expect(streak([], '2026-12-19')).toBe(0)
  })
  it('compte les jours consécutifs jusqu’à aujourd’hui', () => {
    expect(streak([s('2026-12-17'), s('2026-12-18'), s('2026-12-19')], '2026-12-19')).toBe(3)
  })
  it('garde la série si on n’a pas encore pratiqué aujourd’hui', () => {
    expect(streak([s('2026-12-17'), s('2026-12-18')], '2026-12-19')).toBe(2)
  })
  it('casse la série après un jour sans pratique', () => {
    expect(streak([s('2026-12-16'), s('2026-12-17')], '2026-12-19')).toBe(0)
  })
  it('traverse un changement d’année et de mois', () => {
    expect(streak([s('2026-12-31'), s('2027-01-01')], '2027-01-01')).toBe(2)
  })
  it('ignore les sessions de 0 minute', () => {
    expect(streak([s('2026-12-19', 0)], '2026-12-19')).toBe(0)
  })
})

describe('stats', () => {
  it('formate le jour local', () => {
    expect(dayKey(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
  it('somme les minutes d’un jour et compte les jours distincts', () => {
    const sessions = [
      { date: '2026-12-18', minutes: 4, xp: 1 },
      { date: '2026-12-18', minutes: 6, xp: 2 },
      { date: '2026-12-19', minutes: 3, xp: 1 },
    ]
    expect(minutesOn(sessions, '2026-12-18')).toBe(10)
    expect(practiceDays(sessions)).toBe(2)
  })
})

describe('parseImport', () => {
  it('relit une sauvegarde exportée', () => {
    const data = defaultData()
    data.profile.xp = 120
    data.settings.leftHanded = true
    expect(parseImport(JSON.stringify(data))).toEqual(data)
  })
  it('relit une sauvegarde complète sans rien perdre (badges, accords, sons, séances)', () => {
    const data = defaultData()
    data.profile = { ...data.profile, xp: 300, completedLessons: ['decouvrir-parties'], badges: ['premiere-lecon'], chordDays: { Em: ['2026-12-01', '2026-12-02'] }, lessonStats: { 'decouvrir-parties': { bestScore: 0.9, attempts: 2 } } }
    data.settings = { ...data.settings, notation: 'en', soundVolume: 0.4, soundMuted: true, bpm: 95, mode: 'perfectionnement', accords: ['Em', 'A'] }
    data.sessions = [{ date: '2026-12-01', minutes: 6, xp: 30 }]
    expect(parseImport(JSON.stringify(data))).toEqual(data)
  })
  it('refuse un texte qui n’est pas du JSON', () => {
    expect(() => parseImport('pas du json')).toThrow('pas une sauvegarde')
  })
  it('refuse un fichier d’une autre application', () => {
    expect(() => parseImport(JSON.stringify({ app: 'autre', schemaVersion: 1 }))).toThrow('ne vient pas de Melokordia')
  })
  it('refuse une version plus récente', () => {
    expect(() => parseImport(JSON.stringify({ app: 'melokordia', schemaVersion: SCHEMA_VERSION + 1 }))).toThrow(
      'version plus récente',
    )
  })
  it('remplace les champs invalides par les valeurs par défaut', () => {
    const out = parseImport(
      JSON.stringify({
        app: 'melokordia',
        schemaVersion: 1,
        settings: { notation: 'xx', dailyGoalMin: 99, leftHanded: 'oui' },
        profile: { xp: -5, completedLessons: ['a', 3] },
        sessions: [{ date: 'hier', minutes: 5 }, { date: '2026-12-18', minutes: 5, xp: 2 }],
      }),
    )
    expect(out.settings).toEqual({ ...defaultData().settings, mode: 'debutant' })
    expect(out.profile.xp).toBe(0)
    expect(out.profile.completedLessons).toEqual(['a'])
    expect(out.sessions).toEqual([{ date: '2026-12-18', minutes: 5, xp: 2 }])
  })
})
