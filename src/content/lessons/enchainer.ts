import type { Lesson } from '../types'
import { choice, chord, info, practice } from './helpers'
import { UN_COUP } from './rythme'

const TEMPS: ('D' | 'U' | '-')[] = ['D', '-', 'D', '-', 'D', '-', 'D', '-']
const POP_FOLK: ('D' | 'U' | '-')[] = ['D', '-', 'D', 'U', '-', 'U', 'D', 'U']

/** Univers 5 : changer d'accord, suivre une grille, jouer un premier morceau. */
export const ENCHAINER: Lesson[] = [
  {
    id: 'enchainer-changer',
    universeId: 'enchainer',
    title: 'Changer d’accord',
    summary: 'Lever et poser les doigts ensemble, sans casser le rythme.',
    minutes: 6,
    steps: [
      info('Le vrai défi', [
        'Poser un accord, c’est une chose. Passer d’un accord à l’autre sans casser le rythme, c’est le vrai défi.',
        'Il est normal d’être lent au début : le geste devient automatique à force de répétitions, et la vitesse suit.',
      ]),
      info('Tous les doigts ensemble', [
        'En apprenant un accord, tu posais les doigts l’un après l’autre. Pour changer, lève-les tous d’un coup et pose-les d’un coup sur le nouvel accord : un seul mouvement se cale plus facilement sur le temps que plusieurs gestes décalés.',
        'Si un doigt reste à la même place dans les deux accords, comme le majeur et l’annulaire entre {c:Em} et {c:E}, laisse-le posé.',
        'Regarde où ils vont avant de bouger. Va doucement : la précision d’abord, la vitesse ensuite.',
      ], { kind: 'chords', chords: ['Em', 'E'] }),
      info(
        'Des accords qui se ressemblent',
        [
          '{c:Em} et {c:Am} se ressemblent : les deux mêmes doigts glissent ensemble d’une corde, et il ne reste que l’index à ajouter.',
          'Plus tu repères ces ressemblances, plus les changements sont faciles.',
        ],
        { kind: 'chords', chords: ['Em', 'Am'] },
      ),
      choice(
        'Tu perds le rythme à chaque passage de {c:Em} à {c:Am}. Que fais-tu ?',
        'Je ralentis, sans arrêter la main qui gratte',
        [
          ['J’accélère pour rattraper le temps perdu', 'Plus vite, tu te trompes plus : la vitesse vient après la précision.'],
          ['J’arrête de compter, le temps de placer mes doigts', 'Sans compter, tu perds encore plus le rythme.'],
          ['Je déplace un doigt à la fois', 'Un doigt à la fois, tu perds du temps : on change tous les doigts ensemble.'],
        ],
        'Ralentir te laisse le temps de bien placer les doigts, sans arrêter le rythme.',
        'Le rythme ne doit jamais s’arrêter.',
      ),
      chord('Place tes doigts pour {c:Am}.', 'Am', 'L’index (1) sur la corde 2, case 1, puis le majeur (2) sur la corde 4 et l’annulaire (3) sur la corde 3, case 2.', 'Trois doigts : un sur la case 1, deux sur la case 2.'),
      practice(
        'De {c:Em} à {c:Am}, et retour',
        [
          'Pose {c:Em}, gratte une fois, compte jusqu’à 4. Change pour {c:Am}, gratte une fois, compte jusqu’à 4. Reviens à {c:Em}.',
          'Recommence sans t’arrêter, vers 60 à 70 battements par minute pour commencer. Si tu bloques, ralentis plutôt que de te presser.',
        ],
        { kind: 'grille', chords: ['Em', 'Am'], pattern: UN_COUP },
        60,
      ),
      practice(
        'Compte tes changements',
        [
          'Passe de {c:Em} à {c:Am} pendant une minute, avec un seul coup par accord. Compte un changement chaque fois que le nouvel accord sonne net.',
          'À la fin, entre ton chiffre : l’application le garde. D’une séance à l’autre, il montre un progrès que l’on ne sent pas d’un jour à l’autre.',
          'Un accord étouffé ne compte pas. Aller vite avec des accords ratés apprend surtout à les rater.',
        ],
        { kind: 'chords', chords: ['Em', 'Am'] },
        60,
        ['Em', 'Am'],
      ),
    ],
  },
  {
    id: 'enchainer-grille',
    universeId: 'enchainer',
    title: 'Suivre une grille d’accords',
    summary: 'Une grille, c’est la liste des accords d’une chanson, mesure par mesure.',
    minutes: 6,
    steps: [
      info('Des grilles courtes aux morceaux', [
        'Tu as déjà joué de courtes grilles en apprenant tes accords. Celle d’un morceau se lit de la même façon : la liste des accords, mesure par mesure, une case pour chaque mesure de 4 temps.',
        'Tu joues l’accord indiqué avec ta rythmique, puis tu passes à l’accord suivant, et ainsi de suite.',
      ], { kind: 'grille', chords: ['Em', 'Am', 'Em', 'Am'], pattern: TEMPS }),
      info(
        'Une grille très courante',
        [
          '{c:Em}, {c:C}, {c:G}, {c:D} : quatre accords que tu connais déjà, et qu’on retrouve dans beaucoup de chansons. Ils vont bien ensemble parce qu’ils sont construits avec les mêmes notes : on dit qu’ils sont dans la même tonalité, ici celle de {c:G}.',
          'On joue un accord par mesure, puis on recommence au début.',
        ],
        { kind: 'grille', chords: ['Em', 'C', 'G', 'D'], pattern: TEMPS },
      ),
      info('Du plus facile au plus rapide', [
        'Commence avec un coup vers le bas sur chaque temps, un accord par mesure.',
        'Quand c’est facile, passe au motif pop-folk. Tu peux aussi ralentir pour garder le rythme.',
        'Le coup du temps 4 sonne encore sur l’ancien accord. Tes doigts partent juste après et arrivent avant le temps 1, pour que l’accord suivant sonne dès le temps 1.',
      ]),
      choice(
        'Une grille indique : {c:Em}, {c:Em}, {c:C}, {c:G}. Que joues-tu pendant les deux premières mesures ?',
        'Deux mesures de {c:Em} à la suite',
        [
          ['Une mesure de {c:Em}, puis une de {c:C}', 'Chaque case est une mesure : {c:Em} apparaît deux fois de suite, il dure donc deux mesures.'],
          ['Une mesure de {c:Em}, puis une de {c:Am}', '{c:Am} n’est pas dans la grille.'],
          ['Une mesure de {c:Em}, puis une de silence', 'Une grille se joue en continu : l’accord écrit deux fois se joue deux fois.'],
        ],
        'Une case, une mesure de 4 temps. Un accord répété occupe plusieurs mesures de suite.',
        'Compte les cases : une case est une mesure.',
      ),
      practice(
        'Une grille, un accord par mesure',
        [
          'Joue la grille {c:Em}, {c:C}, {c:G}, {c:D} avec un coup vers le bas sur chaque temps, un accord par mesure.',
          'Compte à voix haute : 1, 2, 3, 4. Le coup du 4 sonne encore sur l’ancien accord : tes doigts partent juste après et arrivent avant le 1.',
        ],
        { kind: 'grille', chords: ['Em', 'C', 'G', 'D'], pattern: TEMPS },
        90,
      ),
      practice(
        'Avec le motif pop-folk',
        [
          'Même grille, mais avec le motif pop-folk. Ralentis autant qu’il le faut, et reviens au coup vers le bas sur chaque temps si tu perds le fil au moment de changer.',
          'Garde la main qui balance : le rythme compte plus que la vitesse.',
        ],
        { kind: 'grille', chords: ['Em', 'C', 'G', 'D'], pattern: POP_FOLK },
        90,
      ),
    ],
  },
  {
    id: 'enchainer-morceau',
    universeId: 'enchainer',
    title: 'Ton premier morceau : Au clair de la lune',
    summary: 'Accompagner les quatre premières lignes d’une chanson traditionnelle avec deux accords.',
    minutes: 8,
    steps: [
      info('Tout ce que tu sais faire', [
        'Tu connais des accords, une main qui gratte, un motif de rythme et la façon de changer d’accord. Il est temps de tout assembler sur une vraie chanson.',
      ]),
      info(
        'La chanson et sa grille',
        [
          '« Au clair de la lune » est une chanson traditionnelle française, libre de droits. Ses quatre premières lignes se jouent avec deux accords, {c:G} et {c:D}, à raison d’un accord par mesure.',
          'Mesures 1 et 2 : « Au clair de la lune », {c:G} puis {c:D}. Mesures 3 et 4 : « Mon ami Pierrot », {c:G} puis {c:G}. Mesures 5 et 6 : « Prête-moi ta plume », {c:G} puis {c:D}. Mesures 7 et 8 : « Pour écrire un mot », {c:G} puis {c:G}.',
          '{c:G} et {c:D} vont bien ensemble parce qu’ils sont construits avec les mêmes notes (on dit qu’ils sont dans la même tonalité).',
        ],
        { kind: 'grille', chords: ['G', 'D', 'G', 'G', 'G', 'D', 'G', 'G'], pattern: TEMPS },
      ),
      info('Comment t’y prendre', [
        'Joue d’abord la grille très lentement, avec un coup vers le bas par temps. Le coup du temps 4 sonne encore sur l’ancien accord : tes doigts changent juste après.',
        'Chante ou fredonne les paroles en jouant : elles t’indiquent où tu en es dans la grille. Quand tu y arrives sans t’arrêter, ajoute le motif pop-folk, puis accélère un peu.',
        'Pour trouver ta première note en chantant, joue la corde 3 à vide : c’est {s3}, celle qui commence l’air que tu as joué dans « La main qui gratte ». Si elle est trop basse ou trop haute pour ta voix, chante la même note plus haut ou plus bas : elle va avec les mêmes accords.',
      ]),
      choice(
        'Grille : {c:G}, {c:D}, {c:G}, {c:G}, {c:G}, {c:D}, {c:G}, {c:G}. Tu es à la mesure 4. Quand tes doigts partent-ils vers le prochain {c:D} ?',
        'À la fin de la mesure 5',
        [
          ['À la fin de la mesure 4', 'La mesure 5 est encore en {c:G} : tu quitterais l’accord une mesure trop tôt.'],
          ['Au début de la mesure 6', 'C’est là que {c:D} doit sonner. Si tes doigts partent à ce moment-là, le temps 1 est perdu.'],
          ['Au milieu de la mesure 5', 'Tu couperais {c:G} alors qu’il reste deux temps à jouer.'],
        ],
        '{c:D} revient à la mesure 6. Tes doigts partent juste après le dernier coup de la mesure 5, pour être en place sur le temps 1. Lire une mesure en avance est ce qui évite d’être surpris.',
        'Compte les mesures jusqu’au prochain {c:D}, puis demande-toi à quel moment il doit sonner.',
      ),
      practice(
        'Joue la grille lentement',
        [
          'Joue les 8 mesures : {c:G}, {c:D}, {c:G}, {c:G}, {c:G}, {c:D}, {c:G}, {c:G}. Un coup vers le bas par temps, en chantant les paroles si tu veux.',
          'Si tu te trompes, ne t’arrête pas : reprends au temps 1 de la mesure suivante.',
        ],
        { kind: 'grille', chords: ['G', 'D', 'G', 'G', 'G', 'D', 'G', 'G'], pattern: TEMPS },
        120,
      ),
      practice(
        'Ajoute le motif pop-folk',
        [
          'Rejoue la grille avec le motif pop-folk. Garde la main qui balance, même quand ta tête réfléchit au changement. Si tu perds le fil au moment de changer, reviens au coup vers le bas sur chaque temps.',
          'Si tu y arrives, tu viens de jouer ton premier morceau.',
        ],
        { kind: 'grille', chords: ['G', 'D', 'G', 'G', 'G', 'D', 'G', 'G'], pattern: POP_FOLK },
        120,
      ),
    ],
  },
]
