import type { ChordId } from '../content/chords'
import type { StringNo } from '../engine/fretboard'
import { pluckSamples } from './karplus'
import { chordNotes, freqAt } from './pitch'

type Ctor = typeof AudioContext

/**
 * Moteur audio : un seul contexte Web Audio pour toute l'application.
 * Il n'est créé qu'au premier appel de `ensure()`, qui doit venir d'un geste de l'utilisateur (clic, toucher, touche),
 * parce que les navigateurs interdisent de démarrer un son tout seul.
 */
export class AudioEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private cache = new Map<number, AudioBuffer>()
  /** Ce qui sonne sur chaque corde : une corde ne joue qu'une note à la fois. */
  private ringing = new Map<StringNo, GainNode>()
  private volume = 0.8
  private muted = false

  get available(): boolean {
    return typeof window !== 'undefined' && !!(window.AudioContext || (window as unknown as { webkitAudioContext?: Ctor }).webkitAudioContext)
  }

  /** Crée et réveille le contexte audio. À appeler depuis un geste de l'utilisateur. */
  ensure(): AudioContext | null {
    if (!this.available) return null
    if (!this.ctx) {
      const Audio = window.AudioContext || (window as unknown as { webkitAudioContext: Ctor }).webkitAudioContext
      this.ctx = new Audio()
      // Simple garde-fou contre la saturation : plus fort, il écraserait l'attaque des cordes.
      const comp = this.ctx.createDynamicsCompressor()
      comp.threshold.value = -8
      comp.ratio.value = 6
      this.master = this.ctx.createGain()
      this.master.connect(comp).connect(this.ctx.destination)
      this.applyGain()
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  /** Heure de l'horloge audio en secondes, ou 0 tant que le son n'est pas démarré. */
  now(): number {
    return this.ctx ? this.ctx.currentTime : 0
  }

  setVolume(v: number): void {
    this.volume = Math.min(1, Math.max(0, v))
    this.applyGain()
  }

  setMuted(m: boolean): void {
    this.muted = m
    this.applyGain()
  }

  private applyGain(): void {
    // Courbe quadratique : le curseur suit mieux la sensation de volume que la tension brute.
    if (this.master) this.master.gain.value = this.muted ? 0 : this.volume * this.volume
  }

  private buffer(freq: number): AudioBuffer | null {
    if (!this.ctx) return null
    const key = Math.round(freq * 100)
    let buf = this.cache.get(key)
    if (!buf) {
      const data = pluckSamples(freq, this.ctx.sampleRate)
      buf = this.ctx.createBuffer(1, data.length, this.ctx.sampleRate)
      buf.copyToChannel(data as Float32Array<ArrayBuffer>, 0)
      this.cache.set(key, buf)
    }
    return buf
  }

  /** Pince une corde à une case donnée, à l'heure `when` (0 = tout de suite). */
  pluck(string: StringNo, fret: number, when = 0, velocity = 1): void {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    const buf = this.buffer(freqAt(string, fret))
    if (!buf) return
    const at = Math.max(when, ctx.currentTime)
    this.damp(string, at)
    const src = ctx.createBufferSource()
    src.buffer = buf
    const g = ctx.createGain()
    g.gain.value = 0.3 * velocity
    src.connect(g).connect(this.master)
    src.start(at)
    this.ringing.set(string, g)
  }

  /** Étouffe ce qui sonne encore sur une corde. */
  private damp(string: StringNo, at: number): void {
    this.ringing.get(string)?.gain.setTargetAtTime(0, at, 0.012)
    this.ringing.delete(string)
  }

  /**
   * Gratte un accord. Vers le bas : de la corde 6 à la corde 1, plus lentement. Vers le haut : seulement les cordes
   * aiguës, de la 1 vers le bas, plus vite et plus doucement, comme à la vraie guitare.
   */
  strum(id: ChordId, dir: 'D' | 'U', when = 0): void {
    const ctx = this.ensure()
    if (!ctx) return
    const notes = chordNotes(id)
    // Les sons sont préparés avant de fixer l'heure de départ, sinon le premier accord partirait en retard et tassé.
    notes.forEach((n) => this.buffer(freqAt(n.string, n.fret)))
    const start = Math.max(when, ctx.currentTime + 0.01)
    // Une corde en croix ne doit pas continuer à sonner depuis l'accord précédent.
    for (const s of [...this.ringing.keys()]) if (!notes.some((n) => n.string === s)) this.damp(s, start)
    if (dir === 'D') {
      notes.forEach((n, i) => this.pluck(n.string, n.fret, start + i * 0.016, 1 - i * 0.04))
    } else {
      notes
        .slice(-4)
        .reverse()
        .forEach((n, i) => this.pluck(n.string, n.fret, start + i * 0.011, 0.72))
    }
  }

  /** Fait entendre un accord : ses cordes grattées d'un seul coup, et rien d'autre. */
  listenChord(id: ChordId): void {
    this.strum(id, 'D')
  }

  /** Un clic de métronome. Le premier temps de la mesure est plus aigu et plus fort. */
  click(accent: boolean, when = 0): void {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    const t = Math.max(when, ctx.currentTime)
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = accent ? 1568 : 1046
    const peak = accent ? 0.5 : 0.32
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(peak, t + 0.002)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06)
    osc.connect(g).connect(this.master)
    osc.start(t)
    osc.stop(t + 0.07)
  }
}

export const audio = new AudioEngine()
