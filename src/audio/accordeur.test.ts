import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { STRINGS } from '../engine/fretboard'
import { detectFreq, gapOf, median, verdictOf, windowFor } from './accordeur'
import { freqAt, freqOfMidi, midiAt } from './pitch'
import { nearest } from './samples'

const random = (seed = 7) => () => (seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5
/** Une corde simulée : `harmonics` donne le volume de la note de base, puis de ses harmoniques. */
const tone = (freq: number, rate: number, harmonics = [1, 0.6, 0.4, 0.2], noise = random()) =>
  Float32Array.from({ length: windowFor(rate) }, (_, i) => harmonics.reduce((s, v, h) => s + 0.1 * v * Math.sin((2 * Math.PI * freq * (h + 1) * i) / rate + h), 0.02 * noise()))

describe('accordeur : reconnaître la note', () => {
  it.each([44100, 48000])('mesure chaque corde à moins d’un centième de demi-ton, juste ou non (%i Hz)', (rate) => {
    for (const s of STRINGS)
      for (const off of [-180, -30, -8, 0, 8, 30, 180]) {
        const f = detectFreq(tone(freqAt(s, 0) * 2 ** (off / 1200), rate), rate)
        expect(f, `corde ${s}, ${off}`).not.toBeNull()
        expect(Math.abs(gapOf(f!, s) - off), `corde ${s}, ${off}`).toBeLessThan(1)
      }
  })
  it('reconnaît une corde grave dont le micro n’entend presque pas la note de base', () => {
    for (const s of [6, 5, 4] as const) expect(Math.abs(gapOf(detectFreq(tone(freqAt(s, 0), 48000, [0.05, 1, 0.5, 0.4, 0.2]), 48000)!, s))).toBeLessThan(2)
  })
  it('ne dit rien dans le silence ni sur un bruit', () => {
    expect(detectFreq(new Float32Array(4096), 48000)).toBeNull()
    const next = random()
    const noise = Float32Array.from({ length: 4096 }, () => 0.4 * next())
    expect(detectFreq(noise, 48000)).toBeNull()
  })
  it('traduit l’écart en conseil', () => {
    expect([-2, -40, 40, 500, -500].map(verdictOf)).toEqual(['juste', 'grave', 'aigu', 'loin', 'loin'])
    // La corde 1 jouée à la place de la corde 6 : même nom de note, mais ce n'est pas la bonne corde.
    expect(verdictOf(gapOf(freqAt(1, 0), 6))).toBe('loin')
  })
})

/** Les sons de l'application servent de référence pour s'accorder : ils doivent être justes. */
describe('sons enregistrés', () => {
  const read = (file: string) => {
    const b = readFileSync(file)
    const at = b.indexOf('data') + 8
    const channels = b.readUInt16LE(22)
    const rate = b.readUInt32LE(24)
    expect(b.readUInt16LE(34)).toBe(16)
    return { rate, samples: Float32Array.from({ length: Math.floor((b.length - at) / 2 / channels) }, (_, i) => b.readInt16LE(at + i * 2 * channels) / 32768) }
  }
  it.each(['acier', 'nylon'] as const)('sont accordés (%s)', (cordes) => {
    // Les six cordes à vide, ou la note enregistrée la plus proche dont elles partent.
    const report = [...new Set(STRINGS.map((s) => nearest(cordes, midiAt(s, 0))))].map((n) => {
      const { rate, samples } = read(`public/sons/${cordes}/${n}.wav`)
      const size = windowFor(rate)
      const freqs = [0.3, 0.5, 0.7, 0.9, 1.1].flatMap((t) => detectFreq(samples.slice(t * rate, t * rate + size), rate) ?? [])
      return { n, lus: freqs.length, ecart: Math.round(10 * 1200 * Math.log2(median(freqs) / freqOfMidi(n))) / 10 }
    })
    for (const r of report) {
      expect(r.lus, `note ${r.n}`).toBeGreaterThanOrEqual(3)
      expect(Math.abs(r.ecart), `note ${r.n}`).toBeLessThan(5)
    }
  })
})
