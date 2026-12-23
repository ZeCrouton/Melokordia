import type { Lesson } from '../types'
import type { StringNo } from '../../engine/fretboard'
import type { Illustration } from '../types'
import { JOUER_AUX_DOIGTS, MAJEUR_MINEUR } from './approfondir'
import { choice, info, practice } from './helpers'

/** L'index couché sur les six cordes en case 5, là où la corde s'enfonce le plus facilement. */
const BARRE_5: Illustration = { kind: 'fretboard', first: 4, frets: 7, marks: ([6, 5, 4, 3, 2, 1] as StringNo[]).map((string) => ({ string, fret: 5, finger: 1 })) }

/** Univers 6 : pour aller plus loin. La suite est dans perfectionnement.ts. */
export const PROGRESSER: Lesson[] = [
  {
    id: 'progresser-arpeges',
    universeId: 'progresser',
    title: 'Les arpèges',
    summary: 'Jouer les cordes une par une, comme une petite cascade.',
    minutes: 5,
    steps: [
      info('Une corde après l’autre', [
        'Un arpège, c’est jouer les notes d’un accord une par une, au lieu de toutes ensemble. Ce sont les mêmes notes ; seul le moment où elles sont jouées change. Le son est plus doux, comme une petite cascade.',
        'Les doigts de la main qui appuie ne changent pas : c’est seulement la façon de gratter qui change.',
      ]),
      info(
        'Un exemple sur {c:Em}',
        [
          'Pose {c:Em}. Joue la corde 6, puis la corde 3, puis la corde 2, puis la corde 1, calmement, l’une après l’autre. Sur le schéma, chaque case donne le numéro de la corde à jouer.',
          'Laisse les notes résonner ensemble : n’étouffe pas la corde précédente.',
        ],
        { kind: 'grille', chords: ['Em'], pattern: ['6', '-', '3', '-', '2', '-', '1', '-'] },
      ),
      choice(
        'Pour que ton arpège sonne comme une cascade, que fais-tu des notes déjà jouées ?',
        'Je les laisse résonner',
        [
          ['Je les étouffe avant la suivante', 'Sans résonance, les notes sonnent sèches et séparées.'],
          ['Je change d’accord entre chaque note', 'Tout l’arpège se joue sur le même accord.'],
          ['Je joue chaque note plus fort que la précédente', 'Le volume n’y change rien : c’est la résonance qui fait la cascade.'],
        ],
        'Les doigts restent posés : les notes résonnent ensemble, comme une harpe.',
        'Garde les doigts de la main qui appuie posés.',
      ),
      practice(
        'Arpège sur {c:Em}',
        [
          'Pose {c:Em}. Avec le médiator, joue les cordes 6, 3, 2, puis 3 : une note à chaque temps, en comptant 1, 2, 3, 4. Recommence en boucle, sans te presser.',
          'Garde les doigts posés pour que les notes résonnent ensemble.',
        ],
        { kind: 'grille', chords: ['Em'], pattern: ['6', '-', '3', '-', '2', '-', '3', '-'] },
        60,
      ),
    ],
  },
  JOUER_AUX_DOIGTS,
  {
    id: 'progresser-barres',
    universeId: 'progresser',
    title: 'Les accords barrés',
    summary: 'Un doigt sur toutes les cordes : le premier pas.',
    minutes: 5,
    steps: [
      info('Un doigt pour toutes les cordes', [
        'Pour un accord barré, l’index se pose en travers de toutes les cordes, dans la même case, sur son côté (le bord du côté du pouce).',
        'Ce doigt remplace la grosse barre du haut du manche. Tu peux alors jouer la même forme d’accord plus loin sur le manche, et obtenir d’autres accords.',
      ], BARRE_5),
      info(
        'Le but : {c:F} barré, en case 1',
        [
          'Index sur les 6 cordes, case 1. Majeur : corde 3, case 2. Annulaire : corde 5, case 3. Petit doigt : corde 4, case 3.',
          'C’est la forme de {c:E}, décalée d’une case vers la caisse : chaque note monte d’un demi-ton, et l’accord obtenu est {c:F}.',
          'C’est l’accord barré le plus demandé, et l’un des plus durs. Tu t’entraîneras d’abord en case 5, où les cordes résistent moins.',
        ],
        { kind: 'chord', chord: 'F' },
      ),
      info('Difficile, et c’est normal', [
        'Les barrés demandent de la force et de la patience. Beaucoup de débutants y arrivent après plusieurs semaines, parfois plusieurs mois : ne te décourage pas.',
        'Ne cherche pas à écraser les cordes : si ta main tremble ou si ton avant-bras chauffe, arrête et reprends plus tard.',
        'Appuie avec le côté de l’index, la partie osseuse et plus ferme, pas avec le plat charnu, et rapproche ton coude du corps pour aider le poids du bras. Tu peux y revenir plus tard.',
      ]),
      choice(
        'Dans ton barré, certaines cordes grésillent. Que fais-tu ?',
        'J’appuie avec le côté de l’index',
        [
          ['Je gratte plus fort', 'Le grésillement vient de l’appui, pas du coup de médiator.'],
          ['Je relâche un peu l’index', 'Moins d’appui, plus de grésillement.'],
          ['J’appuie avec le plat de l’index', 'Le plat de l’index est mou : le côté, plus dur, appuie mieux sur les cordes.'],
        ],
        'Le côté de l’index, plus dur, appuie plus efficacement, surtout tout près de la frette.',
        'Une corde grésille quand l’appui est trop mou. Quelle partie de ton index est la plus ferme ?',
      ),
      practice(
        'Teste ton index',
        [
          'Pose ton index en travers des 6 cordes, sur son côté, case 5, près de la frette. Gratte les cordes une par une : lesquelles sonnent mal ?',
          'On commence en case 5 parce que la corde y est plus facile à enfoncer qu’en case 1, tout près de la grosse barre du haut. Quand ce sera net, rapproche-toi de la tête, une case à la fois.',
          'Penche légèrement l’index sur le côté, et appuie un peu plus fort là où ça grésille. Fais des pauses.',
        ],
        BARRE_5,
        undefined,
      ),
    ],
  },
  MAJEUR_MINEUR,
]
