import type { Lesson } from '../types'
import { choice, chord, info, practice } from './helpers'

/** Univers 6 : pour aller plus loin. Cet univers pourra être enrichi plus tard. */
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
          'Pose {c:Em}. Joue la corde 6, puis la corde 3, puis la corde 2, puis la corde 1, calmement, l’une après l’autre.',
          'Laisse les notes résonner ensemble : n’étouffe pas la corde précédente.',
        ],
        { kind: 'chord', chord: 'Em' },
      ),
      choice(
        'Pour que ton arpège sonne comme une cascade, que fais-tu des notes déjà jouées ?',
        'Je les laisse résonner pendant que je joue les suivantes',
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
        { kind: 'chord', chord: 'Em' },
        60,
      ),
    ],
  },
  {
    id: 'progresser-barres',
    universeId: 'progresser',
    title: 'Les accords barrés',
    summary: 'Un doigt sur toutes les cordes : le premier pas.',
    minutes: 5,
    steps: [
      info('Un doigt pour toutes les cordes', [
        'Pour un accord barré, l’index se pose en travers de toutes les cordes, dans la même case, sur son côté (le bord du côté du pouce).',
        'Ce doigt joue le rôle de la grosse barre du haut : il permet de jouer la même forme d’accord ailleurs sur le manche.',
      ]),
      info(
        'Un premier barré, en case 1',
        [
          'Index sur les 6 cordes, case 1. Majeur : corde 3, case 2. Annulaire : corde 5, case 3. Petit doigt : corde 4, case 3.',
          'C’est la forme de {c:E}, décalée d’une case vers la caisse : l’accord obtenu est un demi-ton plus haut.',
        ],
        {
          kind: 'fretboard',
          frets: 4,
          marks: [
            { string: 6, fret: 1, finger: 1 },
            { string: 5, fret: 3, finger: 3 },
            { string: 4, fret: 3, finger: 4 },
            { string: 3, fret: 2, finger: 2 },
            { string: 2, fret: 1, finger: 1 },
            { string: 1, fret: 1, finger: 1 },
          ],
        },
      ),
      info('Difficile, et c’est normal', [
        'Les barrés demandent de la force et de la patience. Beaucoup de débutants y arrivent après plusieurs semaines, parfois plusieurs mois : ne te décourage pas.',
        'Ne cherche pas à écraser les cordes : si ta main tremble ou si ton avant-bras chauffe, arrête et reprends plus tard.',
        'Appuie avec le côté de l’index, la partie osseuse et plus ferme, pas avec le plat charnu, et rapproche ton coude du corps pour aider le poids du bras. Tu peux y revenir plus tard.',
      ]),
      choice(
        'Dans ton barré, certaines cordes grésillent. Que fais-tu ?',
        'J’appuie avec le côté de l’index, tout près de la barre',
        [
          ['Je gratte plus fort', 'Le grésillement vient de l’appui, pas du coup de médiator.'],
          ['Je relâche l’index', 'Moins d’appui, plus de grésillement.'],
          ['J’appuie avec le plat de l’index', 'Le plat de l’index est mou : le côté, plus dur, appuie mieux sur les cordes.'],
        ],
        'Le côté de l’index, plus dur, appuie plus efficacement, surtout tout près de la barre.',
        'Relis l’étape « Difficile, et c’est normal ».',
      ),
      practice(
        'Teste ton index',
        [
          'Pose ton index en travers des 6 cordes, sur son côté, case 1, près de la barre. Gratte les cordes une par une : lesquelles sonnent mal ?',
          'Penche légèrement l’index sur le côté, et appuie un peu plus fort là où ça grésille. Fais des pauses.',
        ],
        {
          kind: 'fretboard',
          frets: 4,
          marks: [
            { string: 6, fret: 1, finger: 1 },
            { string: 5, fret: 1, finger: 1 },
            { string: 4, fret: 1, finger: 1 },
            { string: 3, fret: 1, finger: 1 },
            { string: 2, fret: 1, finger: 1 },
            { string: 1, fret: 1, finger: 1 },
          ],
        },
        undefined,
      ),
    ],
  },
  {
    id: 'progresser-nouveaux',
    universeId: 'progresser',
    title: 'Deux nouveaux accords : {c:A} et {c:Dm}',
    summary: 'Tu élargis ton vocabulaire d’accords.',
    minutes: 6,
    steps: [
      info(
        '{c:A} : trois doigts alignés',
        [
          'Index (1) : corde 4, case 2. Majeur (2) : corde 3, case 2. Annulaire (3) : corde 2, case 2.',
          'La corde 5 est à vide, et la corde 6 porte une croix : la note grave de {c:A} est {s5}, celle qui donne son nom à l’accord. Les trois doigts sont alignés sur la même case.',
        ],
        { kind: 'chord', chord: 'A' },
      ),
      info(
        '{c:Dm} : quatre cordes',
        [
          'Index (1) : corde 1, case 1. Majeur (2) : corde 3, case 2. Annulaire (3) : corde 2, case 3.',
          'On joue les cordes 4, 3, 2 et 1, comme {c:D}. Les cordes 6 et 5 portent une croix.',
        ],
        { kind: 'chord', chord: 'Dm' },
      ),
      chord(
        'Place tes doigts pour {c:A}.',
        'A',
        'Index sur la corde 4, majeur sur la corde 3 et annulaire sur la corde 2, tous à la case 2.',
        'Trois doigts serrés côte à côte, tous sur la case 2.',
      ),
      chord(
        'Place tes doigts pour {c:Dm}.',
        'Dm',
        'L’index (1) sur la corde 1, case 1, le majeur (2) sur la corde 3, case 2 et l’annulaire (3) sur la corde 2, case 3.',
        'Un doigt par case : 1, 2 et 3.',
      ),
      info('Et maintenant ?', [
        'Tu connais maintenant huit accords, plusieurs rythmiques et une grille complète. Pour continuer : rejoue les leçons, invente tes propres grilles avec les accords que tu connais, et garde la main qui balance.',
      ]),
      practice(
        'Joue {c:A}, puis {c:D}',
        [
          'Joue {c:A} pendant une mesure, puis {c:D} pendant une mesure, plusieurs fois, avec un coup vers le bas par temps.',
          'Reste détendu : c’est la régularité qui compte.',
        ],
        { kind: 'chords', chords: ['A', 'D'] },
        90,
      ),
    ],
  },
]
