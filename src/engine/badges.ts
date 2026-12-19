import { UNIVERSES } from '../content/universes'
import { BASE_CHORDS } from '../content/chords'
import type { ChordId } from '../content/chords'
import type { SaveData } from '../storage/schema'
import { streak } from './stats'

const SIX_CHORDS: ChordId[] = ['Em', 'Am', 'C', 'G', 'D', 'E']

/** Un accord est maîtrisé quand il a été placé sans erreur lors de deux jours différents : une fois, c'est peut-être de la chance ou de la mémoire immédiate. */
export const isMastered = (d: SaveData, id: ChordId): boolean => (d.profile.chordDays[id]?.length ?? 0) >= 2

const done = (d: SaveData, id: string) => d.profile.completedLessons.includes(id)

export interface Badge {
  id: string
  title: string
  /** La condition, écrite pour être comprise avant d'avoir le badge. */
  how: string
  test: (d: SaveData, today: string) => boolean
}

export const BADGES: Badge[] = [
  { id: 'premiere-lecon', title: 'Premier pas', how: 'Terminer une première leçon.', test: (d) => d.profile.completedLessons.length >= 1 },
  { id: 'premier-accord', title: 'Premier accord', how: 'Placer un accord sans aucune erreur.', test: (d) => Object.values(d.profile.chordDays).some((days) => days.length >= 1) },
  { id: 'accord-maitrise', title: 'Accord maîtrisé', how: 'Placer le même accord sans erreur lors de deux jours différents.', test: (d) => BASE_CHORDS.some((c) => isMastered(d, c)) },
  { id: 'six-accords', title: 'Six accords maîtrisés', how: 'Maîtriser ces six accords : mi mineur, la mineur, do, sol, ré et mi.', test: (d) => SIX_CHORDS.every((c) => isMastered(d, c)) },
  { id: 'changement', title: 'Changer d’accord', how: 'Terminer la leçon « Changer d’accord ».', test: (d) => done(d, 'enchainer-changer') },
  { id: 'grille', title: 'Première grille', how: 'Terminer la leçon « Suivre une grille d’accords ».', test: (d) => done(d, 'enchainer-grille') },
  { id: 'morceau', title: 'Premier morceau', how: 'Terminer la leçon « Ton premier morceau : Au clair de la lune ».', test: (d) => done(d, 'enchainer-morceau') },
  ...UNIVERSES.map((u) => ({
    id: `univers-${u.id}`,
    title: `Univers terminé : ${u.title}`,
    how: `Terminer toutes les leçons de « ${u.title} ».`,
    test: (d: SaveData) => u.lessonIds.length > 0 && u.lessonIds.every((l) => done(d, l)),
  })),
  { id: 'serie-3', title: 'Trois jours de suite', how: 'Pratiquer trois jours de suite.', test: (d, today) => streak(d.sessions, today) >= 3 },
]

/** Les badges qui viennent d'être mérités et n'étaient pas encore enregistrés. */
export const newBadges = (d: SaveData, today: string): Badge[] => BADGES.filter((b) => !d.profile.badges.includes(b.id) && b.test(d, today))
