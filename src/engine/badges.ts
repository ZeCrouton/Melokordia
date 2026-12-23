import { isSong, LESSON_DRILLS } from '../content/travail'
import { UNIVERSES } from '../content/universes'
import { CHORDS } from '../content/chords'
import type { ChordId } from '../content/chords'
import type { SaveData } from '../storage/schema'
import { bestOf, GOOD_SCORE } from './scores'
import { streak } from './stats'

const SIX_CHORDS: ChordId[] = ['Em', 'Am', 'C', 'G', 'D', 'E']

/** Un accord est maîtrisé quand un exercice qui le contient a été acquis, guitare en main, lors de deux jours différents : une fois, c'est peut-être de la chance ou de la mémoire immédiate. */
export const isMastered = (d: SaveData, id: ChordId): boolean => (d.profile.playedDays[id]?.length ?? 0) >= 2

/** Un exercice jugé acquis au moins une fois et pas retombé à zéro depuis. */
const acquired = (d: SaveData, match: (id: string) => boolean) => Object.entries(d.profile.travail).some(([id, s]) => s.level > 0 && match(id))

const done = (d: SaveData, id: string) => d.profile.completedLessons.includes(id)

export interface Badge {
  id: string
  title: string
  /** La condition, écrite pour être comprise avant d'avoir le badge. */
  how: string
  test: (d: SaveData, today: string) => boolean
}

const SONGS = LESSON_DRILLS.filter(isSong).map((d) => d.id)

export const BADGES: Badge[] = [
  { id: 'premiere-lecon', title: 'Premier pas', how: 'Terminer une première leçon.', test: (d) => d.profile.completedLessons.length >= 1 },
  { id: 'premier-accord', title: 'Premier accord', how: 'Faire sonner un accord sur ta guitare et juger l’exercice acquis.', test: (d) => Object.values(d.profile.playedDays).some((days) => days.length >= 1) },
  { id: 'accord-maitrise', title: 'Accord maîtrisé', how: 'Réussir un exercice avec le même accord, guitare en main, lors de deux jours différents.', test: (d) => CHORDS.some((c) => isMastered(d, c.id)) },
  { id: 'six-accords', title: 'Six accords maîtrisés', how: 'Maîtriser ces six accords : mi mineur, la mineur, do, sol, ré et mi.', test: (d) => SIX_CHORDS.every((c) => isMastered(d, c)) },
  { id: 'changement', title: 'Changer d’accord', how: `Compter ${GOOD_SCORE} changements nets en une minute.`, test: (d) => Object.values(d.profile.scores).some((s) => bestOf(s) >= GOOD_SCORE) },
  { id: 'grille', title: 'Première grille', how: 'Jouer une grille d’accords en boucle et juger l’exercice acquis.', test: (d) => acquired(d, (id) => id.startsWith('grille-')) },
  { id: 'morceau', title: 'Premier morceau', how: 'Jouer un morceau en chantant ou en fredonnant, puis juger l’exercice acquis.', test: (d) => acquired(d, (id) => SONGS.includes(id)) },
  ...UNIVERSES.map((u) => ({
    id: `univers-${u.id}`,
    title: `Module terminé : ${u.title}`,
    how: `Terminer toutes les leçons de «\u00a0${u.title}\u00a0».`,
    test: (d: SaveData) => u.lessonIds.length > 0 && u.lessonIds.every((l) => done(d, l)),
  })),
  { id: 'serie-3', title: 'Trois jours de suite', how: 'Pratiquer trois jours de suite.', test: (d, today) => streak(d.sessions, today) >= 3 },
]

/** Les badges qui viennent d'être mérités et n'étaient pas encore enregistrés. */
export const newBadges = (d: SaveData, today: string): Badge[] => BADGES.filter((b) => !d.profile.badges.includes(b.id) && b.test(d, today))
