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
        'N’oublie pas la croix : le socle de {c:C} est la note de la corde 5, case 3, qui donne son nom à l’accord. Si la corde 6 sonne, une note encore plus grave prend sa place et l’accord devient moins clair. Commence ton geste à la corde 5.',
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
        'Tu grattes {c:D} depuis la corde 6 et l’accord sonne brouillé. Que corriges-tu ?',
        'Je commence mon geste à la corde 4',
        [
          ['J’éloigne mes doigts de la frette', 'Loin de la frette, les cordes grésilleraient en plus. Le problème vient de celles que tu grattes.'],
          ['Je gratte les six cordes plus doucement', 'La force n’y change rien : la corde 6 ({s6}) est étrangère à l’accord, et la corde 5 ({s5}) sonne plus grave que {n:2}, qui doit rester la note la plus grave.'],
          ['J’ajoute un doigt sur la corde 6', '{c:D} ne pose aucun doigt sur les cordes 6 et 5 : elles portent une croix, on ne les gratte pas.'],
        ],
        '{c:D} se joue sur quatre cordes, de la 4 à la 1. La corde 6 y ajoute une note étrangère, et la corde 5 sonne plus grave que la note qui donne son nom à l’accord.',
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
          'De {c:Am} à {c:E}, tes trois doigts gardent la même forme et se décalent ensemble d’une corde vers la corde 6. Déplace toute la main d’un seul coup, sans changer la position des doigts entre eux.',
          'Écoute : {c:E} donne envie d’entendre la suite, et {c:Am} donne l’impression d’arriver.',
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
          'Écoute : {c:A} donne envie d’entendre la suite, et {c:Dm} donne l’impression d’arriver.',
        ],
        { kind: 'grille', chords: ['Dm', 'Dm', 'A', 'A'], pattern: TEMPS },
        90,
      ),
    ],
  },
  {
    id: 'accords-memo',
    universeId: 'accords',
    title: 'Tes accords de mémoire',
    summary: 'Retrouver chaque forme sans schéma, et savoir d’où vient une corde qui sonne mal.',
    minutes: 8,
    steps: [
      info(
        'Tes huit accords',
        [
          'Voici les accords que tu connais maintenant. Regarde-les une dernière fois : quelles cordes ne se grattent pas, et quel doigt se pose en premier.',
          'La suite se fait sans schéma : chercher dans sa mémoire la renforce davantage que relire. En jouant, tu n’auras pas le temps de regarder un dessin.',
        ],
        { kind: 'chords', chords: ['Em', 'Am', 'C', 'G', 'D', 'E', 'A', 'Dm'] },
      ),
      chord(
        'Place tes doigts pour {c:C}, de mémoire.',
        'C',
        'L’annulaire (3) sur la corde 5, case 3, le majeur (2) sur la corde 4, case 2, et l’index (1) sur la corde 2, case 1.',
        'Une diagonale de trois doigts, qui part de la corde 5.',
      ),
      choice(
        'Tu joues {c:Am} et seule la corde 4 grésille. Quel doigt corriges-tu ?',
        'Le majeur',
        [
          ['L’index', 'L’index appuie sur la corde 2, case 1.'],
          ['L’annulaire', 'L’annulaire appuie sur la corde 3, case 2.'],
          ['L’auriculaire', 'L’auriculaire n’est pas posé dans {c:Am}.'],
        ],
        'Dans {c:Am}, c’est le majeur qui appuie sur la corde 4, case 2. Rapproche-le de la frette : savoir quel doigt tient quelle corde évite de tout reposer pour une seule note.',
        'Refais la forme dans le vide : quel doigt vient sur la corde 4 ?',
      ),
      chord(
        'Place tes doigts pour {c:G}, de mémoire.',
        'G',
        'Le majeur (2) sur la corde 6, case 3, l’index (1) sur la corde 5, case 2, et l’annulaire (3) sur la corde 1, case 3.',
        'Deux doigts côte à côte sur les cordes graves, un seul sur la plus fine.',
      ),
      choice(
        'Tu joues {c:G}, et la corde 4 est étouffée alors qu’aucun doigt n’y appuie. Lequel la touche probablement ?',
        'L’index, posé trop à plat',
        [
          ['Le majeur, posé trop à plat', 'Le majeur est sur la corde 6 : la corde 5 le sépare de la corde 4.'],
          ['L’annulaire, posé trop à plat', 'L’annulaire est tout au bout, sur la corde 1 : il peut gêner la corde 2, pas la corde 4.'],
          ['Le pouce, trop enroulé', 'Le pouce arrive du côté de la corde 6 : c’est elle qu’il étoufferait en premier.'],
        ],
        'L’index appuie sur la corde 5, juste à côté de la corde 4. S’il se couche, il la touche et l’empêche de vibrer. Redresse-le pour appuyer avec la pointe.',
        'Quel doigt est posé sur la corde voisine ?',
      ),
      choice(
        'Tu passes de {c:C} à {c:Am}. Quels doigts laisses-tu posés ?',
        'L’index et le majeur',
        [
          ['Le majeur et l’annulaire', 'L’annulaire quitte la corde 5, case 3, pour la corde 3, case 2.'],
          ['L’index et l’annulaire', 'L’annulaire quitte la corde 5, case 3, pour la corde 3, case 2.'],
          ['Aucun, ils bougent tous', 'Deux doigts appuient exactement au même endroit dans les deux accords.'],
        ],
        'L’index reste sur la corde 2, case 1, et le majeur sur la corde 4, case 2. Seul l’annulaire se déplace : moins de doigts à bouger, c’est un changement plus rapide.',
        'Pose {c:C} dans ta tête, puis {c:Am} : quelles cases ont-ils en commun ?',
      ),
      chord(
        'Place tes doigts pour {c:Dm}, de mémoire.',
        'Dm',
        'L’index (1) sur la corde 1, case 1, le majeur (2) sur la corde 3, case 2, et l’annulaire (3) sur la corde 2, case 3.',
        'Comme {c:D}, mais la note de la corde 1 descend d’une case.',
      ),
      choice(
        'Une chanson demande de gratter fort, les six cordes d’un coup. Quel accord le permet sans corde à éviter ?',
        '{c:G}',
        [
          ['{c:C}', 'Pour {c:C}, la corde 6 est à éviter : le geste commence à la corde 5.'],
          ['{c:D}', 'Pour {c:D}, les cordes 6 et 5 sont à éviter : le geste commence à la corde 4.'],
          ['{c:Am}', 'Pour {c:Am}, la corde 6 est à éviter : le geste commence à la corde 5.'],
        ],
        '{c:G}, {c:Em} et {c:E} se jouent sur les six cordes. Pour les autres, le geste doit viser la bonne corde de départ, sinon on entend une note qui n’a rien à faire dans l’accord.',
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
