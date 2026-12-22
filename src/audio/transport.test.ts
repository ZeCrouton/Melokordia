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
  transport.start({ id: 's', bpm: () => 240, metronome: false, stages: [{ title: '', text: '', pattern: [...un], chord: 'G', bars: 1 }, { title: '', text: '', pattern: [...deux], bars: 1 }], accompany: () => guide })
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
  // Une étape sans accord se joue sur les cordes à vide.
  expect(strum.mock.calls.map((c) => c[0])).toEqual(['G', null, null])
  guide = false
  run(1.9, 3.9)
  expect(strum).toHaveBeenCalledTimes(3)
  vi.useRealTimers()
})

it('accompagne un exercice : décompte toujours audible, arpège corde par corde, mélodie en boucle, sons coupés à la demande', () => {
  const { strum, finish } = slowSounds()
  const pluck = vi.spyOn(audio, 'pluck').mockImplementation(() => {})
  const note = vi.spyOn(audio, 'note').mockImplementation(() => {})
  const click = vi.spyOn(audio, 'click').mockImplementation(() => {})
  const clock = vi.spyOn(audio, 'now').mockReturnValue(0)
  vi.useFakeTimers()
  // Une mesure dure 2 s à 120 battements par minute.
  const run = (from: number, to: number) => {
    for (let t = from; t < to; t += 0.05) {
      clock.mockReturnValue(t)
      vi.advanceTimersByTime(25)
    }
  }
  let backing = true
  const base = { id: 'p', bpm: () => 120, metronome: () => false, accompany: () => backing, countIn: true }
  // Le décompte n'attend pas la fin du chargement.
  transport.start({ ...base, chords: ['Em'], pattern: ['6', '-', '3', '-', '2', '-', '1', '-'] })
  run(0, 3.9)
  expect(click).toHaveBeenCalledTimes(4)
  expect(pluck.mock.calls.map((c) => c.slice(0, 2))).toEqual([[6, 0], [3, 0], [2, 0], [1, 0]])
  backing = false
  run(3.9, 6)
  expect(pluck).toHaveBeenCalledTimes(4)
  expect(transport.getState().playing).toBe('p')
  expect(strum).not.toHaveBeenCalled()
  backing = true
  clock.mockReturnValue(0)
  transport.start({ ...base, countIn: false, melody: [{ string: 3, fret: 5 }, ...Array(7).fill(null)] })
  finish()
  run(0, 3.9)
  expect(note).toHaveBeenCalledTimes(2)
  vi.useRealTimers()
})

it('compte par trois quand la rythmique a trois temps : décompte, temps fort et changement d’accord', () => {
  const { strum, finish } = slowSounds()
  const click = vi.spyOn(audio, 'click').mockImplementation(() => {})
  const clock = vi.spyOn(audio, 'now').mockReturnValue(0)
  vi.useFakeTimers()
  transport.start({ id: 'v', bpm: () => 120, metronome: true, countIn: true, pattern: ['D', '-', 'D', '-', 'D', '-'], chords: ['G', 'C'] })
  finish()
  // Trois mesures de 1,5 s : une de décompte, une par accord.
  for (let t = 0; t < 4.4; t += 0.05) {
    clock.mockReturnValue(t)
    vi.advanceTimersByTime(25)
  }
  expect(click.mock.calls.map((c) => c[0])).toEqual([true, false, false, true, false, false, true, false, false])
  expect(strum.mock.calls.map((c) => c[0])).toEqual(['G', 'G', 'G', 'C', 'C', 'C'])
  vi.useRealTimers()
})
