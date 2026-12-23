import type { Pos, StringNo } from '../../engine/fretboard'
import type { Illustration, Lesson, Melody } from '../types'
import { choice, fret, info, practice } from './helpers'
import { DEUX_COUPS, TEMPS, TROIS_TEMPS, TROIS_TEMPS_BALANCE } from './rythme'

type Grille = Extract<Illustration, { kind: 'grille' }>

/** Les chansons du domaine public : un accord et des paroles par mesure. Sources des airs et des accords dans CONTENU.md. */
export const AU_CLAIR_GRILLE: Grille = {
  kind: 'grille',
  chords: ['G', 'D', 'G', 'G', 'G', 'D', 'G', 'G'],
  pattern: TEMPS,
  chant: { note: { string: 3, fret: 0 }, paroles: ['Au clair de la', 'lune,', 'Mon ami Pier-', 'rot,', 'Prête-moi ta', 'plume', 'Pour écrire un', 'mot.'] },
}
export const AU_CLAIR_ENTIER: Grille = {
  kind: 'grille',
  chords: [...AU_CLAIR_GRILLE.chords, 'D', 'Am', 'D', 'D', 'G', 'D', 'G', 'G'],
  pattern: TEMPS,
  chant: { note: { string: 3, fret: 0 }, paroles: [...AU_CLAIR_GRILLE.chant!.paroles, 'Ma chandelle est', 'morte,', 'Je n’ai plus de', 'feu ;', 'Ouvre-moi ta', 'porte', 'Pour l’amour de', 'Dieu.'] },
}
export const MARIN: Grille = {
  kind: 'grille',
  chords: ['Em', 'Em', 'D', 'D', 'Em', 'Em', 'D', 'Em'],
  pattern: DEUX_COUPS,
  chant: {
    lang: 'en',
    note: { string: 2, fret: 0 },
    paroles: ['What shall we do with the', 'drunken sailor,', 'What shall we do with the', 'drunken sailor,', 'What shall we do with the', 'drunken sailor,', 'Early in the', 'morning?'],
  },
}
export const AMAZING_GRACE: Grille = {
  kind: 'grille',
  chords: ['G', 'G', 'C', 'G', 'G', 'G', 'D', 'D', 'G', 'G', 'C', 'G', 'G', 'D', 'G', 'G'],
  pattern: TROIS_TEMPS,
  chant: {
    note: { string: 4, fret: 0 },
    lang: 'en',
    avant: 'A-',
    paroles: ['mazing', 'grace, how', 'sweet the', 'sound, that', 'saved a', 'wretch like', 'me.', '… I', 'once was', 'lost, but', 'now am', 'found, was', 'blind, but', 'now I', 'see.', '… A-'],
  },
}

const n = (string: StringNo, fret: number): Pos => ({ string, fret })
const _ = null
const [SOL, LA, SI, DO, RE] = [n(3, 0), n(3, 2), n(2, 0), n(2, 1), n(2, 3)]
const tab = (melody: Melody): Illustration => ({ kind: 'melodie', tab: true, melody, frets: 4, marks: [...new Set(melody.filter((p) => p !== null))] })
/** Hymne à la joie (Beethoven, 1824), en Sol : les deux phrases ne diffèrent que par leur dernière mesure. */
const JOIE: Melody = [SI, _, SI, _, DO, _, RE, _, RE, _, DO, _, SI, _, LA, _, SOL, _, SOL, _, LA, _, SI, _]
export const HYMNE_JOIE = tab([...JOIE, SI, _, _, LA, LA, _, _, _])
export const HYMNE_JOIE_FIN = tab([...JOIE, LA, _, _, SOL, SOL, _, _, _])
/** À la claire fontaine (traditionnel), le couplet, en Sol. */
export const CLAIRE_FONTAINE = tab([
  SOL, _, SOL, SI, SI, LA, SI, LA,
  SOL, _, SOL, SI, SI, LA, SI, _,
  SI, _, SI, LA, SOL, SI, RE, SI,
  RE, _, RE, SI, SOL, SI, LA, _,
])
/** Drunken Sailor (traditionnel), les quatre premières mesures, en Mi : l'air porte sur les cordes 2, 3 et 4. */
const [MI, FA_D, RE_G] = [n(4, 2), n(4, 4), n(4, 0)]
export const MARIN_AIR = tab([SI, _, SI, SI, SI, _, SI, SI, SI, _, MI, _, SOL, _, SI, _, LA, _, LA, LA, LA, _, LA, LA, LA, _, RE_G, _, FA_D, _, LA, _])

const LAM: Pos[] = [n(5, 0), n(4, 2), n(3, 2), n(2, 1), n(1, 0)]
const DO_ACCORD: Pos[] = [n(5, 3), n(4, 2), n(3, 0), n(2, 1), n(1, 0)]

