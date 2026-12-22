const TITLES = ['Première note', 'Apprenti', 'Gratteur', 'Accompagnateur', 'Guitariste', 'Guitariste assidu']

/** Le niveau n commence à 50 × (n-1)² XP : 0, 50, 200, 450, 800… */
export function levelInfo(xp: number) {
  const level = Math.floor(Math.sqrt(Math.max(0, xp) / 50)) + 1
  const start = 50 * (level - 1) ** 2
  const next = 50 * level ** 2
  return {
    level,
    title: TITLES[Math.min(level - 1, TITLES.length - 1)],
    xpIntoLevel: xp - start,
    xpForLevel: next - start,
    ratio: (xp - start) / (next - start),
  }
}
