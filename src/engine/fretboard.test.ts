import { describe, expect, it } from 'vitest'
import { CHORDS, chordName, chordSymbol, fretted } from '../content/chords'
import { STRINGS, noteName, pitchAt, positionsOf } from './fretboard'

describe('manche', () => {
  it('donne les bonnes notes à vide', () => {
    expect(STRINGS.map((s) => noteName({ string: s, fret: 0 }, 'en'))).toEqual(['E', 'A', 'D', 'G', 'B', 'E'])
  })
  it('monte d’un demi-ton par case, et reboucle à la 12', () => {
    expect(noteName({ string: 6, fret: 1 }, 'fr')).toBe('Fa')
    expect(noteName({ string: 5, fret: 3 }, 'fr')).toBe('Do')
    expect(pitchAt(3, 12)).toBe(pitchAt(3, 0))
  })
  it('retrouve toutes les cases d’une note', () => {
    const la = positionsOf(9, 12)
    expect(la.every((p) => pitchAt(p.string, p.fret) === 9)).toBe(true)
    expect(la).toContainEqual({ string: 5, fret: 0 })
    expect(la).toContainEqual({ string: 6, fret: 5 })
  })
})

describe('accords', () => {
  it.each(CHORDS)('$id contient sa fondamentale, sa tierce et sa quinte, et rien d’autre', (c) => {
    const third = (c.root + (c.minor ? 3 : 4)) % 12
    const fifth = (c.root + 7) % 12
    const sounded = c.frets
      .map((f, i) => (f < 0 ? null : pitchAt(STRINGS[i], f)))
      .filter((p): p is number => p !== null)
    expect(new Set(sounded)).toEqual(new Set([c.root, third, fifth]))
    // la plus grave des cordes jouées est la fondamentale
    expect(sounded[0]).toBe(c.root)
  })
  it.each(CHORDS)('$id a un doigt sur chaque case appuyée, et jamais ailleurs', (c) => {
    c.frets.forEach((f, i) => expect(c.fingers[i] > 0).toBe(f > 0))
    expect(fretted(c).every((p) => p.finger >= 1 && p.finger <= 4)).toBe(true)
  })
  it('nomme les accords dans les deux notations', () => {
    const em = CHORDS[0]
    expect(chordSymbol(em, 'fr')).toBe('Mim')
    expect(chordSymbol(em, 'en')).toBe('Em')
    expect(chordName(em, 'fr')).toBe('Mi mineur')
  })
})
