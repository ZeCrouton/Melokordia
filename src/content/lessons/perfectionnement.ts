import type { Pos, StringNo } from '../../engine/fretboard'
import type { Illustration, Lesson, Melody, Strum, Stroke } from '../types'
import { SEPTIEMES, SI_MINEUR } from './approfondir'
import { choice, chord, fret, info, practice, strum } from './helpers'

const TEMPS: Strum[] = ['D', '-', 'D', '-', 'D', '-', 'D', '-']
const POP_FOLK: Strum[] = ['D', '-', 'D', 'U', '-', 'U', 'D', 'U']
export const CONTRETEMPS: Strum[] = ['-', 'U', '-', 'U', '-', 'U', '-', 'U']
export const SYNCOPE: Strum[] = ['D', '-', '-', 'U', '-', 'U', 'D', '-']
export const BASSE: Stroke[] = ['B1', '-', 'D', '-', 'B2', '-', 'D', '-']

const PETIT_FA: Illustration = {
  kind: 'fretboard',
  frets: 4,
  marks: [
    { string: 4, fret: 3, finger: 3 },
    { string: 3, fret: 2, finger: 2 },
    { string: 2, fret: 1, finger: 1 },
    { string: 1, fret: 1, finger: 1 },
  ],
}

const at = (string: StringNo, fret: number, finger: number) => ({ string, fret, finger })
/** La gamme pentatonique de La mineur, cases 5 à 8, de la note la plus grave à la plus aiguë. */
export const PENTATONIQUE: (Pos & { finger: number })[] = [
  at(6, 5, 1), at(6, 8, 4), at(5, 5, 1), at(5, 7, 3), at(4, 5, 1), at(4, 7, 3),
  at(3, 5, 1), at(3, 7, 3), at(2, 5, 1), at(2, 8, 4), at(1, 5, 1), at(1, 8, 4),
]
const n = (string: StringNo, fret: number): Pos => ({ string, fret })
const _ = null
const MONTEE: Melody = [...PENTATONIQUE.map((p) => n(p.string, p.fret)), _, _, _, _]
export const ALLER_RETOUR: Melody = [...PENTATONIQUE, ...PENTATONIQUE.slice(0, -1).reverse()].map((p): Pos | null => n(p.string, p.fret)).concat(_)
export const QUESTION: Melody = [n(3, 5), n(3, 7), n(2, 5), _, n(2, 8), _, n(2, 5), _]
export const REPONSE: Melody = [n(3, 7), n(3, 5), n(4, 7), _, n(4, 5), _, n(4, 7), _]
export const RELANCE: Melody = [n(2, 5), n(2, 8), n(1, 5), _, n(2, 8), _, n(2, 5), _]
export const solo = (melody: Melody): Illustration => ({ kind: 'melodie', melody, frets: 8, marks: PENTATONIQUE })

