import { describe, expect, it } from 'vitest'
import { chordById, CHORDS, chordName, chordSymbol, fretted, tones } from '../content/chords'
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
  it.each(CHORDS)('$id contient toutes ses notes, et rien d’autre', (c) => {
    const sounded = c.frets
      .map((f, i) => (f < 0 ? null : pitchAt(STRINGS[i], f)))
      .filter((p): p is number => p !== null)
    expect(new Set(sounded)).toEqual(new Set(tones(c)))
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
    expect([chordName(chordById('A7'), 'fr'), chordName(chordById('D7'), 'en'), chordName(chordById('Bm'), 'fr')]).toEqual(['La7', 'D7', 'Si mineur'])
  })
})
