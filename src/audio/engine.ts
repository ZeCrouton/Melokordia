import type { ChordId } from '../content/chords'
import type { StringNo } from '../engine/fretboard'
import { chordNotes, midiAt } from './pitch'
import { loadNotes, nearest } from './samples'
import type { Cordes } from './samples'

type Ctor = typeof AudioContext

/**
 * Moteur audio : un seul contexte Web Audio pour toute l'application.
 * Il n'est créé qu'au premier appel de `ensure()`, qui doit venir d'un geste de l'utilisateur (clic, toucher, touche),
 * parce que les navigateurs interdisent de démarrer un son tout seul.
 */
export class AudioEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  /** Passage commun des sons en cours : le couper fait taire aussi ceux déjà programmés. */
  private bus: GainNode | null = null
  private cordes: Cordes = 'acier'
  private sounds = new Map<Cordes, Map<number, AudioBuffer>>()
  private loading = new Map<Cordes, Promise<void>>()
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
      this.openBus()
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  private openBus(): void {
    if (!this.ctx || !this.master) return
    this.bus = this.ctx.createGain()
    this.bus.connect(this.master)
  }

  /** Fait taire tout ce qui sonne, ce qui est programmé et ce qui attend la fin du chargement. Un fondu très court évite un claquement. */
  silence(): void {
    if (!this.ctx || !this.bus) return
    this.bus.gain.setTargetAtTime(0, this.ctx.currentTime, 0.012)
    this.ringing.clear()
    this.openBus()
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

  /** Choisit les cordes de l'élève et charge leurs sons. */
  setStrings(cordes: Cordes): Promise<void> {
    this.cordes = cordes
    return this.load()
  }

  private load(): Promise<void> {
    const cordes = this.cordes
    if (this.sounds.has(cordes)) return Promise.resolve()
    let job = this.loading.get(cordes)
    if (!job) {
      job = loadNotes(cordes)
        .then((notes) => void this.sounds.set(cordes, notes))
        .catch(() => {}) // pas de réseau : le prochain appui réessaiera
        .finally(() => this.loading.delete(cordes))
      this.loading.set(cordes, job)
    }
    return job
  }

  /** Appelle `play` dès que les sons sont chargés : tout de suite, sauf juste après l'ouverture de l'application. Abandonne si le silence est demandé entre-temps. */
  whenReady(play: () => void): void {
    const { bus } = this
    if (this.sounds.has(this.cordes)) play()
    else void this.load().then(() => void (bus === this.bus && play()))
  }

  /** Pince une corde à une case donnée, à l'heure `when` (0 = tout de suite). */
  pluck(string: StringNo, fret: number, when = 0, velocity = 1): void {
    if (this.ensure()) this.whenReady(() => this.play(string, fret, when, velocity))
  }

  private play(string: StringNo, fret: number, when: number, velocity: number): void {
    const { ctx, bus } = this
    const midi = midiAt(string, fret)
    const note = nearest(this.cordes, midi)
    const buf = this.sounds.get(this.cordes)?.get(note)
    if (!ctx || !bus || !buf) return
    // Sons arrivés trop tard : une note dont l'heure est passée se tait, au lieu de sonner avec toutes les autres.
    if (when && when < ctx.currentTime - 0.1) return
    const at = Math.max(when, ctx.currentTime)
    this.damp(string, at)
    const src = ctx.createBufferSource()
    src.buffer = buf
    src.playbackRate.value = 2 ** ((midi - note) / 12)
    const g = ctx.createGain()
    g.gain.value = 0.3 * velocity
    src.connect(g).connect(bus)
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
  strum(id: ChordId | null, dir: 'D' | 'U', when = 0, { capo = 0, top = 6 }: { /** Case du capodastre. */ capo?: number; /** Ne gratte que les cordes les plus fines, en laissant sonner la basse. */ top?: number } = {}): void {
    const ctx = this.ensure()
    if (!ctx) return
    const notes = chordNotes(id)
    const start = Math.max(when, ctx.currentTime + 0.01)
    // Une corde en croix ne doit pas continuer à sonner depuis l'accord précédent.
    for (const s of [...this.ringing.keys()]) if (!notes.some((n) => n.string === s)) this.damp(s, start)
    if (dir === 'D') {
      notes.slice(-top).forEach((n, i) => this.pluck(n.string, n.fret + capo, start + i * 0.016, 1 - i * 0.04))
    } else {
      notes
        .slice(-4)
        .reverse()
        .forEach((n, i) => this.pluck(n.string, n.fret + capo, start + i * 0.011, 0.72))
    }
  }

  /** Fait taire toutes les cordes à l'heure `at` : la main posée à plat pour une mesure de silence. */
  mute(at: number): void {
    for (const s of [...this.ringing.keys()]) this.damp(s, at)
  }

  /** Une note de mélodie : elle remplace la précédente, même jouée sur une autre corde. */
  note(string: StringNo, fret: number, when: number): void {
    this.mute(when)
    this.pluck(string, fret, when)
  }

  /** Fait entendre un accord : ses cordes grattées d'un seul coup, et rien d'autre. */
  listenChord(id: ChordId, capo = 0): void {
    if (this.ensure()) this.whenReady(() => this.strum(id, 'D', 0, { capo }))
  }

  /** Un clic de métronome. Le premier temps de la mesure est plus aigu et plus fort. */
  click(accent: boolean, when = 0): void {
    const ctx = this.ensure()
    if (!ctx || !this.bus) return
    const t = Math.max(when, ctx.currentTime)
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.value = accent ? 1568 : 1046
    const peak = accent ? 0.5 : 0.32
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(peak, t + 0.002)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06)
    osc.connect(g).connect(this.bus)
    osc.start(t)
    osc.stop(t + 0.07)
  }
}

export const audio = new AudioEngine()
