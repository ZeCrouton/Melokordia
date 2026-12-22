import type { Lesson } from '../types'
import { choice, chord, info, practice } from './helpers'
import { DEUX_COUPS, TEMPS, UN_COUP } from './rythme'

/** Univers 3, suite : Do, Sol, Ré, Mi majeur, puis une révision. */
export const ACCORDS_SUITE: Lesson[] = [
  {
    id: 'accords-do',
    universeId: 'accords',
    title: 'L’accord de {c:C}',
    summary: 'Cinq cordes, trois doigts en diagonale.',
    minutes: 7,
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
      ], { kind: 'chord', chord: 'C' }),
      info('Les erreurs fréquentes', [
        'Garde tes doigts en petite arche. Si l’index est à plat, il touche la corde 1 ou la corde 3 et les étouffe.',
        'N’oublie pas la croix : le socle de {c:C} est la note de la corde 5, case 3, qui donne son nom à l’accord. Si la corde 6 sonne, une autre note passe à la basse et {c:C} perd sa fondamentale en bas. Commence ton geste à la corde 5.',
      ], { kind: 'chord', chord: 'C' }),
      chord(
        'Place tes doigts pour {c:C}.',
        'C',
        'L’annulaire (3) sur la corde 5, case 3, le majeur (2) sur la corde 4, case 2, et l’index (1) sur la corde 2, case 1.',
        'Trois doigts : un sur la case 1, un sur la case 2, un sur la case 3.',
      ),
      practice(
        'Joue {c:C}',
        [
          'Pose les doigts, puis gratte les cordes une par une, de la 5 à la 1. Chaque note doit sonner net.',
          'Si une corde est étouffée, arrondis le doigt qui appuie : appuie avec la pointe, et vérifie qu’il ne touche pas la corde voisine.',
        ],
        { kind: 'chord', chord: 'C' },
        undefined,
      ),
      practice(
        '{c:C} et {c:Am}, en musique',
        [
          'Joue la grille : un coup sur le 1 de chaque mesure, et deux mesures par accord. La deuxième te laisse le temps de vérifier tes doigts.',
          'De {c:C} à {c:Am}, l’index et le majeur ne bougent pas. Seul l’annulaire voyage, de la corde 5 à la corde 3 : garde les deux autres posés, ils te servent de repère.',
        ],
        { kind: 'grille', chords: ['C', 'C', 'Am', 'Am'], pattern: UN_COUP },
        90,
      ),
    ],
  },
  {
    id: 'accords-sol',
    universeId: 'accords',
    title: 'L’accord de {c:G}',
    summary: 'Six cordes et un grand écart entre les doigts.',
    minutes: 7,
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
        'Pose d’abord le majeur et l’index, côte à côte sur les cordes 6 et 5, puis l’annulaire sur la corde 1 : les deux doigts les plus proches te servent de repère pour placer le troisième.',
      ], { kind: 'chord', chord: 'G' }),
      info('Les erreurs fréquentes', [
        'Ouvre bien la main : l’écart entre le majeur et l’annulaire est grand. Garde le pouce derrière le manche.',
        'Fais attention à ce que l’index ne touche pas la corde 4 : elle doit sonner à vide.',
      ], { kind: 'chord', chord: 'G' }),
      chord(
        'Place tes doigts pour {c:G}.',
        'G',
        'Le majeur (2) sur la corde 6, case 3, l’index (1) sur la corde 5, case 2, et l’annulaire (3) sur la corde 1, case 3.',
        'Deux doigts à la case 3 : un tout à gauche du schéma (corde 6) et un tout à droite (corde 1).',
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
      practice(
        '{c:G}, {c:Em}, {c:C} et retour',
        [
          'Joue la grille avec deux coups par mesure, sur le 1 et le 3. Chaque accord dure deux mesures : si tu es en retard, laisse passer un coup et reprends au suivant.',
          'Pendant le 4, tes doigts se lèvent déjà. Prépare d’abord ceux qui appuient sur les cordes graves : ce sont elles que le médiator touche en premier.',
          'Écoute la fin : en revenant sur {c:G}, la suite semble arrivée. C’est l’accord de repos de cette grille.',
        ],
        { kind: 'grille', chords: ['G', 'G', 'Em', 'Em', 'C', 'C', 'G', 'G'], pattern: DEUX_COUPS },
        90,
      ),
    ],
  },
  {
    id: 'accords-re',
    universeId: 'accords',
    title: 'L’accord de {c:D}',
    summary: 'Quatre cordes et trois doigts en petit triangle.',
    minutes: 7,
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
      ], { kind: 'chord', chord: 'D' }),
      info('Les erreurs fréquentes', [
        'Garde les trois doigts serrés, côte à côte, comme un petit triangle.',
        'Pour ne pas gratter les cordes 6 et 5, commence ton coup de médiator sur la corde 4.',
      ], { kind: 'chord', chord: 'D' }),
      choice(
        'Tu grattes {c:D} depuis la corde 6 et l’accord sonne brouillé. Pourquoi ?',
        'La corde 6 joue une note étrangère à l’accord, et la corde 5 déplace la basse : il faut commencer à la corde 4',
        [
          ['Tes doigts sont trop près de la barre', 'Ce n’est pas la cause : le problème vient des cordes que tu grattes.'],
          ['Il faut gratter plus doucement', 'La force n’y change rien : la corde 6 ({s6}) est étrangère à l’accord, et la corde 5 ({s5}) met à la basse une autre note que {c:D}.'],
          ['{c:D} se joue avec toutes les cordes', 'Sur le schéma, les cordes 6 et 5 portent une croix : on ne les gratte pas.'],
        ],
        '{c:D} se joue sur quatre cordes, de la 4 à la 1, pour que la note la plus grave soit celle qui donne son nom à l’accord. Les cordes 6 et 5, marquées d’une croix, ne se grattent pas.',
        'Regarde les croix sur le schéma.',
        { kind: 'chord', chord: 'D' },
      ),
      chord(
        'Place tes doigts pour {c:D}.',
        'D',
        'L’index (1) sur la corde 3, case 2, le majeur (2) sur la corde 1, case 2, et l’annulaire (3) sur la corde 2, case 3.',
        'Deux doigts à la case 2 et un à la case 3, tout à droite du schéma.',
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
      practice(
        '{c:G}, {c:C}, {c:D} et retour',
        [
          'Joue la grille avec deux coups par mesure, sur le 1 et le 3. De très nombreuses chansons tiennent sur ces trois accords.',
          'Ta corde de départ change à chaque fois : la 6 pour {c:G}, la 5 pour {c:C}, la 4 pour {c:D}. Regarde-la avant de gratter.',
          'Écoute {c:D} : il laisse une attente, et le retour à {c:G} y répond. Cette attente est ce qui donne envie d’entendre la suite.',
        ],
        { kind: 'grille', chords: ['G', 'G', 'C', 'C', 'D', 'D', 'G', 'G'], pattern: DEUX_COUPS },
        90,
      ),
    ],
  },
  {
    id: 'accords-mi',
    universeId: 'accords',
    title: 'L’accord de {c:E}',
    summary: 'Le cousin de {c:Em} : un seul doigt de plus.',
    minutes: 7,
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
      ], { kind: 'chord', chord: 'E' }),
      info('La petite différence', [
        'Entre {c:Em} et {c:E}, un seul doigt change : l’index sur la corde 3. Ce petit changement transforme le son : la note de la corde 3 monte d’un demi-ton. C’est elle qui décide si l’accord est mineur ({c:Em}, plus sombre) ou majeur ({c:E}, plus lumineux).',
        'Joue-les l’un après l’autre pour entendre la différence.',
      ], { kind: 'chords', chords: ['Em', 'E'] }),
      choice(
        'Tu veux jouer {c:E}, mais tu entends {c:Em}. Que vérifies-tu ?',
        'L’index, sur la corde 3, case 1',
        [
          ['Le majeur, sur la corde 5, case 2', 'Il est au même endroit dans les deux accords : il ne peut pas transformer l’un en l’autre.'],
          ['L’annulaire, sur la corde 4, case 2', 'Lui aussi garde sa place dans les deux accords.'],
          ['La corde 6, qu’il ne fallait pas gratter', 'Les deux accords se jouent sur les six cordes.'],
        ],
        'Sans l’index, la corde 3 sonne à vide, un demi-ton plus bas : l’accord redevient mineur. C’est la seule note qui change entre les deux.',
        'Quelle note décide si l’accord est majeur ou mineur ?',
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
      practice(
        '{c:Am} et {c:E}, en musique',
        [
          'Joue la grille avec un coup par battement. Si le changement est serré, laisse tomber le coup du 4 : il vaut mieux arriver à l’heure sur le 1.',
          'De {c:Am} à {c:E}, tes trois doigts gardent la même forme et se décalent ensemble d’une corde vers les graves. Déplace la main en bloc, sans défaire la forme.',
          'Écoute : {c:E} crée une attente, et {c:Am} la résout.',
        ],
        { kind: 'grille', chords: ['Am', 'Am', 'E', 'E'], pattern: TEMPS },
        90,
      ),
    ],
  },
  {
    // Identifiant conservé : il est enregistré dans les sauvegardes de ceux qui ont déjà fait cette leçon.
    id: 'progresser-nouveaux',
    universeId: 'accords',
    title: 'Les accords de {c:A} et {c:Dm}',
    summary: 'Deux accords proches de {c:Am} et de {c:D}, que tu connais déjà.',
    minutes: 8,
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
      info(
        'Une seule note change',
        [
          'Entre {c:D} et {c:Dm}, la note de la corde 1 descend d’une case. Cette note décide si l’accord est majeur ou mineur, comme l’index entre {c:E} et {c:Em}.',
          'C’est pareil entre {c:A} et {c:Am} : cette fois, la note qui descend est sur la corde 2, de la case 2 à la case 1.',
        ],
        { kind: 'chords', chords: ['D', 'Dm'] },
      ),
      practice(
        'Joue {c:A}, {c:D} et {c:Dm}',
        [
          'Pose {c:A}, gratte quatre fois vers le bas à partir de la corde 5. Change pour {c:D}, puis pour {c:Dm}, et gratte quatre fois à partir de la corde 4.',
          'Prends le temps de poser chaque accord : ici, on cherche des notes nettes, pas la vitesse.',
        ],
        { kind: 'chords', chords: ['A', 'D', 'Dm'] },
        90,
      ),
      practice(
        '{c:Dm} et {c:A}, en musique',
        [
          'Joue la grille avec un coup par battement, à partir de la corde 4 pour {c:Dm} et de la corde 5 pour {c:A}.',
          'Le majeur garde sa place, corde 3, case 2 : laisse-le posé, et les deux autres doigts se placent autour de lui.',
          'Écoute : {c:A} crée une attente, et {c:Dm} la résout.',
        ],
        { kind: 'grille', chords: ['Dm', 'Dm', 'A', 'A'], pattern: TEMPS },
        90,
      ),
    ],
  },
  {
    id: 'accords-memo',
    universeId: 'accords',
    title: 'Reconnaître les accords',
    summary: 'Tu retrouves chaque accord à partir de son schéma.',
    minutes: 8,
    steps: [
      info(
        'Tes huit accords',
        [
          'Voici les accords que tu connais maintenant. Pour les reconnaître vite, regarde d’abord les croix, puis le nombre de doigts.',
        ],
        { kind: 'chords', chords: ['Em', 'Am', 'C', 'G', 'D', 'E', 'A', 'Dm'] },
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
      choice(
        'Quel est cet accord ?',
        '{c:Dm}',
        [
          ['{c:D}', 'Pour {c:D}, le doigt de la corde 1 est à la case 2 : ici, il est à la case 1.'],
          ['{c:Am}', '{c:Am} a une seule croix : ici, il y en a deux.'],
          ['{c:C}', '{c:C} a une seule croix : ici, il y en a deux.'],
        ],
        'Deux croix, et un doigt dans chacune des cases 1, 2 et 3 : c’est {c:Dm}.',
        'Compte les croix, puis regarde la case du doigt posé sur la corde 1.',
        { kind: 'chord', chord: 'Dm', hideName: true },
      ),
      choice(
        'Quel est cet accord ?',
        '{c:A}',
        [
          ['{c:Am}', '{c:Am} a un doigt à la case 1 : ici, les trois doigts sont à la case 2.'],
          ['{c:E}', '{c:E} n’a pas de croix : ici, la corde 6 en porte une.'],
          ['{c:D}', '{c:D} a deux croix : ici, il n’y en a qu’une.'],
        ],
        'Une croix sur la corde 6 et trois doigts alignés à la case 2 : c’est {c:A}.',
        'Les trois doigts sont-ils dans la même case ?',
        { kind: 'chord', chord: 'A', hideName: true },
      ),
      choice(
        'Une chanson demande de gratter fort, les six cordes d’un coup. Quel accord le permet sans corde à éviter ?',
        '{c:G}',
        [
          ['{c:C}', 'Pour {c:C}, la corde 6 est à éviter : le geste commence à la corde 5.'],
          ['{c:D}', 'Pour {c:D}, les cordes 6 et 5 sont à éviter : le geste commence à la corde 4.'],
          ['{c:Am}', 'Pour {c:Am}, la corde 6 est à éviter : le geste commence à la corde 5.'],
        ],
        '{c:G}, {c:Em} et {c:E} se jouent sur les six cordes. Pour les autres, le geste doit viser la bonne corde de départ, sinon une note étrangère ou une mauvaise basse s’entend.',
        'Pour chaque accord, par quelle corde commence ton geste ?',
      ),
      practice(
        'Révise les huit accords',
        [
          'Joue chaque accord l’un après l’autre : {c:Em}, {c:Am}, {c:C}, {c:G}, {c:D}, {c:E}, {c:A}, {c:Dm}. Prends ton temps à chaque changement.',
          'Si l’un d’eux te résiste, reviens à sa leçon et recommence.',
        ],
        { kind: 'chords', chords: ['Em', 'Am', 'C', 'G', 'D', 'E', 'A', 'Dm'] },
        90,
      ),
      practice(
        'Quatre accords, une vraie grille',
        [
          'Joue la grille {c:Am}, {c:Dm}, {c:G}, {c:C} : cette fois, un accord par mesure et un seul coup, sur le 1. Tu as trois battements pour préparer l’accord suivant.',
          'Regarde la case d’après pendant que l’accord sonne : lire un peu en avance laisse à tes doigts le temps de partir.',
        ],
        { kind: 'grille', chords: ['Am', 'Dm', 'G', 'C'], pattern: UN_COUP },
        90,
      ),
    ],
  },
]
