import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CHORDS } from '../content/chords'
import { defaultData, parseImport, sanitize } from '../storage/schema'
import { AudioEngine } from './engine'
import { chordNotes, freqAt, freqOfMidi, midiAt } from './pitch'
import { NOTES, nearest } from './samples'
import type { Cordes } from './samples'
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

describe('enregistrements', () => {
  const read = (cordes: Cordes, note: number) => {
    const b = readFileSync(`public/sons/${cordes}/${note}.wav`)
    return { rate: b.readUInt32LE(24), x: Float32Array.from({ length: (b.length - 44) / 2 }, (_, i) => b.readInt16LE(44 + i * 2) / 32768) }
  }
  /** Force d'une fréquence et de ses premières harmoniques pendant la première seconde. */
  const level = (x: Float32Array, f: number, rate: number) => {
    let sum = 0
    for (const k of [1, 2, 3]) {
      let re = 0
      let im = 0
      for (let i = 0; i < rate; i++) {
        const w = (x[i] ?? 0) * Math.sin((Math.PI * i) / rate) ** 2
        re += w * Math.cos((2 * Math.PI * f * k * i) / rate)
        im += w * Math.sin((2 * Math.PI * f * k * i) / rate)
      }
      sum += Math.hypot(re, im)
    }
    return sum
  }
  const all = (Object.keys(NOTES) as Cordes[]).flatMap((c) => NOTES[c].map((n) => [c, n] as const))

  it.each(all)('%s %i : juste, attaque immédiate, sans saturer, fin en silence', (cordes, note) => {
    const { x, rate } = read(cordes, note)
    const f = freqOfMidi(note)
    const cents = [-60, -40, -20, -5, 0, 5, 20, 40, 60]
    const best = cents.reduce((a, c) => (level(x, f * 2 ** (c / 1200), rate) > level(x, f * 2 ** (a / 1200), rate) ? c : a))
    expect(Math.abs(best)).toBeLessThanOrEqual(5)
    const peak = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0)
    expect(peak).toBeLessThan(1)
    expect(x.findIndex((v) => Math.abs(v) > peak * 0.04) / rate).toBeLessThan(0.02)
    expect(Math.abs(x[x.length - 1])).toBeLessThan(0.001)
  })
  it('couvre tout le manche affiché, en partant toujours d’une note proche', () => {
    for (const c of Object.keys(NOTES) as Cordes[])
      for (let midi = midiAt(6, 0); midi <= midiAt(1, 12); midi++) expect(Math.abs(nearest(c, midi) - midi)).toBeLessThanOrEqual(3)
  })
})

describe('écoute d’un accord', () => {
  afterEach(() => vi.unstubAllGlobals())

  /** Faux navigateur : note les fichiers demandés, l'heure de chaque son lancé et chaque corde étouffée. */
  function fakeAudio(ok = true) {
    const started: number[] = []
    const files: string[] = []
    const net = { ok }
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
      createBufferSource = () => ({ ...node(), playbackRate: param(), start: (at: number) => started.push(at) })
    }
    vi.stubGlobal('window', { AudioContext: Ctx })
    vi.stubGlobal('OfflineAudioContext', class { decodeAudioData = async () => ({}) })
    vi.stubGlobal('fetch', async (url: string) => {
      files.push(url)
      return { ok: net.ok, arrayBuffer: async () => new ArrayBuffer(0) }
    })
    return { started, damped, files, net }
  }

  it('gratte les cordes de l’accord d’un seul coup, et rien d’autre', async () => {
    for (const c of CHORDS) {
      const { started } = fakeAudio()
      const engine = new AudioEngine()
      await engine.setStrings('acier')
      engine.listenChord(c.id)
      expect(started).toHaveLength(chordNotes(c.id).length)
      expect(Math.max(...started) - Math.min(...started)).toBeLessThan(0.12)
    }
  })
  it('étouffe l’accord précédent, y compris les cordes que le nouveau ne joue pas', async () => {
    const { damped } = fakeAudio()
    const engine = new AudioEngine()
    await engine.setStrings('acier')
    engine.listenChord('Em')
    expect(damped).toHaveLength(0)
    engine.listenChord('D')
    expect(damped).toHaveLength(6)
  })
  it('se tait sur demande : sons en cours, et accord encore en chargement', async () => {
    const { started, damped } = fakeAudio()
    const engine = new AudioEngine()
    engine.listenChord('Em')
    engine.silence()
    await engine.setStrings('acier')
    await new Promise((r) => setTimeout(r, 5))
    expect(started).toHaveLength(0)
    engine.listenChord('Em')
    const before = damped.length
    engine.silence()
    expect(damped).toHaveLength(before + 1)
    engine.listenChord('D')
    expect(started).toHaveLength(10)
  })
  it('utilise les cordes choisies par l’élève', async () => {
    const { files } = fakeAudio()
    await new AudioEngine().setStrings('nylon')
    expect(files).toHaveLength(NOTES.nylon.length)
    expect(files.every((f) => f.startsWith('./sons/nylon/'))).toBe(true)
  })
  it('joue l’accord même si on appuie avant la fin du chargement, et réessaie après une panne de réseau', async () => {
    const { started, net } = fakeAudio(false)
    const engine = new AudioEngine()
    await engine.setStrings('acier')
    engine.listenChord('D')
    await vi.waitFor(() => expect(started).toHaveLength(0))
    await new Promise((r) => setTimeout(r, 5))
    net.ok = true
    engine.listenChord('D')
    await vi.waitFor(() => expect(started).toHaveLength(4))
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
    expect(d.settings.cordes).toBe('acier')
  })
  it('garde le type de cordes choisi, et corrige une valeur inconnue', () => {
    expect(sanitize({ settings: { cordes: 'nylon' } }).settings.cordes).toBe('nylon')
    expect(sanitize({ settings: { cordes: 'banjo' } }).settings.cordes).toBe('acier')
  })
})