/** Univers 5, suite : de la musique à trois temps, et lire ce que l'on trouve ailleurs. */
export const CHANSONS: Lesson[] = [
  {
    id: 'enchainer-trois-temps',
    universeId: 'enchainer',
    title: 'Trois temps : Amazing Grace',
    summary: 'Compter par trois, reconnaître une valse et accompagner un chant à trois temps.',
    minutes: 8,
    steps: [
      info(
        'Compter 1, 2, 3',
        [
          'Jusqu’ici, chaque mesure avait quatre temps. Dans une valse, elle en a trois : 1, 2, 3, puis on recommence.',
          'Ce qui change vraiment, c’est le retour du temps fort, celui du 1, que l’on marque un peu plus. À quatre temps, il revient tous les quatre battements ; à trois temps, tous les trois. C’est lui qui donne l’impression de tourner.',
        ],
        { kind: 'strum', pattern: TROIS_TEMPS, chord: 'G' },
      ),
      info(
        'Le même balancement de la main',
        [
          'La main descend toujours sur les temps et remonte entre eux. Pour donner de l’élan, ajoute un coup vers le haut après le 2 et après le 3.',
          'Le 1 reste seul, sans remontée derrière lui : on l’entend mieux, et le tour de la valse reste clair.',
        ],
        { kind: 'strum', pattern: TROIS_TEMPS_BALANCE, chord: 'G' },
      ),
      choice(
        'Tu accompagnes une chanson inconnue avec quatre coups par mesure. Très vite, tes changements d’accords ne tombent plus avec le chant. Que vérifies-tu en premier ?',
        'Tous les combien revient le temps fort',
        [
          ['Si ma guitare est bien accordée', 'Une guitare désaccordée sonne faux dès le premier accord, mais elle ne te décale pas.'],
          ['Si mon tempo est assez rapide', 'À la bonne vitesse, tu serais quand même décalé : ta mesure compte un battement de trop.'],
          ['Si mes accords sonnent assez net', 'Un accord étouffé s’entend, mais il ne déplace pas le moment où tu changes.'],
        ],
        'Si le temps fort revient tous les trois battements, la chanson est à trois temps. Avec quatre coups par mesure, tu prends un battement de retard à chaque mesure.',
        'Qu’est-ce qui peut te décaler un peu plus à chaque mesure, alors que ta main est régulière ?',
      ),
      info(
        'Amazing Grace',
        [
          'Ce chant, écrit au XVIIIe siècle et chanté sur un air américain des années 1830, se joue avec trois accords que tu connais : {c:G}, {c:C} et {c:D}. Chaque case est une mesure de trois temps.',
          'Le chant part avant ta guitare. La syllabe « A- » se chante sur le troisième temps du décompte, et ton premier accord tombe sur « ma ». Beaucoup de chansons commencent ainsi : la voix prend son élan avant le temps fort. Dans une case, les points de suspension veulent dire que la voix tient encore la note d’avant.',
          'La première note est {s4}, la corde 4 à vide. Si elle est trop basse ou trop haute pour toi, chante la même note plus haut ou plus bas.',
        ],
        AMAZING_GRACE,
      ),
      choice(
        'Sur Amazing Grace, chacun de tes accords arrive un temps avant le mot où il devrait tomber, du début à la fin. Que s’est-il passé ?',
        'J’ai gratté dès la syllabe « A- »',
        [
          ['J’ai compté quatre temps par mesure', 'Le décalage grandirait à chaque mesure, au lieu de rester le même.'],
          ['J’ai marqué trop fort le temps 1', 'La force change le relief, pas le moment où l’accord sonne.'],
          ['J’ai choisi un tempo trop lent', 'La voix et la guitare ralentiraient ensemble : elles resteraient calées.'],
        ],
        '« A- » n’est que l’élan, sur le temps 3 du décompte. En grattant là, tu fais commencer ta première mesure un temps trop tôt, et tout le reste suit.',
        'Le décalage est là dès le départ et ne bouge plus. Quel moment du morceau peut le créer ?',
      ),
      practice(
        'Joue la grille à trois temps',
        [
          'Un coup vers le bas par temps, en comptant 1, 2, 3. Marque un peu plus le 1. Chante ou fredonne quand la main tourne toute seule.',
          'L’accord change souvent après une seule mesure : trois temps passent plus vite que quatre. Tes doigts partent juste après le coup du 3.',
        ],
        AMAZING_GRACE,
        120,
      ),
      practice(
        'Ajoute les remontées',
        ['Rejoue la grille avec un coup vers le haut après le 2 et après le 3. Si un changement te bloque, laisse tomber la dernière remontée : elle s’entend peu, et tu gagnes du temps pour poser l’accord.'],
        { ...AMAZING_GRACE, pattern: TROIS_TEMPS_BALANCE },
        120,
      ),
    ],
  },
  {
    id: 'enchainer-tablature',
    universeId: 'enchainer',
    title: 'Lire une tablature',
    summary: 'L’écriture que tu trouveras partout pour jouer une mélodie, note par note.',
    minutes: 8,
    steps: [
      info(
        'Six lignes, des chiffres',
        [
          'Une tablature montre les six cordes couchées. La ligne du haut est la corde 1, la plus fine ; celle du bas est la corde 6. C’est ce que tu vois quand tu te penches sur ta guitare pour regarder tes doigts.',
          'Chaque chiffre est une case, pas un doigt : 2 veut dire « case 2 », et 0 « corde à vide ». On lit de gauche à droite, comme un texte. Elle s’écrit de la même façon pour les droitiers et les gauchers.',
          'Les lettres sont les noms anglais des cordes : E pour {n:4}, A pour {n:9}, D pour {n:2}, G pour {n:7}, B pour {n:11}. Le petit e est la corde fine.',
        ],
        { kind: 'tab', columns: [[SOL], [LA], [SI], [DO], [RE]] },
      ),
      fret(
        'Où poses-tu le doigt pour jouer cette note ?',
        4,
        [{ string: 5, fret: 3 }],
        'Le chiffre est sur la deuxième ligne en partant du bas : la corde 5. Il indique la case 3. C’est la note la plus grave de {c:C}.',
        'La ligne du bas est la corde la plus grave. Compte les lignes à partir d’elle.',
        { kind: 'tab', columns: [[n(5, 3)]] },
      ),
      info(
        'L’un après l’autre, ou ensemble',
        [
          'Des chiffres empilés se jouent d’un seul coup : c’est un accord. Des chiffres qui se suivent se jouent l’un après l’autre. Ici, {c:C} gratté, puis le même accord corde par corde.',
          'Une ligne sans chiffre, ou marquée d’un x, ne se gratte pas. Tu croiseras aussi des lettres et des traits entre les chiffres (h, p, /) : ils disent comment relier deux notes. Au début, joue les deux notes normalement, l’air reste le même.',
        ],
        { kind: 'tab', columns: [DO_ACCORD, [], ...DO_ACCORD.map((p) => [p])] },
      ),
      choice(
        'Quel accord grattes-tu en lisant cette tablature ?',
        '{c:Am}',
        [
          ['{c:E}', 'La forme est la même, décalée d’une corde vers la corde 6 : l’index serait sur la corde 3, et la corde 6 sonnerait.'],
          ['{c:C}', '{c:C} a la case 3 sur la corde 5, et la corde 3 à vide.'],
          ['{c:Dm}', '{c:Dm} ne sonne que sur quatre cordes, avec la case 3 sur la corde 2.'],
        ],
        'De bas en haut : corde 5 à vide, case 2 sur les cordes 4 et 3, case 1 sur la corde 2, corde 1 à vide. C’est {c:Am}. Reconnaître une forme connue évite de lire chaque chiffre.',
        'Traduis chaque chiffre en doigt posé, en partant de la ligne du bas.',
        { kind: 'tab', columns: [LAM] },
      ),
      choice(
        'Tu déchiffres une tablature trouvée en ligne. Les cases sont justes, mais on ne reconnaît pas l’air. Que fais-tu ?',
        'J’écoute le morceau pour trouver les durées',
        [
          ['Je relis la tablature de droite à gauche', 'Elle se lit toujours dans le sens d’un texte, pour tout le monde.'],
          ['Je joue plus vite, l’air finira par ressortir', 'Des durées fausses restent fausses à toute vitesse.'],
          ['Je joue les mêmes cases sur d’autres cordes', 'Tu changerais les notes, alors qu’elles sont déjà bonnes.'],
        ],
        'Une tablature simple dit quelles notes jouer, rarement combien de temps les tenir. Choisis d’abord des airs que tu connais déjà. Ici, l’application écrit les temps au-dessus et te fait entendre la mélodie.',
        'Un air, ce sont des notes et un rythme. Lequel des deux manque ?',
      ),
      practice(
        'L’Hymne à la joie',
        [
          'La première phrase de l’air de Beethoven, sur deux cordes. Écoute-la une fois en suivant les chiffres des yeux, puis joue-la lentement, vers le bas. Une seule note tombe entre deux temps, à la mesure 4 : elle se joue en remontant.',
          'Un doigt par case : l’index pour la case 1, le majeur pour la case 2, l’annulaire pour la case 3. La main n’a pas à se déplacer.',
        ],
        HYMNE_JOIE,
        90,
      ),
      practice(
        'À la claire fontaine',
        [
          'Le couplet de cette chanson traditionnelle. Les notes serrées, entre deux temps, se jouent en remontant : la main descend sur les chiffres du compte et remonte entre eux, comme pour les accords.',
          'Prends les mêmes doigts : le majeur pour la case 2, l’annulaire pour la case 3. Travaille une mesure à la fois, puis relie-les.',
        ],
        CLAIRE_FONTAINE,
        120,
      ),
    ],
  },
]
