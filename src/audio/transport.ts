import { basses, chordById } from '../content/chords'
import type { ChordId } from '../content/chords'
import type { Melody, Stroke } from '../content/types'
import { audio } from './engine'
import { Scheduler, STEPS_PER_BAR } from './scheduler'

export interface TransportConfig {
  /** Identifie qui joue : chaque lecteur à l'écran ne s'affiche « en cours » que pour son propre identifiant. */
  id: string
  bpm: () => number
  /** Clic de métronome sur chaque temps. */
  metronome: boolean
  /** Rythmique de 8 pas par mesure ; sans elle, seul le métronome sonne. */
  pattern?: Stroke[]
  /** Mélodie jouée note par note, à la place des accords. */
  melody?: Melody
  /** Un accord par mesure, répétés en boucle. */
  chords?: ChordId[]
  /** S'arrête seul après ce nombre de mesures. Sans lui, joue jusqu'à l'arrêt. */
  bars?: number
  /** Une mesure de métronome seul avant de commencer, le temps de se placer. */
  countIn?: boolean
  /**
   * Une suite d'étapes, chacune avec sa rythmique et son nombre de mesures. La suite tourne en boucle ; elle remplace `pattern`.
   * `chord` de chaque étape remplace `chords`.
   */
  stages?: { pattern: Stroke[]; chord?: ChordId; bars: number }[]
  /** Étape par laquelle commencer (reprise après une pause). */
  firstStage?: number
  /** Les coups sonnent seulement si cette fonction répond vrai ; l'affichage avance dans tous les cas. */
  guide?: () => boolean
}

export interface TransportState {
  playing: string | null
  /** Case de la mesure en cours (0 à 7) et rang de l'accord joué, ou de la mesure pour une mélodie (-1 pendant la mesure d'attente). */
  slot: number
  chord: number
  /** Étape en cours, quand la lecture est découpée en étapes. */
  stage: number
}

const IDLE: TransportState = { playing: null, slot: -1, chord: 0, stage: 0 }

/** Un seul son à la fois : lancer un lecteur arrête le précédent. */
class Transport {
  private state = IDLE
  private listeners = new Set<() => void>()
  private scheduler: Scheduler | null = null
  private visual: number[] = []

  subscribe = (fn: () => void) => {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  getState = () => this.state

  private set(next: TransportState) {
    this.state = next
    this.listeners.forEach((l) => l())
  }

  start(cfg: TransportConfig): void {
    this.stop()
    if (!audio.ensure()) return
    const chords = cfg.chords?.length ? cfg.chords : (['Em'] as ChordId[])
    const stages = cfg.stages?.length ? cfg.stages : null
    const first = stages ? ((cfg.firstStage ?? 0) % stages.length + stages.length) % stages.length : 0
    const cycle = stages ? stages.reduce((n, st) => n + st.bars, 0) : 0
    /** Étape jouée à la mesure `bar`, en partant de `first`. */
    const stageAt = (bar: number) => {
      if (!stages || bar < 0) return stages ? first : 0
      const order = [...stages.slice(first), ...stages.slice(0, first)]
      let r = bar % cycle
      for (let i = 0; i < order.length; i++) {
        if (r < order[i].bars) return (first + i) % stages.length
        r -= order[i].bars
      }
      return first
    }
    this.set({ playing: cfg.id, slot: -1, chord: cfg.countIn ? -1 : 0, stage: first })
    const scheduler = new Scheduler({
      now: () => audio.now(),
      bpm: cfg.bpm,
      onStep: (step, time) => {
        const bar = Math.floor(step / STEPS_PER_BAR) - (cfg.countIn ? 1 : 0)
        if (cfg.bars !== undefined && bar >= cfg.bars) {
          this.visual.push(window.setTimeout(() => this.end(), Math.max(0, (time - audio.now()) * 1000)))
          scheduler.stop()
          return
        }
        const slot = step % STEPS_PER_BAR
        const stage = stageAt(bar)
        const pattern = stages ? stages[stage].pattern : cfg.pattern
        const chord = stages ? (stages[stage].chord ?? chords[0]) : chords[bar < 0 ? 0 : bar % chords.length]
        const chordIdx = bar < 0 ? -1 : cfg.melody ? bar : stages ? 0 : bar % chords.length
        const stroke = bar < 0 || (cfg.guide && !cfg.guide()) ? undefined : pattern?.[slot]
        if (stroke === 'D' || stroke === 'U') audio.strum(chord, stroke, time, { top: pattern?.includes('B1') ? 3 : 6 })
        if (stroke === 'B1' || stroke === 'B2') {
          const bass = basses(chordById(chord))[stroke === 'B1' ? 0 : 1]
          audio.pluck(bass.string, bass.fret, time)
        }
        const note = bar < 0 ? null : cfg.melody?.[bar * STEPS_PER_BAR + slot]
        if (note) audio.note(note.string, note.fret, time)
        if (cfg.metronome && slot % 2 === 0) audio.click(slot === 0, time)
        // L'affichage suit le son : on le met à jour à l'heure exacte du pas, pas au moment où il a été programmé.
        this.visual.push(window.setTimeout(() => this.set({ playing: cfg.id, slot, chord: chordIdx, stage }), Math.max(0, (time - audio.now()) * 1000)))
      },
    })
    this.scheduler = scheduler
    const begin = () => {
      // Arrêté ou remplacé pendant le chargement des sons : on ne démarre pas.
      if (this.scheduler === scheduler) scheduler.start()
    }
    if (cfg.pattern || cfg.melody || stages) audio.whenReady(begin)
    else begin()
  }

  /** Arrêt demandé, ou changement d'écran : le silence est immédiat. */
  stop(): void {
    this.end()
    audio.silence()
  }

  /** Fin du morceau : le dernier accord finit de résonner. */
  private end(): void {
    this.scheduler?.stop()
    this.scheduler = null
    this.visual.forEach((id) => window.clearTimeout(id))
    this.visual = []
    if (this.state !== IDLE) this.set(IDLE)
  }
}

export const transport = new Transport()
