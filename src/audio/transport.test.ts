import { afterEach, expect, it, vi } from 'vitest'
import { audio } from './engine'
import { transport } from './transport'

afterEach(() => {
  transport.stop()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

/** Sons « en cours de chargement » : `finish()` les rend disponibles. */
function slowSounds() {
  vi.stubGlobal('window', globalThis)
  const waiting: (() => void)[] = []
  vi.spyOn(audio, 'ensure').mockReturnValue({} as AudioContext)
  vi.spyOn(audio, 'whenReady').mockImplementation((play) => void waiting.push(play))
  return { strum: vi.spyOn(audio, 'strum').mockImplementation(() => {}), finish: () => waiting.forEach((play) => play()) }
}
const grid = { id: 'g', bpm: () => 70, metronome: false, pattern: ['D', '-', 'D', '-', 'D', '-', 'D', '-'] as const, chords: ['G'] as const }
const start = () => transport.start({ ...grid, pattern: [...grid.pattern], chords: [...grid.chords] })

it('attend les sons avant de lancer une grille', () => {
  const { strum, finish } = slowSounds()
  start()
  expect(strum).not.toHaveBeenCalled()
  finish()
  expect(strum).toHaveBeenCalledWith('G', 'D', expect.any(Number), { top: 6 })
})

it('joue les basses seules, les cordes fines entre elles, et une mélodie note par note', () => {
  const { strum, finish } = slowSounds()
  const pluck = vi.spyOn(audio, 'pluck').mockImplementation(() => {})
  const note = vi.spyOn(audio, 'note').mockImplementation(() => {})
  const clock = vi.spyOn(audio, 'now').mockReturnValue(0)
  vi.useFakeTimers()
  const run = () => {
    finish()
    for (let t = 0; t < 4; t += 0.05) {
      clock.mockReturnValue(t)
      vi.advanceTimersByTime(25)
    }
  }
  transport.start({ id: 'b', bpm: () => 120, metronome: false, pattern: ['B1', '-', 'D', '-', 'B2', '-', 'D', '-'], chords: ['G'], bars: 1 })
  run()
  expect(pluck.mock.calls.map((c) => c.slice(0, 2))).toEqual([[6, 3], [4, 0]])
  expect(strum.mock.calls.map((c) => c[3])).toEqual([{ top: 3 }, { top: 3 }])
  clock.mockReturnValue(0)
  transport.start({ id: 'm', bpm: () => 120, metronome: false, melody: [{ string: 3, fret: 5 }, null, ...Array(7).fill(null), { string: 4, fret: 7 }, ...Array(6).fill(null)], bars: 2 })
  run()
  expect(note.mock.calls.map((c) => c.slice(0, 2))).toEqual([[3, 5], [4, 7]])
  vi.useRealTimers()
})

it('coupe le son à l’arrêt, mais laisse résonner le dernier accord quand le morceau se termine', () => {
  const { finish } = slowSounds()
  const clock = vi.spyOn(audio, 'now').mockReturnValue(0)
  vi.useFakeTimers()
  transport.start({ ...grid, pattern: [...grid.pattern], chords: [...grid.chords], bpm: () => 120, bars: 1 })
  const silence = vi.spyOn(audio, 'silence')
  finish()
  for (let t = 0; t < 4; t += 0.05) {
    clock.mockReturnValue(t)
    vi.advanceTimersByTime(25)
  }
  expect(transport.getState().playing).toBeNull()
  expect(silence).not.toHaveBeenCalled()
  transport.stop()
  expect(silence).toHaveBeenCalledOnce()
  vi.useRealTimers()
})

it('ne démarre pas une grille arrêtée pendant le chargement', () => {
  const { strum, finish } = slowSounds()
  start()
  transport.stop()
  finish()
  expect(strum).not.toHaveBeenCalled()
})

it('enchaîne les étapes : chacune joue sa propre rythmique, le guide peut être coupé', () => {
  const { strum, finish } = slowSounds()
  const clock = vi.spyOn(audio, 'now').mockReturnValue(0)
  vi.useFakeTimers()
  let guide = true
  const un = ['D', '-', '-', '-', '-', '-', '-', '-'] as const
  const deux = ['D', '-', '-', '-', 'D', '-', '-', '-'] as const
  transport.start({ id: 's', bpm: () => 240, metronome: false, stages: [{ pattern: [...un], bars: 1 }, { pattern: [...deux], bars: 1 }], guide: () => guide, chords: ['G'] })
  finish()
  const run = (from: number, to: number) => {
    for (let t = from; t < to; t += 0.05) {
      clock.mockReturnValue(t)
      vi.advanceTimersByTime(25)
    }
  }
  // 240 bpm : une mesure dure une seconde. Mesure 1 : un coup. Mesure 2 : deux coups.
  run(0, 0.9)
  expect(strum).toHaveBeenCalledTimes(1)
  run(0.9, 1.9)
  expect(strum).toHaveBeenCalledTimes(3)
  expect(transport.getState().stage).toBe(1)
  guide = false
  run(1.9, 3.9)
  expect(strum).toHaveBeenCalledTimes(3)
  vi.useRealTimers()
})
