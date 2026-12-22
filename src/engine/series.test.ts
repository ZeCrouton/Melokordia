import { describe, expect, it } from 'vitest'
import { BASE_CHORDS, chordById, CHORDS } from '../content/chords'
import { LESSONS } from '../content/lessons'
import { withNotes } from '../content/notes'
import { defaultData } from '../storage/schema'
import { applyPracticeResult } from './progress'
import { buildSeries, changeTip, FAMILIES, knownChords, pickPair, seriesPool, silentBeats } from './series'

const ALL = LESSONS.map((l) => l.id)
const upTo = (id: string) => ALL.slice(0, ALL.indexOf(id) + 1)
const quiz = FAMILIES.filter((f) => f.size > 0)

describe('séries : mêmes garde-fous que les leçons', () => {
  it.each(['fr', 'en'] as const)('a des questions complètes et sobres (%s)', (notation) => {
    const t = (s: string) => withNotes(s, notation)
    for (const f of quiz)
      for (const e of seriesPool(f.id, ALL)) {
        expect(t(JSON.stringify(e))).not.toMatch(/\{[scn][:\d]|undefined|!|\b(bravo|oups|super|génial|relis|leçon|étape)\b/i)
        expect(t(e.explain).length, e.prompt).toBeGreaterThanOrEqual(45)
        expect(e.hint, e.prompt).toBeTruthy()
        if (e.type === 'choice') {
          expect(new Set(e.options.map((o) => t(o.text))).size).toBe(4)
          e.options.forEach((o, i) => i !== e.answer && expect(o.why).toBeTruthy())
        }
        if (e.type === 'fret') for (const p of e.targets) expect(p.fret).toBeLessThanOrEqual(e.frets)
        // La main descend sur les temps et remonte sur les « et ».
        if (e.type === 'strum') e.pattern.forEach((s, i) => expect(['-', i % 2 ? 'U' : 'D']).toContain(s))
      }
  })
  it('repère les doigts communs à deux accords', () => {
    expect(changeTip(['Em', 'E'])).toMatch(/^Le majeur et l’annulaire gardent/)
    expect(changeTip(['Em', 'Am'])).toMatch(/^Aucun doigt/)
    expect(changeTip(['D', 'A7'])).toMatch(/^L’annulaire reste sur la corde 2 et glisse/)
    // L'annulaire reste ; l'index, posé sur une corde puis couché, ne compte pas.
    expect(changeTip(['C', 'F'])).toMatch(/^L’annulaire garde/)
    for (const a of CHORDS) for (const b of CHORDS) expect(changeTip([a.id, b.id])).not.toMatch(/undefined|!/)
  })
})

describe('séries : contenu selon les leçons terminées', () => {
  it('a de quoi s’entraîner dès l’ouverture, et des séries pleines à la fin du parcours', () => {
    for (const f of FAMILIES) {
      expect(ALL).toContain(f.opensWith)
      if (f.size) expect(buildSeries(f, upTo(f.opensWith)).length, f.id).toBeGreaterThanOrEqual(4)
      else expect(knownChords(upTo(f.opensWith)).length).toBeGreaterThan(1)
      expect(buildSeries(f, ALL)).toHaveLength(f.size)
    }
  })
  it('n’interroge pas sur un accord ni un accordage pas encore vus', () => {
    expect(knownChords(upTo('accords-premiers'))).toEqual(['Em', 'Am'])
    expect(JSON.stringify(seriesPool('accords', upTo('accords-premiers')))).not.toMatch(/"(C|G|D|E|A|Dm)"|\{c:(C|G|D|E|A|Dm)\}/)
    expect(JSON.stringify(seriesPool('placement', upTo('decouvrir-manche')))).not.toMatch(/accordes|\{c:/)
  })
  it('connaît les huit accords à la fin des premiers accords', () => {
    expect(knownChords(upTo('accords-memo')).sort()).toEqual([...BASE_CHORDS].sort())
  })
  it('joue chaque motif à l’oreille sur un accord connu, et pas toujours le même', () => {
    const known = knownChords(upTo('rythme-motifs'))
    const used = new Set<string>()
    for (let i = 0; i < 20; i++)
      for (const e of seriesPool('rythmes', upTo('rythme-motifs'))) {
        expect(e.type === 'strum' && e.chord && known.includes(e.chord)).toBeTruthy()
        if (e.type === 'strum' && e.chord) used.add(e.chord)
      }
    expect(used.size).toBeGreaterThan(1)
    const first = buildSeries(FAMILIES.find((f) => f.id === 'rythmes')!, upTo('rythme-motifs'))
    expect(new Set(first.map((e) => (e.type === 'strum' ? e.chord : ''))).size).toBeGreaterThan(1)
  })
  it('gradue les rythmes à l’oreille', () => {
    for (let i = 0; i < 20; i++) {
      const levels = buildSeries(FAMILIES.find((f) => f.id === 'rythmes')!, ALL).map((e) => (e.type === 'strum' ? silentBeats(e.pattern) : -1))
      expect(levels.slice(0, 4)).toEqual([0, 0, 1, 1])
      expect(levels[4]).toBeGreaterThanOrEqual(2)
    }
  })
  it('fait entendre chaque réponse possible, sans donner le nom des accords', () => {
    const f = FAMILIES.find((x) => x.id === 'oreille')!
    for (let i = 0; i < 20; i++) {
      // Même avec deux accords cochés, tous deux majeurs.
      const asked = buildSeries(f, ALL, ['G', 'C']).flatMap((e) => (e.type === 'choice' ? [e] : []))
      expect(asked.slice(2, 6).map((e) => e.answer).sort()).toEqual([0, 1, 2, 3])
      for (const e of asked) {
        const heard = e.illustration?.kind === 'ecoute' ? e.illustration.chords.map((c) => chordById(c).minor) : []
        const right = e.options[e.answer].text
        if (heard.length === 2) expect(right).toBe(heard[0] === heard[1] ? `Deux accords ${heard[0] ? 'mineurs' : 'majeurs'}` : heard[0] ? 'Un mineur, puis un majeur' : 'Un majeur, puis un mineur')
        else expect([heard.length, heard.filter(Boolean).length, heard.indexOf(true)]).toEqual([4, 1, e.answer])
        // Le nom des accords n'apparaît pas avant la réponse.
        expect(JSON.stringify([e.prompt, e.options, e.hint])).not.toMatch(/\{c:/)
      }
    }
  })
  it('propose une autre paire d’accords quand il y en a une', () => {
    for (let i = 0; i < 30; i++) expect(pickPair(['Em', 'Am', 'C'], ['Em', 'Am'])).toContain('C')
    expect(pickPair(['Em', 'Am'], ['Em', 'Am'])).toEqual(['Em', 'Am'])
  })
})

describe('enregistrement d’une série', () => {
  it('compte les minutes et les accords, sans XP ni leçon validée', () => {
    const before = defaultData()
    const first = applyPracticeResult(before, 4, '2026-12-19', ['Em', 'Em']).data
    expect(first.sessions).toEqual([{ date: '2026-12-19', minutes: 4, xp: 0 }])
    expect(first.profile).toEqual({ ...before.profile, chordDays: { Em: ['2026-12-19'] }, badges: [] })
    const second = applyPracticeResult(first, 2, '2026-12-20', ['Em'])
    expect(second.data.profile.chordDays).toEqual({ Em: ['2026-12-19', '2026-12-20'] })
  })
})
