import { describe, expect, it } from 'vitest'
import { BASE_CHORDS } from '../content/chords'
import { LESSONS } from '../content/lessons'
import { MODES } from '../content/modes'
import { defaultData, sanitize } from '../storage/schema'
import { isUnlocked, nextLesson } from './curriculum'
import { buildSeries, FAMILIES, practiceScope } from './series'

const START = 'enchainer-changer'

describe('modes : accès aux leçons', () => {
  it('fait commencer le perfectionnement aux changements d’accords, avec les bases ouvertes', () => {
    expect(nextLesson([], 'perfectionnement')?.id).toBe(START)
    expect(isUnlocked(START, [], 'perfectionnement')).toBe(true)
    expect(isUnlocked('enchainer-grille', [], 'perfectionnement')).toBe(false)
    expect(isUnlocked('enchainer-grille', [START], 'perfectionnement')).toBe(true)
    expect(isUnlocked('accords-sol', [], 'perfectionnement')).toBe(true)
  })
  it('ouvre tout en libre, sans parcours à suivre', () => {
    expect(nextLesson([], 'libre')).toBeNull()
    expect(LESSONS.every((l) => isUnlocked(l.id, [], 'libre'))).toBe(true)
    expect(isUnlocked('inconnue', [], 'libre')).toBe(false)
  })
  it('garde ouverte une leçon terminée dans un autre mode', () => {
    expect(isUnlocked(START, [START], 'debutant')).toBe(true)
    expect(nextLesson([START], 'debutant')?.id).toBe(LESSONS[0].id)
  })
})

describe('modes : exercices', () => {
  it('suit les leçons terminées en débutant, les accords cochés ailleurs', () => {
    const d = defaultData()
    expect(practiceScope(d)).toEqual({ lessons: [], chords: [] })
    for (const mode of ['perfectionnement', 'libre'] as const) {
      const scope = practiceScope({ ...d, settings: { ...d.settings, mode, accords: ['G', 'Dm'] } })
      expect(scope.chords).toEqual(['G', 'Dm'])
      for (const f of FAMILIES) expect(scope.lessons).toContain(f.opensWith)
      const asked = JSON.stringify(buildSeries(FAMILIES.find((f) => f.id === 'accords')!, scope.lessons, scope.chords))
      expect(asked).toContain('{c:G}')
      expect(asked).not.toMatch(/\{c:(Em|Am|C|D|E|A)\}/)
    }
  })
})

describe('modes : sauvegarde', () => {
  it('pose la question à un nouvel élève, et laisse en débutant celui qui a déjà commencé', () => {
    expect(defaultData().settings.mode).toBeNull()
    expect(sanitize({ settings: { mode: 'expert' } }).settings.mode).toBeNull()
    expect(sanitize({ profile: { completedLessons: [LESSONS[0].id] } }).settings.mode).toBe('debutant')
    expect(sanitize({ settings: { mode: 'libre' }, profile: { completedLessons: [LESSONS[0].id] } }).settings.mode).toBe('libre')
  })
  it('écarte un accord inconnu et garde au moins deux accords', () => {
    expect(sanitize({ settings: { accords: ['G', 'X9', 'Em'] } }).settings.accords).toEqual(['Em', 'G'])
    expect(sanitize({ settings: { accords: ['G'] } }).settings.accords).toEqual(BASE_CHORDS)
  })
  it('a des textes sobres', () => {
    for (const m of MODES) expect(m.answer + m.text).not.toMatch(/!|\b(bravo|super|génial)\b/i)
  })
})
