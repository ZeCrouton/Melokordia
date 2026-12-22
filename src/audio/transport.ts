import { basses, chordById } from '../content/chords'
import type { StringNo } from '../engine/fretboard'
import type { ChordId } from '../content/chords'
import { barsOf } from '../content/travail'
import type { DrillStage } from '../content/travail'
import type { Melody, Stroke } from '../content/types'
import { audio } from './engine'
import { Scheduler, STEPS_PER_BAR } from './scheduler'

export interface TransportConfig {
  /** Identifie qui joue : chaque lecteur à l'écran ne s'affiche « en cours » que pour son propre identifiant. */
  id: string
  bpm: () => number
  /** Clic de métronome sur chaque temps. */
  metronome: boolean | (() => boolean)
  /** Accords ou mélodie audibles ? Sans eux, l'affichage suit quand même la mesure. Oui par défaut. */
  accompany?: () => boolean
  /** Rythmique d'une mesure : huit pas à quatre temps, six à trois temps. Sans elle, quatre temps, et seul le métronome sonne. */
  pattern?: Stroke[]
  /** Mélodie jouée note par note, à la place des accords. */
  melody?: Melody
  /** Un accord par mesure, répétés en boucle. */
  chords?: (ChordId | null)[]
  /** S'arrête seul après ce nombre de mesures. Sans lui, joue jusqu'à l'arrêt. */
  bars?: number
  /** Une mesure de métronome seul avant de commencer, le temps de se placer. */
  countIn?: boolean
  /** Des étapes, chacune avec sa rythmique et ses accords, jouées en boucle à la place de `pattern` et `chords`. `chord` donne alors la mesure du tour en cours. */
  stages?: DrillStage[]
  /** Étape par laquelle commencer (reprise après une pause). */
  firstStage?: number
}

export interface TransportState {
  playing: string | null
  /** Case de la mesure en cours (à partir de 0) et rang de l'accord joué, ou de la mesure pour une mélodie (-1 pendant la mesure d'attente). */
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
    const { stages } = cfg
    const perBar = (stages?.[0].pattern ?? cfg.pattern)?.length ?? STEPS_PER_BAR
    const chords: (ChordId | null)[] = stages ? barsOf(stages) : cfg.chords?.length ? cfg.chords : ['Em']
    /** Pour chaque mesure du tour, le rang de son étape. */
    const stageOfBar = stages?.flatMap((st, i) => Array<number>(st.bars).fill(i))
    const offset = stageOfBar ? Math.max(0, stageOfBar.indexOf(cfg.firstStage ?? 0)) : 0
    this.set({ playing: cfg.id, slot: -1, chord: cfg.countIn ? -1 : offset, stage: stageOfBar?.[offset] ?? 0 })
    const clicks = () => (typeof cfg.metronome === 'function' ? cfg.metronome() : cfg.metronome)
    const audible = cfg.accompany ?? (() => true)
    const melodyBars = Math.ceil((cfg.melody?.length ?? 0) / perBar)
    const scheduler = new Scheduler({
      now: () => audio.now(),
      bpm: cfg.bpm,
      onStep: (step, time) => {
        const bar = Math.floor(step / perBar) - (cfg.countIn ? 1 : 0)
        if (cfg.bars !== undefined && bar >= cfg.bars) {
          this.visual.push(window.setTimeout(() => this.end(), Math.max(0, (time - audio.now()) * 1000)))
          scheduler.stop()
          return
        }
        const slot = step % perBar
        const chordIdx = bar < 0 ? -1 : (bar + offset) % (cfg.melody ? melodyBars : chords.length)
        const stage = stageOfBar?.[Math.max(chordIdx, bar < 0 ? offset : 0)] ?? 0
        const pattern = stages ? stages[stage].pattern : cfg.pattern
        const chord = chords[Math.max(0, chordIdx)] ?? null
        const stroke = bar < 0 || !audible() ? undefined : pattern?.[slot]
        // Une mesure de silence s'entend : les cordes s'arrêtent.
        if (stroke && slot === 0 && pattern?.every((p) => p === '-')) audio.mute(time)
        if (stroke === 'D' || stroke === 'U') audio.strum(chord, stroke, time, { top: pattern?.includes('B1') ? 3 : 6 })
        if (chord && (stroke === 'B1' || stroke === 'B2')) {
          const bass = basses(chordById(chord))[stroke === 'B1' ? 0 : 1]
          audio.pluck(bass.string, bass.fret, time)
        }
        if (chord && stroke && /^[1-6]$/.test(stroke)) {
          const fret = chordById(chord).frets[6 - Number(stroke)]
          if (fret >= 0) audio.pluck(Number(stroke) as StringNo, fret, time)
        }
        const note = bar < 0 || !audible() ? null : cfg.melody?.[chordIdx * perBar + slot]
        if (note) audio.note(note.string, note.fret, time)
        // Le décompte s'entend toujours : c'est lui qui donne le départ.
        if ((bar < 0 || clicks()) && slot % 2 === 0) audio.click(slot === 0, time)
        // L'affichage suit le son : on le met à jour à l'heure exacte du pas, pas au moment où il a été programmé.
        this.visual.push(window.setTimeout(() => this.set({ playing: cfg.id, slot, chord: chordIdx, stage }), Math.max(0, (time - audio.now()) * 1000)))
      },
    })
    this.scheduler = scheduler
    const begin = () => {
      // Arrêté ou remplacé pendant le chargement des sons : on ne démarre pas.
      if (this.scheduler === scheduler) scheduler.start()
    }
    // Avec un décompte, on part tout de suite : cette mesure laisse aux sons le temps d'arriver.
    if ((cfg.pattern || cfg.melody) && !cfg.countIn) audio.whenReady(begin)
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
