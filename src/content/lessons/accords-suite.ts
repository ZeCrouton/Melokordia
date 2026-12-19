import type { Lesson } from '../types'
import { choice, chord, info, match, practice } from './helpers'

/** Univers 3, suite : Do, Sol, Ré, Mi majeur, puis une révision. */
export const ACCORDS_SUITE: Lesson[] = [
  {
    id: 'accords-do',
    universeId: 'accords',
    title: 'L’accord de {c:C}',
    summary: 'Cinq cordes, trois doigts en diagonale.',
    minutes: 5,
    steps: [
      info(
        '{c:C} : cinq cordes',
        [
          '{c:C} est l’un des accords les plus utilisés. On le joue sur 5 cordes, de la corde 5 à la corde 1.',
          'La corde 6 porte une croix : on ne la gratte pas.',
        ],
        { kind: 'chord', chord: 'C' },
      ),
      info('Où poser les doigts', [
        'Annulaire (3) : corde 5, case 3. Majeur (2) : corde 4, case 2. Index (1) : corde 2, case 1.',
        'Les cordes 3 et 1 restent à vide : on les gratte sans doigt dessus.',
      ]),
      info('Les erreurs fréquentes', [
        'Garde tes doigts en petite arche. Si l’index est à plat, il touche la corde 1 ou la corde 3 et les étouffe.',
        'N’oublie pas la croix : si la corde 6 sonne, l’accord sonne faux. Commence ton coup à la corde 5.',
      ]),
      choice(
        'Quelle corde ne gratte-t-on pas pour {c:C} ?',
        'La corde 6',
        [
          ['La corde 1', 'La corde 1 est jouée à vide : il y a un rond, pas une croix.'],
          ['La corde 3', 'La corde 3 est jouée à vide : il y a un rond, pas une croix.'],
          ['La corde 5', 'La corde 5 porte l’annulaire : on la joue.'],
        ],
        'La croix est sur la corde 6 : elle n’appartient pas à cet accord.',
        'Cherche la croix en haut du schéma.',
        { kind: 'chord', chord: 'C' },
      ),
      chord(
        'Place tes doigts pour {c:C}.',
        'C',
        'L’annulaire (3) sur la corde 5, case 3, le majeur (2) sur la corde 4, case 2, et l’index (1) sur la corde 2, case 1.',
        'Trois doigts : un sur la case 1, un sur la case 2, un sur la case 3.',
      ),
      choice(
        'Sur ce schéma, quel doigt est sur la corde 2 ?',
        'Le doigt 1, l’index',
        [
          ['Le doigt 2, le majeur', 'Le majeur est sur la corde 4, pas sur la corde 2.'],
          ['Le doigt 3, l’annulaire', 'L’annulaire est sur la corde 5, tout à gauche.'],
          ['Aucun, la corde 2 est à vide', 'La corde 2 porte l’index, case 1. Ce sont les cordes 3 et 1 qui sont à vide.'],
        ],
        'La corde 2 porte l’index, à la case 1.',
        'Lis le chiffre dans le pion de la corde 2.',
        { kind: 'chord', chord: 'C' },
      ),
      practice(
        'Joue {c:C}',
        [
          'Pose les doigts, puis gratte les cordes une par une, de la 5 à la 1. Chaque note doit sonner net.',
          'Si une corde est étouffée, relève un peu le doigt qui la touche.',
        ],
        { kind: 'chord', chord: 'C' },
        undefined,
      ),
    ],
  },
  {
    id: 'accords-sol',
    universeId: 'accords',
    title: 'L’accord de {c:G}',
    summary: 'Six cordes et un grand écart entre les doigts.',
    minutes: 5,
    steps: [
      info(
        '{c:G} : six cordes',
        [
          'On gratte les 6 cordes pour {c:G}. Les doigts sont éloignés : un sur la corde 6, un sur la corde 5 et un sur la corde 1.',
          'Les cordes 4, 3 et 2 sont jouées à vide.',
        ],
        { kind: 'chord', chord: 'G' },
      ),
      info('Où poser les doigts', [
        'Majeur (2) : corde 6, case 3. Index (1) : corde 5, case 2. Annulaire (3) : corde 1, case 3.',
        'Pose-les dans cet ordre : d’abord le majeur, puis l’index, et le dernier est l’annulaire.',
      ]),
      info('Les erreurs fréquentes', [
        'Ouvre bien la main : l’écart entre le majeur et l’annulaire est grand. Garde le pouce derrière le manche.',
        'Fais attention à ce que l’index ne touche pas la corde 4 : elle doit sonner à vide.',
      ]),
      choice(
        'Combien de cordes grattes-tu pour {c:G} ?',
        'Six cordes',
        [
          ['Cinq cordes', 'Aucune croix n’est dessinée sur le schéma : toutes les cordes sont jouées.'],
          ['Quatre cordes', 'Il n’y a que des ronds et des doigts : on joue les 6 cordes.'],
          ['Trois cordes', 'Les 3 doigts sont sur trois cordes, mais les cordes à vide sonnent aussi.'],
        ],
        'Il n’y a pas de croix : les 6 cordes sont jouées.',
        'Cherche les croix sur le schéma.',
        { kind: 'chord', chord: 'G' },
      ),
      chord(
        'Place tes doigts pour {c:G}.',
        'G',
        'Le majeur (2) sur la corde 6, case 3, l’index (1) sur la corde 5, case 2, et l’annulaire (3) sur la corde 1, case 3.',
        'Deux doigts à la case 3 : un tout en haut du schéma (corde 6) et un tout à l’autre bout (corde 1).',
      ),
      choice(
        'Quel doigt va sur la corde 1 ?',
        'Le doigt 3, case 3',
        [
          ['Le doigt 1, case 2', 'L’index est sur la corde 5, case 2.'],
          ['Le doigt 2, case 3', 'Le majeur est sur la corde 6, case 3.'],
          ['Aucun, la corde 1 est à vide', 'La corde 1 porte un doigt : l’annulaire, case 3.'],
        ],
        'L’annulaire (3) est sur la corde 1, case 3.',
        'Cherche le pion de la dernière colonne, à droite.',
        { kind: 'chord', chord: 'G' },
      ),
      practice(
        'Joue {c:G}',
        [
          'Pose le majeur, l’index, puis l’annulaire. Gratte les 6 cordes une par une.',
          'Les cordes 4, 3 et 2 doivent sonner à vide, sans être touchées par un doigt.',
        ],
        { kind: 'chord', chord: 'G' },
        undefined,
      ),
    ],
  },
  {
    id: 'accords-re',
    universeId: 'accords',
    title: 'L’accord de {c:D}',
    summary: 'Quatre cordes et trois doigts en petit triangle.',
    minutes: 5,
    steps: [
      info(
        '{c:D} : quatre cordes',
        [
          'On joue seulement les 4 cordes les plus fines : 4, 3, 2 et 1. Les cordes 6 et 5 portent une croix.',
          'Les trois doigts forment un petit triangle.',
        ],
        { kind: 'chord', chord: 'D' },
      ),
      info('Où poser les doigts', [
        'Index (1) : corde 3, case 2. Majeur (2) : corde 1, case 2. Annulaire (3) : corde 2, case 3.',
        'La corde 4 est jouée à vide.',
      ]),
      info('Les erreurs fréquentes', [
        'Garde les trois doigts serrés, côte à côte, comme un petit triangle.',
        'Pour ne pas gratter les cordes 6 et 5, commence ton coup de médiator sur la corde 4.',
      ]),
      choice(
        'Par quelle corde commences-tu à gratter {c:D} ?',
        'La corde 4',
        [
          ['La corde 6', 'La corde 6 porte une croix : on ne la gratte pas.'],
          ['La corde 5', 'La corde 5 porte une croix aussi.'],
          ['La corde 1', 'On commence par la plus grave des cordes jouées, pas par la plus aiguë.'],
        ],
        'On joue les cordes 4, 3, 2 et 1 : on commence donc à la corde 4.',
        'Quelle est la première corde sans croix, en partant de la gauche ?',
        { kind: 'chord', chord: 'D' },
      ),
      chord(
        'Place tes doigts pour {c:D}.',
        'D',
        'L’index (1) sur la corde 3, case 2, le majeur (2) sur la corde 1, case 2, et l’annulaire (3) sur la corde 2, case 3.',
        'Deux doigts à la case 2 et un à la case 3, tout à droite du schéma.',
      ),
      choice(
        'Combien de doigts utilises-tu pour {c:D} ?',
        'Trois doigts',
        [
          ['Deux doigts', 'Il y a trois pions colorés sur le schéma.'],
          ['Quatre doigts', 'Le petit doigt (4) n’est pas utilisé.'],
          ['Un seul doigt', 'Un seul doigt ne suffit pas : il y a trois pions.'],
        ],
        'Trois pions, donc trois doigts : 1, 2 et 3.',
        'Compte les pions colorés.',
        { kind: 'chord', chord: 'D' },
      ),
      practice(
        'Joue {c:D}',
        [
          'Pose les trois doigts en triangle. Gratte uniquement les 4 cordes les plus fines.',
          'Si tu entends la corde 6 ou la corde 5, recommence ton coup un peu plus près de la corde 4.',
        ],
        { kind: 'chord', chord: 'D' },
        undefined,
      ),
    ],
  },
  {
    id: 'accords-mi',
    universeId: 'accords',
    title: 'L’accord de {c:E}',
    summary: 'Le cousin de {c:Em} : un seul doigt de plus.',
    minutes: 5,
    steps: [
      info(
        '{c:E} ressemble à {c:Em}',
        [
          'On joue les 6 cordes. Pour {c:E}, on garde les deux mêmes doigts que pour {c:Em}, et on ajoute l’index.',
        ],
        { kind: 'chord', chord: 'E' },
      ),
      info('Où poser les doigts', [
        'Majeur (2) : corde 5, case 2. Annulaire (3) : corde 4, case 2. Index (1) : corde 3, case 1.',
        'Les cordes 6, 2 et 1 sont jouées à vide.',
      ]),
      info('La petite différence', [
        'Entre {c:Em} et {c:E}, un seul doigt change : l’index sur la corde 3. Ce petit changement transforme le son : {c:Em} sonne plus triste, {c:E} plus lumineux.',
        'Joue-les l’un après l’autre pour entendre la différence.',
      ]),
      choice(
        'Que faut-il ajouter à {c:Em} pour obtenir {c:E} ?',
        'L’index, sur la corde 3, case 1',
        [
          ['Le petit doigt, sur la corde 1', 'Le petit doigt n’est pas utilisé dans ces accords.'],
          ['Le majeur, sur la corde 3, case 2', 'Le majeur est déjà sur la corde 5.'],
          ['Rien, on enlève un doigt', 'Il faut ajouter un doigt, pas en enlever.'],
        ],
        'On ajoute l’index sur la corde 3, à la case 1.',
        'Compare les deux schémas : qu’y a-t-il en plus ?',
        { kind: 'chords', chords: ['Em', 'E'] },
      ),
      chord(
        'Place tes doigts pour {c:E}.',
        'E',
        'Le majeur (2) sur la corde 5, case 2, l’annulaire (3) sur la corde 4, case 2, et l’index (1) sur la corde 3, case 1.',
        'Commence par {c:Em} (cordes 5 et 4, case 2) puis ajoute l’index.',
      ),
      practice(
        'Joue {c:Em}, puis {c:E}',
        [
          'Pose {c:Em}, gratte les six cordes. Ajoute l’index sur la corde 3 pour jouer {c:E}, et gratte à nouveau.',
          'Fais l’aller-retour plusieurs fois, lentement : le majeur et l’annulaire ne bougent pas.',
        ],
        { kind: 'chords', chords: ['Em', 'E'] },
        60,
      ),
    ],
  },
  {
    id: 'accords-memo',
    universeId: 'accords',
    title: 'Reconnaître les accords',
    summary: 'Tu retrouves chaque accord à partir de son schéma.',
    minutes: 6,
    steps: [
      info(
        'Tes six accords',
        [
          'Voici les accords que tu connais maintenant. Pour les reconnaître vite, regarde d’abord les croix, puis le nombre de doigts.',
        ],
        { kind: 'chords', chords: ['Em', 'Am', 'C', 'G', 'D', 'E'] },
      ),
      choice(
        'Quel est cet accord ?',
        '{c:G}',
        [
          ['{c:C}', 'Pour {c:C}, la corde 6 porte une croix : ici, elle porte un doigt.'],
          ['{c:D}', '{c:D} se joue sur quatre cordes seulement : ici, il y a six cordes.'],
          ['{c:E}', '{c:E} n’a pas de doigt sur la corde 1 : ici, il y en a un.'],
        ],
        'Un doigt sur la corde 6 et un autre sur la corde 1 : c’est {c:G}.',
        'Regarde les cordes 6 et 1.',
        { kind: 'chord', chord: 'G', hideName: true },
      ),
      choice(
        'Quel est cet accord ?',
        '{c:D}',
        [
          ['{c:G}', '{c:G} se joue sur six cordes : ici, il y a deux croix.'],
          ['{c:Am}', '{c:Am} a une seule croix, sur la corde 6 : ici, il y en a deux.'],
          ['{c:E}', '{c:E} se joue sur six cordes : ici, il y a deux croix.'],
        ],
        'Deux croix et un petit triangle de doigts : c’est {c:D}.',
        'Combien de croix vois-tu ?',
        { kind: 'chord', chord: 'D', hideName: true },
      ),
      choice(
        'Quel est cet accord ?',
        '{c:C}',
        [
          ['{c:Am}', '{c:Am} a l’index case 1 sur la corde 2, mais ses deux autres doigts sont sur les cordes 4 et 3.'],
          ['{c:G}', '{c:G} n’a pas de croix : ici, la corde 6 en porte une.'],
          ['{c:E}', '{c:E} n’a pas de croix : ici, la corde 6 en porte une.'],
        ],
        'Une croix sur la corde 6 et une diagonale de trois doigts : c’est {c:C}.',
        'Les doigts descendent en diagonale depuis la corde 5.',
        { kind: 'chord', chord: 'C', hideName: true },
      ),
      choice(
        'Quel est cet accord ?',
        '{c:Em}',
        [
          ['{c:E}', '{c:E} a un doigt de plus : l’index sur la corde 3.'],
          ['{c:Am}', '{c:Am} a une croix sur la corde 6 et trois doigts.'],
          ['{c:D}', '{c:D} a deux croix.'],
        ],
        'Seulement deux doigts, et aucune croix : c’est {c:Em}.',
        'C’est l’accord le plus simple.',
        { kind: 'chord', chord: 'Em', hideName: true },
      ),
      match(
        'Relie chaque accord à son nombre de cordes jouées.',
        [
          ['{c:D}', '4 cordes'],
          ['{c:C}', '5 cordes'],
          ['{c:G}', '6 cordes, 3 doigts éloignés'],
          ['{c:Em}', '6 cordes, 2 doigts'],
        ],
        '{c:D} : 4 cordes. {c:C} : 5 cordes. {c:G} et {c:Em} : 6 cordes, mais {c:Em} n’a que 2 doigts.',
        'Cherche les croix sur chaque schéma.',
      ),
      practice(
        'Révise les six accords',
        [
          'Joue chaque accord l’un après l’autre : {c:Em}, {c:Am}, {c:C}, {c:G}, {c:D}, {c:E}. Prends ton temps à chaque changement.',
          'Si l’un d’eux te résiste, reviens à sa leçon et recommence.',
        ],
        { kind: 'chords', chords: ['Em', 'Am', 'C', 'G', 'D', 'E'] },
        90,
      ),
    ],
  },
]
