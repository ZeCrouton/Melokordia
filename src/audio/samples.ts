/** Les deux familles de guitares acoustiques : folk (cordes en acier) et classique (cordes en nylon). */
export type Cordes = 'acier' | 'nylon'

/** Notes enregistrées (numéros MIDI), dans public/sons/<famille>/<note>.wav. Les autres notes partent de la plus proche. */
export const NOTES: Record<Cordes, number[]> = {
  acier: [40, 43, 45, 47, 50, 52, 55, 57, 60, 64, 67, 71, 76],
  nylon: [40, 42, 45, 47, 50, 52, 55, 59, 61, 64, 66, 69, 76],
}

export const nearest = (cordes: Cordes, midi: number): number => NOTES[cordes].reduce((a, b) => (Math.abs(b - midi) < Math.abs(a - midi) ? b : a))

/** Charge et décode une famille de cordes. Possible sans geste de l'utilisateur : rien n'est joué. */
export async function loadNotes(cordes: Cordes): Promise<Map<number, AudioBuffer>> {
  const ctx = new OfflineAudioContext(1, 1, 44100)
  return new Map(
    await Promise.all(
      NOTES[cordes].map(async (n) => {
        const res = await fetch(`./sons/${cordes}/${n}.wav`)
        if (!res.ok) throw new Error(`Son introuvable : ${cordes} ${n}`)
        return [n, await ctx.decodeAudioData(await res.arrayBuffer())] as const
      }),
    ),
  )
}
