import { describe, expect, it } from 'vitest'
import { CHORDS } from '../content/chords'
import { defaultData, parseImport, sanitize } from '../storage/schema'
import { pluckSamples } from './karplus'
import { chordNotes, freqAt, freqOfMidi, midiAt } from './pitch'
import { Scheduler } from './scheduler'

describe('hauteurs', () => {
  it('donne les fréquences des cordes à vide', () => {
    expect(freqAt(6, 0)).toBeCloseTo(82.41, 1)
    expect(freqAt(5, 0)).toBeCloseTo(110, 1)
    expect(freqAt(4, 0)).toBeCloseTo(146.83, 1)
    expect(freqAt(3, 0)).toBeCloseTo(196, 0)
    expect(freqAt(2, 0)).toBeCloseTo(246.94, 1)
    expect(freqAt(1, 0)).toBeCloseTo(329.63, 1)
  })
  it('monte d’un demi-ton par case, et la case 12 sonne une octave au-dessus', () => {
    expect(midiAt(6, 1) - midiAt(6, 0)).toBe(1)
    expect(freqAt(6, 12)).toBeCloseTo(freqAt(6, 0) * 2, 5)
    expect(freqOfMidi(69)).toBe(440)
  })
  it('retrouve la même note sur deux cordes (case 5 d’une corde = corde suivante à vide)', () => {
    expect(freqAt(6, 5)).toBeCloseTo(freqAt(5, 0), 5)
    expect(freqAt(3, 4)).toBeCloseTo(freqAt(2, 0), 5)
  })
  it('écarte les cordes en croix d’un accord, de la grave à l’aiguë', () => {
    expect(chordNotes('D').map((n) => n.string)).toEqual([4, 3, 2, 1])
    expect(chordNotes('Em').map((n) => n.string)).toEqual([6, 5, 4, 3, 2, 1])
    for (const c of CHORDS) {
      const s = chordNotes(c.id).map((n) => n.string)
      expect([...s].sort((a, b) => b - a)).toEqual(s)
    }
  })
})

describe('corde pincée', () => {
  it('produit un son borné, régulier et qui finit en silence', () => {
    const out = pluckSamples(110, 22050, 1)
    expect(out).toHaveLength(22050)
    expect(Math.max(...out.map(Math.abs))).toBeLessThanOrEqual(1)
    expect(Math.abs(out[out.length - 1])).toBeLessThan(0.01)
    expect(out.some((v) => Math.abs(v) > 0.3)).toBe(true)
  })
  it('est identique à chaque appel (même note, même son)', () => {
    expect(Array.from(pluckSamples(196, 8000, 0.2))).toEqual(Array.from(pluckSamples(196, 8000, 0.2)))
  })
  it('a la bonne hauteur : la répétition du signal correspond à la période de la note', () => {
    const sr = 44100
    const f = 220
    const out = pluckSamples(f, sr, 0.5)
    const period = Math.round(sr / f)
    // Après quelques périodes, le signal ressemble à lui-même décalé d'une période, bien plus qu'à un décalage voisin.
    const corr = (lag: number) => {
      let s = 0
      for (let i = sr * 0.1; i < sr * 0.2; i++) s += out[i] * out[i + lag]
      return s
    }
    expect(corr(period)).toBeGreaterThan(corr(Math.round(period * 1.5)))
  })
})

describe('ordonnanceur', () => {
  function run(bpm: number, seconds: number) {
    let clock = 0
    const steps: [number, number][] = []
    const sch = new Scheduler({ now: () => clock, bpm: () => bpm, onStep: (s, t) => steps.push([s, t]), setTimer: () => 1, clearTimer: () => {} })
    sch.start()
    while (clock < seconds) {
      clock += 0.025
      sch.tick()
    }
    return steps
  }
  it('programme une croche toutes les demi-battements, à 60 BPM : toutes les 0,5 s', () => {
    const steps = run(60, 4)
    expect(steps[0][0]).toBe(0)
    for (let i = 1; i < steps.length; i++) expect(steps[i][1] - steps[i - 1][1]).toBeCloseTo(0.5, 6)
  })
  it('suit le tempo : à 120 BPM, deux fois plus de pas qu’à 60', () => {
    const a = run(60, 8).length
    const b = run(120, 8).length
    expect(b / a).toBeGreaterThan(1.8)
    expect(b / a).toBeLessThan(2.2)
  })
  it('numérote les pas dans l’ordre, sans trou ni doublon', () => {
    expect(run(90, 5).map((s) => s[0])).toEqual(Array.from({ length: run(90, 5).length }, (_, i) => i))
  })
  it('programme à l’avance, jamais dans le passé', () => {
    let clock = 10
    const times: number[] = []
    const sch = new Scheduler({ now: () => clock, bpm: () => 100, onStep: (_, t) => times.push(t), setTimer: () => 1, clearTimer: () => {} })
    sch.start()
    expect(times[0]).toBeGreaterThanOrEqual(10)
  })
  it('s’arrête', () => {
    const sch = new Scheduler({ now: () => 0, bpm: () => 80, onStep: () => {}, setTimer: () => 7, clearTimer: () => {} })
    sch.start()
    expect(sch.running).toBe(true)
    sch.stop()
    expect(sch.running).toBe(false)
  })
})

describe('réglages du son', () => {
  it('donne des valeurs par défaut raisonnables', () => {
    const s = defaultData().settings
    expect(s.soundVolume).toBeGreaterThan(0)
    expect(s.soundMuted).toBe(false)
    expect(s.bpm).toBe(70)
  })
  it('corrige les valeurs invalides à l’import, et garde celles qui sont valables', () => {
    const bad = sanitize({ app: 'melokordia', settings: { soundVolume: 9, bpm: 5000, soundMuted: 'oui' } }).settings
    expect(bad.soundVolume).toBe(0.8)
    expect(bad.bpm).toBe(70)
    expect(bad.soundMuted).toBe(false)
    const ok = sanitize({ app: 'melokordia', settings: { soundVolume: 0.3, bpm: 120.4, soundMuted: true } }).settings
    expect(ok).toMatchObject({ soundVolume: 0.3, bpm: 120, soundMuted: true })
  })
  it('accepte une ancienne sauvegarde sans réglages de son', () => {
    const old = JSON.stringify({ app: 'melokordia', schemaVersion: 2, settings: { notation: 'en' }, profile: {}, sessions: [] })
    const d = parseImport(old)
    expect(d.settings.notation).toBe('en')
    expect(d.settings.bpm).toBe(70)
  })
})
