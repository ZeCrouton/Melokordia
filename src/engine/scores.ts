import type { ChordId } from '../content/chords'
import type { SaveData, Score } from '../storage/schema'
import { KEEP_SCORES } from '../storage/schema'

export type Pair = [ChordId, ChordId]
/** À partir de ce nombre de changements nets par minute, un changement se cale sur la plupart des chansons lentes. */
export const GOOD_SCORE = 20

/** De Mi mineur à La mineur ou l'inverse : c'est le même aller-retour, donc le même score. */
export const pairKey = (pair: Pair) => [...pair].sort().join('-')
export const scoresOf = (data: SaveData, pair: Pair): Score[] => data.profile.scores[pairKey(pair)] ?? []
export const bestOf = (scores: Score[]) => scores.reduce((best, s) => Math.max(best, s.n), 0)

/** « Dernier : 14. Meilleur : 18. », ou rien au premier essai. */
export const lastAndBest = (scores: Score[]) => (scores.length ? `Dernier : ${scores[scores.length - 1].n}. Meilleur : ${bestOf(scores)}.` : '')

export const withScore = (scores: SaveData['profile']['scores'], pair: Pair, n: number, date: string) => {
  const key = pairKey(pair)
  return { ...scores, [key]: [...(scores[key] ?? []), { date, n }].slice(-KEEP_SCORES) }
}

/** Acquis : le repère est atteint, ou l'élève fait mieux que la dernière fois. */
export const scoreIsGood = (previous: Score[], n: number) => n >= GOOD_SCORE || (previous.length > 0 && n > previous[previous.length - 1].n)

/** Ce que le nouveau chiffre dit, comparé aux précédents. */
export function scoreText(previous: Score[], n: number): string {
  if (!previous.length) return `${n} changement${n > 1 ? 's' : ''} : c’est ton point de départ. La prochaine fois, tu verras l’écart.`
  const last = previous[previous.length - 1].n
  const best = bestOf(previous)
  if (n > best) return `${n} changements : ton meilleur résultat, contre ${best} jusqu’ici.`
  if (n > last) return `${n} changements, contre ${last} la dernière fois. Ton meilleur résultat reste ${best}.`
  if (n === last) return `${n} changements, comme la dernière fois. Un palier est normal : la régularité vient avant la vitesse.`
  return `${n} changements, contre ${last} la dernière fois. Un jour moins bon ne veut pas dire que tu recules : regarde la tendance sur plusieurs séances.`
}
