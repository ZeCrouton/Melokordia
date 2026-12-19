import { afterEach, describe, expect, it, vi } from 'vitest'
import { CHORDS } from '../content/chords'
import { defaultData, parseImport, sanitize } from '../storage/schema'
import { AudioEngine } from './engine'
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

describe('justesse', () => {
  /** Force d'une fréquence dans le son. */
  const level = (x: Float32Array, f: number, sr: number) => {
    let re = 0
    let im = 0
    x.forEach((v, i) => {
      const w = v * Math.sin((Math.PI * i) / x.length) ** 2
      re += w * Math.cos((2 * Math.PI * f * i) / sr)
      im += w * Math.sin((2 * Math.PI * f * i) / sr)
    })
    return Math.hypot(re, im)
  }
  it.each([[6, 0], [3, 2], [1, 0], [1, 12]] as const)('corde %i case %i : juste à 3 centièmes de demi-ton près', (s, fret) => {
    const f = freqAt(s, fret)
    const x = pluckSamples(f, 44100, 1.5)
    const cents = Array.from({ length: 41 }, (_, i) => i - 20)
    const best = cents.reduce((a, c) => (level(x, f * 2 ** (c / 1200), 44100) > level(x, f * 2 ** (a / 1200), 44100) ? c : a))
    expect(Math.abs(best)).toBeLessThanOrEqual(3)
  })
})

describe('écoute d’un accord', () => {
  afterEach(() => vi.unstubAllGlobals())

  /** Faux navigateur : note l'heure et la hauteur de chaque son lancé, et chaque corde étouffée. */
  function fakeAudio() {
    const started: number[] = []
    const damped: number[] = []
    const param = () => ({ value: 0, setTargetAtTime: (_v: number, at: number) => damped.push(at) })
    const node = () => ({ connect: (n: unknown) => n, gain: param(), threshold: param(), ratio: param() })
    class Ctx {
      currentTime = 0
      sampleRate = 8000
      state = 'running'
      destination = {}
      createGain = node
      createDynamicsCompressor = node
      createBuffer = () => ({ copyToChannel: () => {} })
      createBufferSource = () => ({ ...node(), start: (at: number) => started.push(at) })
    }
    vi.stubGlobal('window', { AudioContext: Ctx })
    return { started, damped }
  }

  it('gratte les cordes de l’accord d’un seul coup, et rien d’autre', () => {
    for (const c of CHORDS) {
      const { started } = fakeAudio()
      new AudioEngine().listenChord(c.id)
      expect(started).toHaveLength(chordNotes(c.id).length)
      expect(Math.max(...started) - Math.min(...started)).toBeLessThan(0.12)
    }
  })
  it('étouffe l’accord précédent, y compris les cordes que le nouveau ne joue pas', () => {
    const { damped } = fakeAudio()
    const engine = new AudioEngine()
    engine.listenChord('Em')
    expect(damped).toHaveLength(0)
    engine.listenChord('D')
    expect(damped).toHaveLength(6)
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
