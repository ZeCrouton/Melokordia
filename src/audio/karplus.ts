/**
 * Guitare acoustique calculée : une corde (Karplus-Strong : un court bruit tourne dans une boucle dont la longueur
 * fixe la hauteur et perd ses aigus à chaque tour) qui fait résonner une caisse en bois. Sans la caisse, on entend
 * une corde seule, c'est-à-dire une guitare électrique.
 * Aucun fichier audio : le son est calculé à la demande puis gardé en mémoire.
 */

/** Petit générateur pseudo-aléatoire : même note, même son (et des tests reproductibles). */
function mulberry32(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Résonances de la caisse : fréquence (Hz), durée (s), force. Les deux premières sont l'air de la rosace et la table. */
const BODY: [number, number, number][] = [
  [102, 0.11, 0.5],
  [187, 0.05, 0.45],
  [278, 0.06, 0.35],
  [392, 0.05, 0.45],
  [530, 0.04, 0.4],
  [715, 0.03, 0.4],
  [980, 0.022, 0.22],
  [1370, 0.016, 0.18],
  [1920, 0.012, 0.14],
  [2750, 0.009, 0.11],
  [3900, 0.006, 0.06],
]

/** Une corde qui vibre. `t60` : durée des graves en secondes ; les aigus (3 kHz) s'éteignent bien plus vite. */
function vibrate(excitation: Float32Array, freq: number, sampleRate: number, t60: number, total: number): Float32Array {
  const loss = 10 ** (-3 / (freq * t60))
  const treble = 10 ** (-3 / (freq * Math.min(0.35, t60 * 0.4))) / loss
  const c = Math.min(0.5, (1 - treble * treble) / (1 - Math.cos((2 * Math.PI * 3000) / sampleRate)))
  const b = (1 - Math.sqrt(1 - 2 * c)) / 2
  // Longueur exacte de la boucle, fraction d'échantillon comprise : sinon les notes aiguës sonnent faux.
  const len = sampleRate / freq - b
  const n = Math.floor(len - 0.2)
  const frac = len - n
  const ap = (1 - frac) / (1 + frac)
  const out = new Float32Array(total)
  let x1 = 0
  let a1 = 0
  let y1 = 0
  for (let i = 0; i < total; i++) {
    const x = i >= n ? out[i - n] : 0
    const a = loss * ((1 - b) * x + b * x1)
    const y = ap * (a - y1) + a1
    x1 = x
    a1 = a
    y1 = y
    out[i] = y + (i < excitation.length ? excitation[i] : 0)
  }
  return out
}

export function pluckSamples(freq: number, sampleRate: number, seconds = 3.2): Float32Array {
  const total = Math.floor(sampleRate * seconds)
  const rand = mulberry32(Math.round(freq * 100))
  const period = Math.round(sampleRate / freq)

  // Le coup de médiator, au-dessus de la rosace : à un cinquième de la corde, certaines harmoniques disparaissent.
  const noise = new Float32Array(period)
  const soft = Math.exp((-2 * Math.PI * 1700) / sampleRate)
  let low = 0
  let low2 = 0
  let mean = 0
  for (let i = 0; i < period; i++) {
    low = low * soft + (rand() * 2 - 1) * (1 - soft)
    low2 = low2 * soft + low * (1 - soft) // filtré deux fois : une attaque ronde, sans claquement métallique
    noise[i] = low2
    mean += low2 / period
  }
  const pick = Math.max(1, Math.round(period * 0.2))
  const excitation = noise.map((v, i) => v - mean - (noise[(i - pick + period) % period] - mean) * 0.8)

  // Une corde vibre dans deux directions : l'une s'éteint vite dans la caisse, l'autre chante plus longtemps.
  const t60 = Math.min(7, Math.max(2, 7 * (82 / freq) ** 0.5))
  const fast = vibrate(excitation, freq, sampleRate, t60 * 0.5, total)
  const slow = vibrate(excitation, freq * 1.0004, sampleRate, t60, total)

  const out = new Float32Array(total)
  let prev = 0
  for (let i = 0; i < total; i++) {
    const s = fast[i] * 0.55 + slow[i] * 0.45
    out[i] = (s - prev * 0.7) * 0.15 // son direct : le brillant, gardé discret ; la caisse apporte le corps
    prev = s
  }
  for (const [f, time, level] of BODY) {
    const r = Math.exp(-1 / (time * sampleRate))
    const a = 2 * r * Math.cos((2 * Math.PI * f) / sampleRate)
    const g = (1 - r * r) * 0.5 * level * 2.2
    let x1 = 0
    let x2 = 0
    let y1 = 0
    let y2 = 0
    for (let i = 0; i < total; i++) {
      const x = fast[i] * 0.55 + slow[i] * 0.45
      const y = g * (x - x2) + a * y1 - r * r * y2
      x2 = x1
      x1 = x
      y2 = y1
      y1 = y
      out[i] += y
    }
  }

  // Volume égal d'une note à l'autre (mesuré sur les 0,3 premières secondes, sans jamais saturer),
  // et fondu final pour ne jamais finir par un claquement.
  let peak = 1e-9
  let energy = 1e-9
  const head = Math.min(total, Math.floor(sampleRate * 0.3))
  for (let i = 0; i < total; i++) {
    peak = Math.max(peak, Math.abs(out[i]))
    if (i < head) energy += (out[i] * out[i]) / head
  }
  const gain = Math.min(0.95 / peak, 0.13 / Math.sqrt(energy))
  const fade = Math.floor(sampleRate * 0.3)
  for (let i = 0; i < total; i++) out[i] *= gain * Math.min(1, (total - 1 - i) / fade)
  return out
}
