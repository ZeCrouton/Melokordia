import type { Lesson } from '../types'
import { choice, chord, info, practice } from './helpers'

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
        'Pour changer, lève tous les doigts d’un coup et pose-les d’un coup sur le nouvel accord : un seul mouvement se cale plus facilement sur le temps que plusieurs gestes décalés.',
        'Si un doigt reste à la même place dans les deux accords, comme le majeur et l’annulaire entre {c:Em} et {c:E}, laisse-le posé.',
        'Regarde où ils vont avant de bouger. Va doucement : la précision d’abord, la vitesse ensuite.',
      ]),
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
        'Je ralentis et je garde la main qui gratte en mouvement',
        [
          ['J’accélère pour rattraper', 'Plus vite, tu te trompes plus : la vitesse vient après la précision.'],
          ['J’arrête de compter pendant le changement', 'Sans compter, tu perds encore plus le rythme.'],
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
        { kind: 'chords', chords: ['Em', 'Am'] },
        60,
      ),
      practice(
        'Compte tes changements',
        [
          'Combien de changements entre {c:Em} et {c:Am} fais-tu en 30 secondes ? Note ton chiffre.',
          'Il n’y a aucun objectif : tu cherches seulement à faire un peu mieux que ton dernier essai.',
        ],
        undefined,
        30,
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
      info('Une grille, c’est quoi ?', [
        'Une grille d’accords est la liste des accords d’un morceau, mesure par mesure. Chaque case de la grille est une mesure de 4 temps.',
        'Tu joues l’accord indiqué avec ta rythmique, puis tu passes à l’accord suivant, et ainsi de suite.',
      ]),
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
        'J’enchaîne deux mesures de {c:Em}, sans changer d’accord',
        [
          ['Je joue {c:Em} une mesure, puis je passe à {c:C}', 'Chaque case est une mesure : {c:Em} apparaît deux fois de suite, il dure donc deux mesures.'],
          ['Je joue {c:Em} puis {c:Am}', '{c:Am} n’est pas dans la grille.'],
          ['Je joue {c:Em} une seule fois, puis je m’arrête', 'La grille est jouée en continu : chaque case dure une mesure complète.'],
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
        { kind: 'strum', pattern: TEMPS },
        90,
      ),
      practice(
        'Avec le motif pop-folk',
        [
          'Même grille, mais avec le motif pop-folk. Ralentis autant qu’il le faut, et reviens au coup vers le bas sur chaque temps si tu perds le fil au moment de changer.',
          'Garde la main qui balance : le rythme compte plus que la vitesse.',
        ],
        { kind: 'strum', pattern: POP_FOLK },
        90,
      ),
    ],
  },
  {
    id: 'enchainer-morceau',
    universeId: 'enchainer',
    title: 'Ton premier accompagnement',
    summary: 'Une grille folk de huit mesures, jouée en continu et en rythme.',
    minutes: 8,
    steps: [
      info('Tout ce que tu sais faire', [
        'Tu connais des accords, une main qui gratte, un motif de rythme et la façon de changer d’accord. Il est temps de tout assembler.',
      ]),
      info(
        'La grille du morceau',
        [
          'Voici une grille folk simple de huit mesures : {c:G}, {c:G}, {c:C}, {c:C}, {c:G}, {c:D}, {c:G}, {c:G}. Chaque accord dure une mesure.',
          'Cette grille accompagne beaucoup de chansons traditionnelles. {c:G}, {c:C} et {c:D} vont bien ensemble parce qu’ils sont construits avec les mêmes notes (on dit qu’ils sont dans la même tonalité).',
        ],
        { kind: 'grille', chords: ['G', 'G', 'C', 'C', 'G', 'D', 'G', 'G'], pattern: TEMPS },
      ),
      info('Comment t’y prendre', [
        'Joue d’abord la grille très lentement, avec un coup vers le bas par temps. Tu changes d’accord sur le temps 4.',
        'Quand tu y arrives sans t’arrêter, ajoute le motif pop-folk, puis accélère un peu.',
      ]),
      choice(
        'Dans la grille {c:G}, {c:G}, {c:C}, {c:C}, {c:G}, {c:D}, {c:G}, {c:G}, combien de changements d’accord dois-tu faire en un tour ?',
        'Quatre',
        [
          ['Huit', 'Huit, c’est le nombre de mesures. Quand un accord se répète, tu ne changes pas.'],
          ['Trois', 'Il y en a un de plus : pense aussi au retour de {c:D} vers {c:G}.'],
          ['Deux', 'Il y en a davantage : {c:G} vers {c:C}, puis {c:C} vers {c:G}, {c:G} vers {c:D}, {c:D} vers {c:G}.'],
        ],
        'Quatre changements : {c:G} vers {c:C}, {c:C} vers {c:G}, {c:G} vers {c:D}, {c:D} vers {c:G}. Les autres mesures répètent le même accord.',
        'Un changement n’a lieu que lorsque l’accord est différent du précédent.',
      ),
      practice(
        'Joue la grille lentement',
        [
          'Joue les 8 mesures : {c:G}, {c:G}, {c:C}, {c:C}, {c:G}, {c:D}, {c:G}, {c:G}. Un coup vers le bas par temps.',
          'Si tu te trompes, ne t’arrête pas : reprends au temps 1 de la mesure suivante.',
        ],
        { kind: 'grille', chords: ['G', 'G', 'C', 'C', 'G', 'D', 'G', 'G'], pattern: TEMPS },
        120,
      ),
      practice(
        'Ajoute le motif pop-folk',
        [
          'Rejoue la grille avec le motif pop-folk. Garde la main qui balance, même quand ta tête réfléchit au changement.',
          'Si tu y arrives, tu viens de jouer un premier accompagnement complet.',
        ],
        { kind: 'strum', pattern: POP_FOLK },
        120,
      ),
    ],
  },
]
