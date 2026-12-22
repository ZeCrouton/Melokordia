/**
 * Ordonnanceur à horloge audio : il ne joue rien lui-même, il prévient `onStep` de chaque pas
 * quelques dizaines de millisecondes avant l'heure exacte (`time`, en secondes de l'horloge audio).
 * Comme les sons sont programmés à l'avance, un ralentissement de la page ne décale pas le rythme.
 * Un pas est une croche : deux pas par temps, huit pas par mesure à quatre temps.
 */
export interface SchedulerOptions {
  /** Heure actuelle de l'horloge audio, en secondes. */
  now: () => number
  bpm: () => number
  onStep: (step: number, time: number) => void
  /** Combien de secondes programmer à l'avance. */
  lookahead?: number
  /** Délai entre deux vérifications, en millisecondes. */
  interval?: number
  /** Remplacé dans les tests. */
  setTimer?: (fn: () => void, ms: number) => number
  clearTimer?: (id: number) => void
}

export const STEPS_PER_BEAT = 2
/** Une mesure à quatre temps, quand aucune rythmique ne dit autre chose. */
export const STEPS_PER_BAR = 8

export class Scheduler {
  private nextTime = 0
  private step = 0
  private timer: number | null = null
  private readonly lookahead: number
  private readonly interval: number
  private readonly setTimer: (fn: () => void, ms: number) => number
  private readonly clearTimer: (id: number) => void

  private readonly opts: SchedulerOptions

  constructor(opts: SchedulerOptions) {
    this.opts = opts
    this.lookahead = opts.lookahead ?? 0.12
    this.interval = opts.interval ?? 25
    this.setTimer = opts.setTimer ?? ((fn, ms) => window.setInterval(fn, ms))
    this.clearTimer = opts.clearTimer ?? ((id) => window.clearInterval(id))
  }

  get running(): boolean {
    return this.timer !== null
  }

  start(): void {
    if (this.running) return
    this.step = 0
    this.nextTime = this.opts.now() + 0.08
    this.tick()
    this.timer = this.setTimer(() => this.tick(), this.interval)
  }

  stop(): void {
    if (this.timer !== null) this.clearTimer(this.timer)
    this.timer = null
  }

  /** Programme tous les pas qui tombent dans la fenêtre à venir. Public pour les tests. */
  tick(): void {
    const horizon = this.opts.now() + this.lookahead
    while (this.nextTime < horizon) {
      this.opts.onStep(this.step, this.nextTime)
      const bpm = Math.min(240, Math.max(20, this.opts.bpm()))
      this.nextTime += 60 / bpm / STEPS_PER_BEAT
      this.step++
    }
  }
}
