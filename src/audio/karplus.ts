/**
 * Corde pincée par synthèse Karplus-Strong : un court bruit tourne dans une boucle dont la longueur fixe la hauteur,
 * et un filtre moyenneur l'adoucit à chaque tour, comme une vraie corde qui perd ses aigus en vibrant.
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

export function pluckSamples(freq: number, sampleRate: number, seconds = 2.4): Float32Array {
  const n = Math.max(2, Math.round(sampleRate / freq))
  const total = Math.floor(sampleRate * seconds)
  const out = new Float32Array(total)
  const rand = mulberry32(Math.round(freq * 100))
  // Les cordes graves durent plus longtemps que les aiguës.
  const decay = 0.9965 + Math.min(0.0028, (110 / freq) * 0.0006)
  const ring = new Float32Array(n)
  let prev = 0
  for (let i = 0; i < n; i++) {
    // Bruit adouci une fois : une attaque franche sans être métallique.
    const v = rand() * 2 - 1
    ring[i] = prev * 0.5 + v * 0.5
    prev = ring[i]
  }
  let idx = 0
  let peak = 0
  for (let i = 0; i < total; i++) {
    const cur = ring[idx]
    const next = ring[(idx + 1) % n]
    out[i] = cur
    ring[idx] = (cur + next) * 0.5 * decay
    idx = (idx + 1) % n
    const a = Math.abs(out[i])
    if (a > peak) peak = a
  }
  // Fondu final pour ne jamais finir par un claquement, et volume normalisé.
  const gain = peak > 0 ? 0.9 / peak : 1
  const fade = Math.floor(sampleRate * 0.12)
  for (let i = 0; i < total; i++) {
    const tail = total - i
    out[i] *= gain * (tail < fade ? tail / fade : 1)
  }
  return out
}