/** Univers 6, suite : les leçons qui prolongent le parcours après les arpèges et les barrés. */
export const PERFECTIONNEMENT: Lesson[] = [
  {
    id: 'progresser-suites',
    universeId: 'progresser',
    title: 'Les suites d’accords courantes',
    summary: 'Comprendre pourquoi les mêmes accords reviennent ensemble, et t’en servir.',
    minutes: 7,
    steps: [
      info('Des accords numérotés', [
        'Dans une tonalité, on numérote les accords à partir de celui qui porte son nom. En {c:G}, on compte les notes : {n:7} (1), {n:9} (2), {n:11} (3), {n:0} (4), {n:2} (5), {n:4} (6).',
        'Les accords 1, 4 et 5 sont majeurs : {c:G}, {c:C} et {c:D}. Les accords 2 et 6 sont mineurs : {c:Am} et {c:Em}. Le 3 est mineur aussi, mais sa forme est plus difficile : on le laisse de côté ici.',
        'Ces numéros désignent des accords, pas des doigts ni des cordes. Ils servent à une chose : une suite d’accords garde le même caractère dans toutes les tonalités. Tu apprends une suite une fois, et tu la rejoues partout.',
      ]),
      info(
        'La suite 1, 5, 6, 4',
        [
          'En {c:G}, elle donne {c:G}, {c:D}, {c:Em}, {c:C}. On l’entend dans d’innombrables chansons pop.',
          'L’accord 1 est le point de repos, et le 5 crée une attente. Ici, le 6 surprend en arrivant à la place du 1, puis le 4 ramène vers le début.',
        ],
        { kind: 'grille', chords: ['G', 'D', 'Em', 'C'], pattern: TEMPS },
      ),
      info(
        'La suite 1, 6, 4, 5',
        [
          'En {c:G} : {c:G}, {c:Em}, {c:C}, {c:D}. Ce sont les mêmes accords, dans un autre ordre. C’est le son des ballades des années 1950.',
          'Le 5 arrive en dernier : l’attente qu’il crée pousse à reprendre la suite au début.',
        ],
        { kind: 'grille', chords: ['G', 'Em', 'C', 'D'], pattern: TEMPS },
      ),
      choice(
        'Tu veux jouer la suite 1, 4, 5 en {c:D}. En comptant à partir de {n:2}, quels accords joues-tu ?',
        '{c:D}, {c:G}, {c:A}',
        [
          ['{c:D}, {c:E}, {c:G}', 'L’accord 2 a pris la place du 4 : en comptant {n:2}, {n:4}, {n:5}, {n:7}, le quatrième est {n:7}.'],
          ['{c:D}, {c:G}, {c:Am}', 'Le 5 est bien sur {n:9}, mais les accords 1, 4 et 5 sont majeurs.'],
          ['{c:G}, {c:C}, {c:D}', 'C’est la suite 1, 4, 5 en {c:G}, pas en {c:D}.'],
        ],
        'On compte {n:2} (1), {n:4} (2), {n:5} (3), {n:7} (4), {n:9} (5) : pour compter, on ne s’occupe pas des dièses. Les accords 1, 4 et 5 sont majeurs : {c:D}, {c:G} et {c:A}.',
        'Compte les notes sur tes doigts à partir de {n:2}, puis rappelle-toi lesquels sont majeurs.',
      ),
      choice(
        'Une suite se termine sur l’accord 5 et donne envie de continuer. Vers quel accord cette attente se résout-elle le mieux ?',
        'L’accord 1',
        [
          ['L’accord 2', 'Le 2 prolonge le mouvement : il éloigne du point de repos au lieu d’y conduire.'],
          ['L’accord 4', 'Passer du 5 au 4 est possible, mais l’attente reste en suspens.'],
          ['L’accord 6', 'Le 6 à la place du 1 surprend : c’est justement l’effet de la suite 1, 5, 6, 4.'],
        ],
        'Le 1 est le point de repos de la tonalité : l’enchaînement 5 vers 1 sonne comme une fin de phrase.',
        'Cherche l’accord qui donne son nom à la tonalité.',
      ),
      practice(
        'Joue la suite 1, 5, 6, 4',
        [
          'Écoute la grille, puis joue-la avec le motif pop-folk : {c:G}, {c:D}, {c:Em}, {c:C}, un accord par mesure.',
          'Écoute l’effet de chaque accord : le repos du 1, l’attente du 5.',
        ],
        { kind: 'grille', chords: ['G', 'D', 'Em', 'C'], pattern: POP_FOLK },
        120,
      ),
      practice(
        'La suite 1, 4, 5 en {c:A}',
        [
          'En {c:A}, les accords 1, 4 et 5 sont {c:A}, {c:D} et {c:E}. Joue {c:A}, {c:D}, {c:E}, puis reviens à {c:A}.',
          'Le retour du 5 vers le 1 doit s’entendre comme une arrivée.',
        ],
        { kind: 'grille', chords: ['A', 'D', 'E', 'A'], pattern: TEMPS },
        90,
      ),
    ],
  },
  SEPTIEMES,
  {
    id: 'progresser-contretemps',
    universeId: 'progresser',
    title: 'Jouer à contretemps',
    summary: 'Jouer entre les temps, sur les « et », pour donner de l’élan.',
    minutes: 7,
    steps: [
      info(
        'Un coup là où on ne l’attend pas',
        [
          'L’oreille attend un coup sur chaque temps. Quand tu laisses un temps vide et que tu joues le « et » juste après, tu crées un élan. Cela s’appelle une syncope.',
          'Tu en joues déjà une : dans le motif pop-folk, le temps 3 est vide et le coup tombe sur le « et » qui suit.',
        ],
        { kind: 'strum', pattern: POP_FOLK },
      ),
      info(
        'Seulement les « et »',
        [
          'Ici, tous les temps sont vides : on ne joue que les contretemps, vers le haut. C’est le rythme typique du ska.',
          'Ta main descend quand même sur chaque temps, sans toucher les cordes. Sans ce geste, tu perds le repère, et les coups finissent par glisser sur les temps.',
        ],
        { kind: 'strum', pattern: CONTRETEMPS, chord: 'Am' },
      ),
      info(
        'Un motif syncopé',
        [
          'Ce motif mélange les deux : bas sur le 1, haut sur le « et » du 2, haut sur le « et » du 3, bas sur le 4.',
          'Entre le 1 et le « et » du 2, la main descend une fois à vide, sur le 2. Les deux coups vers le haut encadrent le temps 3, qui reste vide : c’est là que naît l’élan.',
        ],
        { kind: 'strum', pattern: SYNCOPE, chord: 'G' },
      ),
      strum(
        'Retrouve à l’oreille un autre motif syncopé.',
        ['D', '-', '-', 'U', '-', 'U', '-', 'U'],
        'Vers le bas sur le 1, puis vers le haut sur le « et » du 2, du 3 et du 4. Seul le premier temps est joué : il donne le repère, et tout le reste tombe entre les clics.',
        'Suis le métronome : quels clics sonnent avec un coup, et lesquels restent seuls ?',
      ),
      choice(
        'Tu joues seulement les contretemps. Après quelques mesures, tes coups tombent sur les temps. Que corriges-tu ?',
        'Je fais descendre la main à vide sur chaque temps',
        [
          ['Je bloque la main sur les temps et je ne bouge que sur les « et »', 'Une main à l’arrêt n’a plus de repère : c’est ce qui fait glisser les coups.'],
          ['Je joue les contretemps vers le bas', 'La main descendrait deux fois de suite et devrait remonter plus vite : le balancement serait cassé.'],
          ['Je coupe le métronome', 'Le métronome te montre le décalage. Sans lui, tu ne l’entends plus.'],
        ],
        'La descente à vide marque le temps. Le coup vers le haut tombe alors naturellement à mi-chemin, sur le « et ».',
        'Pense au pendule : que fait la main quand elle ne gratte pas ?',
      ),
      practice(
        'Contretemps sur {c:Am}',
        [
          'Pose {c:Am}. Écoute d’abord, puis joue seulement les « et », vers le haut. Vise les trois ou quatre cordes les plus fines : un coup vers le haut n’a pas besoin de toutes les toucher.',
          'Tape du pied sur les temps. Ton pied et ta main descendent ensemble.',
        ],
        { kind: 'strum', pattern: CONTRETEMPS, chord: 'Am' },
        60,
      ),
      practice(
        'Le motif syncopé sur une grille',
        [
          'Joue {c:G}, {c:D}, {c:Em}, {c:C} avec le motif syncopé. Commence lentement, quitte à descendre à 60 battements par minute.',
          'Le coup du 4 est le dernier de la mesure : le « et » qui suit te laisse le temps de changer d’accord.',
        ],
        { kind: 'grille', chords: ['G', 'D', 'Em', 'C'], pattern: SYNCOPE },
        120,
      ),
    ],
  },
  {
    id: 'progresser-capodastre',
    universeId: 'progresser',
    title: 'Le capodastre',
    summary: 'Jouer plus aigu sans changer la position de tes doigts.',
    minutes: 6,
    steps: [
      info(
        'Une barre qu’on déplace',
        [
          'Le capodastre, ou capo, est une pince qui appuie sur toutes les cordes dans une même case. C’est comme si la grosse barre du haut s’était déplacée plus loin sur le manche.',
          'Tu gardes tes positions d’accords habituelles, et tu comptes les cases à partir du capodastre. Chaque case monte tous les accords d’un demi-ton.',
          'Écoute la forme de {c:G}, sans capodastre puis avec un capodastre en case 2.',
        ],
        { kind: 'capo', chord: 'G', fret: 2 },
      ),
      info('À quoi il sert', [
        'D’abord à chanter : si une chanson est trop grave pour ta voix, tu avances le capodastre d’une case ou deux, et tu rejoues exactement la même chose.',
        'Ensuite à éviter les accords difficiles : une chanson pleine de barrés peut se jouer avec des accords simples, ceux que tu connais déjà, avec le capodastre placé au bon endroit.',
      ]),
      info('Bien le poser', [
        'Place-le juste derrière la frette, côté tête, sans la recouvrir. C’est la même règle que pour un doigt : plus près de la frette, il faut moins de force, et la corde ne grésille pas.',
        'Gratte ensuite les cordes une par une. Si l’une sonne mal, replace la pince bien droite.',
        'Vérifie aussi l’accord de ta guitare : en serrant les cordes, le capodastre peut les faire monter légèrement. Retouche-les si besoin.',
      ]),
      choice(
        'Capodastre en case 2, tu joues la forme de {c:G}. Quel accord entend-on ?',
        '{c:A}',
        [
          ['{c:G}', 'C’est la forme que tu fais, mais toutes les notes ont monté de deux demi-tons.'],
          ['{c:C}', '{c:C} est cinq demi-tons au-dessus de {c:G} : il faudrait le capodastre en case 5.'],
          ['{c:E}', '{c:E} est neuf demi-tons au-dessus de {c:G} : deux cases ne suffisent pas.'],
        ],
        'Deux cases montent l’accord de deux demi-tons : {n:7}, {n:8}, {n:9}. La forme de {c:G} sonne {c:A}.',
        'Une case vaut un demi-ton : monte de deux demi-tons à partir de {n:7}.',
      ),
      choice(
        'Tu accompagnes une chanson avec {c:G}, {c:C} et {c:D}, mais elle est un peu trop grave pour ta voix. Que fais-tu ?',
        'Je pose le capodastre et je garde les mêmes formes',
        [
          ['Je détends les cordes', 'Les notes descendraient : la chanson serait encore plus grave.'],
          ['Je gratte plus près du chevalet', 'Le son devient plus brillant, mais les notes ne changent pas.'],
          ['Je pose le capodastre et je cherche de nouvelles positions', 'L’intérêt du capodastre est justement de garder les mêmes positions.'],
        ],
        'En case 1 ou 2, le capodastre monte tous les accords ensemble : tes doigts ne changent rien, et la chanson reste la même, un peu plus aiguë.',
        'Il faut monter toutes les notes de la même distance.',
      ),
      practice(
        'La même grille, plus haut',
        [
          'Si tu as un capodastre, joue {c:G}, {c:D}, {c:Em}, {c:C} sans lui, puis avec le capodastre en case 2. Chante ou fredonne par-dessus, et cherche la position la plus confortable pour ta voix.',
          'Si tu n’en as pas, joue la grille normalement. Un capodastre simple suffit pour commencer ; pour une guitare classique, choisis un modèle à barre plate, car son manche est plus large et plat.',
        ],
        { kind: 'grille', chords: ['G', 'D', 'Em', 'C'], pattern: POP_FOLK, seul: true },
        90,
      ),
    ],
  },
  {
    id: 'progresser-basse',
    universeId: 'progresser',
    title: 'La basse alternée',
    summary: 'Une basse, un accord, une autre basse, un accord : jouer comme à deux.',
    minutes: 7,
    steps: [
      info(
        'Séparer la basse et l’accord',
        [
          'Au lieu de gratter tout l’accord à chaque temps, tu joues une corde grave seule, puis les cordes fines. La note grave s’appelle la basse. On croit entendre deux instruments : une basse et une guitare. C’est un accompagnement typique du folk et de la country.',
          'Temps 1 : première basse, seule. Temps 2 : les cordes fines, d’un coup. Temps 3 : deuxième basse, seule. Temps 4 : les cordes fines.',
          'Pour {c:C}, la première basse est la corde 5 et la deuxième la corde 4. Sur le schéma, une case rouge donne la corde à jouer seule ; une flèche veut dire que tu grattes les cordes fines.',
        ],
        { kind: 'strum', pattern: BASSE, chord: 'C' },
      ),
      info('Quelles cordes choisir', [
        'La première basse est la corde la plus grave de l’accord, celle de la note qui lui donne son nom. Pour {c:Em}, {c:E} et {c:G}, c’est la corde 6. Pour {c:Am}, {c:A} et {c:C}, la corde 5. Pour {c:D} et {c:Dm}, la corde 4.',
        'La deuxième basse est en général la corde voisine, un peu plus fine. Exception : pour {c:G}, on saute la corde 5 et on joue la corde 4 à vide, {s4}, car elle sonne plus stable avec {n:7}.',
        'Garde l’accord entier posé tout le temps : les deux basses sont déjà sous tes doigts.',
      ]),
      fret(
        'Tu joues {c:C} en basse alternée. Touche la note à jouer sur le temps 1.',
        4,
        [{ string: 5, fret: 3 }],
        'Le temps 1 revient à la note qui donne son nom à l’accord : {n:0}, corde 5, case 3. Ton annulaire y est déjà.',
        'Cherche la corde la plus grave que l’on joue dans cet accord.',
      ),
      fret(
        'Tu joues {c:G} en basse alternée. Touche la note à jouer sur le temps 3.',
        4,
        [{ string: 4, fret: 0 }],
        'Pour {c:G}, on saute la corde 5 : la corde 4 à vide, {s4}, sonne plus stable avec {n:7}, la basse du temps 1.',
        'C’est l’accord qui fait exception : la seconde basse n’est pas sur la corde voisine. Une corde à vide se touche au-dessus de la grosse barre.',
      ),
      choice(
        'Pour {c:D}, pourquoi la première basse n’est-elle pas la corde 6 ?',
        'Parce que la corde 6 ne fait pas partie de l’accord',
        [
          ['Parce que la corde 6 est trop épaisse pour être jouée seule', 'On la joue très bien seule : c’est la première basse de {c:Em} et de {c:G}.'],
          ['Parce que la basse se joue toujours sur la corde 4', 'Elle change selon l’accord : corde 6, 5 ou 4.'],
          ['Parce que la corde 6 sert de deuxième basse', 'La deuxième basse de {c:D} est la corde 3.'],
        ],
        'Dans {c:D}, les cordes 6 et 5 portent une croix. La note la plus grave est la corde 4 à vide, {s4} : c’est elle la première basse.',
        'Revois le schéma de {c:D} dans ta tête : où sont les croix ?',
      ),
      practice(
        'La basse alternée sur {c:C}',
        [
          'Pose {c:C}. Temps 1 : corde 5 seule. Temps 2 : les cordes fines. Temps 3 : corde 4 seule. Temps 4 : les cordes fines. Tout se joue vers le bas.',
          'Va lentement : viser une seule corde demande plus de précision que gratter. Regarde ta main au début, puis essaie sans regarder.',
        ],
        { kind: 'strum', pattern: BASSE, chord: 'C' },
        90,
      ),
      practice(
        'Change d’accord en gardant la basse',
        [
          'Joue {c:G}, {c:C}, {c:G}, {c:D} avec la basse alternée. Les cordes des deux basses sont écrites sous chaque accord.',
          'Prépare la première basse du nouvel accord avant tout le reste : c’est elle qui tombe sur le temps 1.',
        ],
        { kind: 'grille', chords: ['G', 'C', 'G', 'D'], pattern: BASSE },
        120,
      ),
    ],
  },
  {
    id: 'progresser-fa',
    universeId: 'progresser',
    title: 'Le {c:F} barré, pas à pas',
    summary: 'Construire l’accord en deux étapes, puis le déplacer sur le manche.',
    minutes: 8,
    steps: [
      info(
        'Étape 1 : sur quatre cordes',
        [
          'Commence par une version réduite, sur les cordes 4, 3, 2 et 1. Annulaire : corde 4, case 3. Majeur : corde 3, case 2. L’index se couche sur les cordes 2 et 1, case 1.',
          'C’est déjà un {c:F} complet : toutes les notes de l’accord y sont. Tu peux l’utiliser dans une chanson dès maintenant, en grattant à partir de la corde 4.',
        ],
        PETIT_FA,
      ),
      practice(
        'Fais sonner les quatre cordes',
        [
          'Pose la version réduite et joue les cordes 4, 3, 2 et 1 une par une. Si la corde 1 ou 2 grésille, tourne légèrement l’index sur son côté et rapproche-le de la frette.',
          'Relâche toutes les dix secondes : la main se fatigue vite sur cet accord, et une main crispée appuie moins bien.',
        ],
        PETIT_FA,
        60,
      ),
      info(
        'Étape 2 : le barré complet',
        [
          'L’index traverse maintenant les six cordes en case 1. Majeur : corde 3, case 2. Annulaire : corde 5, case 3. Petit doigt : corde 4, case 3.',
          'L’index n’a pas à appuyer partout avec la même force. Sur les cordes 5, 4 et 3, un autre doigt appuie plus loin : seules les cordes 6, 2 et 1 dépendent de lui.',
          'Place le pouce derrière le manche, en face de l’index, et laisse le bras tirer légèrement vers l’arrière. Le poids du bras remplace une partie de la force du pouce.',
        ],
        { kind: 'chord', chord: 'F' },
      ),
      choice(
        'Dans ton {c:F} barré, la corde 4 sonne mal. D’où vient probablement le problème ?',
        'Du petit doigt',
        [
          ['De l’index', 'Sur la corde 4, le petit doigt appuie plus loin que l’index : la pression de l’index n’y change rien.'],
          ['Du majeur', 'Le majeur appuie sur la corde 3. Il pourrait seulement gêner la corde 4 en la touchant.'],
          ['De la corde, désaccordée', 'Une corde désaccordée sonne faux, mais clairement. Une corde qui sonne mal est mal appuyée.'],
        ],
        'Seules les cordes 6, 2 et 1 dépendent de l’index. Sur les autres, cherche le doigt qui appuie le plus près de la caisse.',
        'Quel doigt est posé sur la corde 4 ?',
      ),
      chord(
        'Place tes doigts pour {c:F}.',
        'F',
        'L’index (1) barre la case 1, le majeur (2) est sur la corde 3, case 2, l’annulaire (3) sur la corde 5, case 3 et le petit doigt (4) sur la corde 4, case 3.',
        'C’est la forme de {c:E} décalée d’une case, avec l’index couché en case 1 derrière elle.',
      ),
      info(
        'Une forme qui se déplace',
        [
          'Cette forme n’a aucune corde à vide : tu peux la faire glisser. La corde 6, sous l’index, donne le nom de l’accord. Case 1 : {c:F}. Case 3 : {c:G}, montré ici.',
          'Avec une seule forme, tu as donc accès à tous les accords majeurs.',
        ],
        { kind: 'fretboard', frets: 5, marks: [at(6, 3, 1), at(5, 5, 3), at(4, 5, 4), at(3, 4, 2), at(2, 3, 1), at(1, 3, 1)] },
      ),
      fret(
        'Tu veux jouer {c:A} avec cette forme. Sur la corde 6, à quelle case mets-tu l’index ?',
        7,
        [{ string: 6, fret: 5 }],
        'La case 5 de la corde 6 donne {n:9}. L’index posé là, la forme entière sonne {c:A}.',
        'Case 3, la corde 6 donne {n:7}. Monte de deux demi-tons.',
      ),
      practice(
        'De {c:C} à {c:F}',
        [
          'L’annulaire garde sa place, corde 5, case 3 : appuie-toi sur lui pour guider le changement. Joue une mesure de chaque accord.',
          'Si le barré complet ne sonne pas encore, joue la version sur quatre cordes : le rythme d’abord. Quelques minutes par jour valent mieux qu’une longue séance.',
        ],
        { kind: 'grille', chords: ['C', 'F', 'C', 'G'], pattern: TEMPS },
        90,
      ),
    ],
  },
  SI_MINEUR,
  {
    id: 'progresser-pentatonique',
    universeId: 'progresser',
    title: 'La gamme pentatonique et un premier solo',
    summary: 'Cinq notes pour jouer une mélodie, puis inventer la tienne.',
    minutes: 8,
    steps: [
      info('Cinq notes qui vont ensemble', [
        'Une gamme est une réserve de notes pour construire des mélodies. La gamme pentatonique en a cinq. Celle de {n:9} mineur contient {n:9}, {n:0}, {n:2}, {n:4} et {n:7}.',
        'Elle ne contient aucun demi-ton entre deux notes voisines. Or ce sont surtout les demi-tons qui créent des frottements avec les accords : voilà pourquoi presque tout ce que tu joues avec elle sonne juste. Elle est partout dans le blues et le rock.',
      ]),
      info(
        'Une position, un doigt par case',
        [
          'La main reste en place, cases 5 à 8 : l’index joue la case 5, l’annulaire la case 7, le petit doigt la case 8. Les numéros sur le manche sont ceux des doigts.',
          'Écoute la gamme monter, de la corde 6 à la corde 1. Le tableau indique la corde et la case de chaque note. Un tiret laisse sonner la note précédente.',
        ],
        solo(MONTEE),
      ),
      fret(
        'La note de repos de cette gamme est {n:9}. Trouve-la sur la corde 4.',
        8,
        [{ string: 4, fret: 7 }],
        'Corde 4, case 7 : c’est {n:9}. Une phrase qui finit sur cette note paraît terminée.',
        'La corde 4 à vide est {s4}. Dans la gamme, elle se joue aux cases 5 et 7 : laquelle donne {n:9} ?',
      ),
      practice(
        'Joue la gamme, montée et descente',
        [
          'Joue chaque note vers le bas, lentement, de la corde 6 à la corde 1, puis reviens. Cherche des notes nettes avant la vitesse.',
          'Garde chaque doigt près des cordes : moins il se lève, plus il revient vite. Le petit doigt est faible au début, c’est normal.',
        ],
        solo(ALLER_RETOUR),
        90,
      ),
      info(
        'Une question, une réponse',
        [
          'Un solo se construit comme une conversation. La première mesure pose une question : elle s’arrête sur {n:4} et reste en suspens. La deuxième répond : elle redescend et se pose sur {n:9}.',
          'Écoute la différence entre les deux fins.',
        ],
        solo([...QUESTION, ...REPONSE]),
      ),
      choice(
        'Ta phrase est jolie, mais elle paraît inachevée. Que changes-tu pour qu’elle sonne comme une fin ?',
        'Je la termine sur {n:9}',
        [
          ['J’ajoute beaucoup de notes rapides', 'Plus de notes ne donnent pas une fin : c’est la dernière qui compte.'],
          ['Je la termine sur {n:2}', '{n:2} est dans la gamme, mais elle laisse la phrase en suspens.'],
          ['Je la termine au milieu d’un temps', 'Finir entre deux temps donne de l’élan : la phrase paraît encore moins terminée.'],
        ],
        '{n:9} donne son nom à la gamme : c’est son point de repos. Une note tenue renforce cette impression d’arrivée.',
        'Quelle note donne son nom à la gamme ?',
      ),
      practice(
        'Ton premier solo',
        [
          'Quatre mesures : question, réponse, relance plus aiguë, réponse. Apprends une mesure à la fois, puis enchaîne.',
          'Commence vers 60 battements par minute, et laisse sonner les notes suivies d’un tiret.',
        ],
        solo([...QUESTION, ...REPONSE, ...RELANCE, ...REPONSE]),
        120,
      ),
      practice(
        'Invente le tien',
        [
          'Lance la grille, et relance-la autant que tu veux : l’application joue les accords, et tu improvises par-dessus avec les notes de la gamme. Trois ou quatre notes suffisent.',
          'Joue une phrase courte, laisse un silence, puis réponds. Termine sur {n:9} quand {c:Am} revient.',
          'Pour la suite : rejoue tes suites d’accords avec un capodastre, une basse alternée ou un rythme syncopé. C’est en mélangeant ces outils que tu trouveras ta façon de jouer.',
        ],
        { kind: 'grille', chords: ['Am', 'C', 'G', 'Am'], pattern: TEMPS },
      ),
    ],
  },
]
