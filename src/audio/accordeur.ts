import type { StringNo } from '../engine/fretboard'
import { freqAt } from './pitch'

/** Reconnaître la note d'une corde et dire dans quel sens tourner la mécanique. Aucun accès au micro ici : que du calcul. */

const LOWEST = 55
const HIGHEST = 500
/** En dessous de ce volume, il n'y a pas de corde : seulement le bruit de la pièce. */
const SILENCE = 0.004
/** Part d'irrégularité tolérée : une corde se répète presque à l'identique, un bruit non. */
const UNSTABLE = 0.15

/** Longueur d'enregistrement nécessaire, en échantillons. */
export const windowFor = (rate: number) => 2 ** Math.ceil(Math.log2((rate / LOWEST) * 4))

/**
 * Fréquence jouée, en hertz, ou null si aucune note n'est assez nette (méthode YIN : on cherche le décalage pour lequel
 * le son se superpose à lui-même). Le premier creux suffisant est retenu, pas le plus profond, sinon on tomberait une octave trop bas.
 */
export function detectFreq(buf: Float32Array, rate: number): number | null {
  const maxLag = Math.floor(rate / LOWEST)
  const minLag = Math.floor(rate / HIGHEST)
  const size = buf.length - maxLag - 1
  let energy = 0
  for (const v of buf) energy += v * v
  if (size <= 0 || Math.sqrt(energy / buf.length) < SILENCE) return null

  const raw = new Float32Array(maxLag + 2)
  const diff = new Float32Array(maxLag + 2)
  let sum = 0
  for (let lag = 1; lag <= maxLag + 1; lag++) {
    let d = 0
    for (let i = 0; i < size; i++) d += (buf[i] - buf[i + lag]) ** 2
    raw[lag] = d
    sum += d
    diff[lag] = sum ? (d * lag) / sum : 1
  }
  for (let lag = minLag; lag <= maxLag; lag++) {
    if (diff[lag] > UNSTABLE) continue
    while (lag < maxLag && diff[lag + 1] < diff[lag]) lag++
    // Affine entre deux échantillons : sur la corde 1, un seul échantillon vaut déjà 12 centièmes de demi-ton. Plus la corde est grave, plus le creux est large, et plus on s'appuie sur des points écartés.
    const w = Math.max(1, Math.min(Math.round(lag / 80), maxLag + 1 - lag))
    const [a, b, c] = [raw[lag - w], raw[lag], raw[lag + w]]
    const bend = a - 2 * b + c
    return rate / (lag + (bend > 0 ? (w * (a - c)) / (2 * bend) : 0))
  }
  return null
}

/** Écart entre la note jouée et la corde à vide, en centièmes de demi-ton : négatif = trop grave. */
export function gapOf(freq: number, string: StringNo): number {
  const gap = 1200 * Math.log2(freq / freqAt(string, 0))
  // Micro de téléphone : la note de base des cordes graves passe mal, et c'est parfois l'octave du dessus que l'on entend. Aucune corde à vide n'est à une octave d'une autre.
  return Math.abs(gap - 1200) < 100 ? gap - 1200 : gap
}

export const IN_TUNE = 5
export type Verdict = 'juste' | 'grave' | 'aigu' | 'loin'

/** Au-delà de trois demi-tons, c'est sans doute une autre corde : conseiller de tendre pourrait la casser. */
export const verdictOf = (gap: number): Verdict => (Math.abs(gap) <= IN_TUNE ? 'juste' : Math.abs(gap) > 300 ? 'loin' : gap < 0 ? 'grave' : 'aigu')

export const median = (values: number[]) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]
