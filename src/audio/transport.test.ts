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
  expect(strum).toHaveBeenCalledWith('G', 'D', expect.any(Number))
})

it('ne démarre pas une grille arrêtée pendant le chargement', () => {
  const { strum, finish } = slowSounds()
  start()
  transport.stop()
  finish()
  expect(strum).not.toHaveBeenCalled()
})
