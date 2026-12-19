import type { Lesson } from '../types'

export const DECOUVRIR: Lesson[] = [
  {
    id: 'decouvrir-parties',
    universeId: 'decouvrir',
    title: 'Les parties de la guitare',
    summary: 'De la tête à la caisse, tu apprends à nommer chaque pièce.',
    minutes: 4,
    steps: [
      {
        kind: 'info',
        title: 'Ta guitare, pièce par pièce',
        body: [
          'Une guitare acoustique se découpe en trois grandes zones : la tête en haut, le manche au milieu, la caisse en bas.',
          'Chaque pièce a un nom et un rôle. On les découvre une par une.',
        ],
        illustration: { kind: 'parts' },
      },
      {
        kind: 'info',
        title: 'La tête et les mécaniques',
        body: [
          'La tête est tout en haut. Elle porte les mécaniques : ce sont les petites clés qui tendent les cordes.',
          'Plus une corde est tendue, plus son son est aigu. C’est avec les mécaniques qu’on accorde la guitare.',
        ],
        illustration: { kind: 'parts', highlight: ['tete', 'mecaniques'] },
      },
      {
        kind: 'info',
        title: 'Le manche et les frettes',
        body: [
          'Le manche est la longue partie sur laquelle tu poseras les doigts de la main qui appuie sur les cordes (la gauche si tu es droitier).',
          'Les petites barres de métal qui le traversent sont les frettes. L’espace entre deux frettes s’appelle une case.',
        ],
        illustration: { kind: 'parts', highlight: ['manche', 'frettes'] },
      },
      {
        kind: 'info',
        title: 'La caisse, la rosace et le chevalet',
        body: [
          'La caisse est le grand corps creux de la guitare : elle amplifie le son des cordes.',
          'Le grand trou rond s’appelle la rosace. En bas, le chevalet retient les cordes.',
        ],
        illustration: { kind: 'parts', highlight: ['caisse', 'rosace', 'chevalet'] },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'choice',
          prompt: 'Comment s’appelle le grand trou rond de la caisse ?',
          options: [
            { text: 'La rosace' },
            {
              text: 'Le sillet',
              why: 'Le sillet est la petite pièce en haut du manche, entre le manche et la tête. Il guide les cordes.',
            },
            {
              text: 'Le chevalet',
              why: 'Le chevalet est la pièce collée sous le trou, qui retient les cordes. Le trou, lui, s’appelle la rosace.',
            },
            { text: 'Une frette', why: 'Les frettes sont les barres de métal du manche, pas un trou.' },
          ],
          answer: 0,
          explain: 'Oui, la rosace ! C’est aussi par là que le son de la caisse sort.',
          hint: 'Son nom ressemble à celui d’une fleur.',
        },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'match',
          prompt: 'Associe chaque pièce à son rôle.',
          pairs: [
            ['Les mécaniques', 'Elles tendent les cordes'],
            ['Les frettes', 'Elles découpent le manche en cases'],
            ['La rosace', 'Elle laisse sortir le son'],
            ['Le chevalet', 'Il retient les cordes en bas'],
          ],
          explain:
            'Les mécaniques sont en haut pour tendre les cordes, les frettes sur le manche, la rosace au milieu de la caisse et le chevalet tout en bas.',
          hint: 'Pense à l’endroit où se trouve chaque pièce sur la guitare.',
        },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'order',
          prompt: 'Remets ces pièces dans l’ordre, de haut en bas, quand tu tiens ta guitare debout.',
          items: ['La tête', 'Les frettes', 'La rosace', 'Le chevalet'],
          explain:
            'De haut en bas : la tête, le manche avec ses frettes, la caisse avec sa rosace, puis le chevalet tout en bas.',
          hint: 'Commence par la pièce la plus haute, celle qui porte les mécaniques.',
        },
      },
    ],
  },
  {
    id: 'decouvrir-cordes',
    universeId: 'decouvrir',
    title: 'Les six cordes',
    summary: 'Leur numéro, leur épaisseur et la note de chacune.',
    minutes: 5,
    steps: [
      {
        kind: 'info',
        title: 'Six cordes, six numéros',
        body: [
          'Ta guitare a six cordes. On les numérote de 1 à 6, de la plus fine à la plus épaisse.',
          'La corde 1 est la plus fine : elle donne le son le plus aigu. La corde 6 est la plus épaisse : elle donne le son le plus grave.',
        ],
        illustration: { kind: 'strings' },
      },
      {
        kind: 'info',
        title: 'Quand tu la tiens',
        body: [
          'Quand tu tiens ta guitare pour jouer, la corde 6, la plus grave, est celle du haut, côté plafond.',
          'La corde 1, la plus aiguë, est celle du bas, côté sol. Sur le dessin, tu les vois dans cette position.',
        ],
        illustration: { kind: 'strings', highlight: 6 },
      },
      {
        kind: 'info',
        title: 'Les notes des cordes à vide',
        body: [
          'Une corde à vide, c’est une corde qu’on gratte sans appuyer dessus. Chacune a sa note.',
          'De la corde 6 à la corde 1 : {s6}, {s5}, {s4}, {s3}, {s2}, {s1}.',
          'Les cordes 6 et 1 jouent la même note, {s6}, mais à des hauteurs très différentes.',
        ],
        illustration: { kind: 'strings' },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'choice',
          prompt: 'Quelle est la corde la plus grave ?',
          options: [
            { text: 'La corde 6' },
            { text: 'La corde 1', why: 'La corde 1 est la plus fine, donc la plus aiguë. C’est l’inverse.' },
            { text: 'La corde 3', why: 'La corde 3 est au milieu : ni la plus grave, ni la plus aiguë.' },
            { text: 'La corde 4', why: 'La corde 4 est plutôt grave, mais la corde 6 l’est encore plus.' },
          ],
          answer: 0,
          explain: 'Oui : la corde 6 est la plus épaisse, donc la plus grave.',
          hint: 'La corde la plus grave est aussi la plus épaisse.',
        },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'choice',
          prompt: 'Quelle note joue la corde 5 à vide ?',
          options: [
            { text: '{s5}' },
            { text: '{s4}', why: '{s4} est la note de la corde 4, juste à côté.' },
            { text: '{s6}', why: '{s6} est la note de la corde 6, la plus grave.' },
            { text: '{s3}', why: '{s3} est la note de la corde 3.' },
          ],
          answer: 0,
          explain: 'Oui : la corde 5 joue {s5}.',
          hint: 'Les notes se suivent ainsi, de la corde 6 à la corde 1 : {s6}, {s5}, {s4}, {s3}, {s2}, {s1}.',
        },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'match',
          prompt: 'Associe chaque corde à sa note à vide.',
          pairs: [
            ['Corde 5', '{s5}'],
            ['Corde 4', '{s4}'],
            ['Corde 3', '{s3}'],
            ['Corde 2', '{s2}'],
          ],
          explain: 'De la plus grave à la plus aiguë : {s6}, {s5}, {s4}, {s3}, {s2}, {s1}.',
          hint: 'Reprends la suite des notes : {s6}, {s5}, {s4}, {s3}, {s2}, {s1}.',
        },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'order',
          prompt: 'Range les cordes de la plus grave à la plus aiguë.',
          items: ['Corde 6', 'Corde 5', 'Corde 4', 'Corde 3', 'Corde 2', 'Corde 1'],
          explain: 'La corde 6 est la plus grave et la plus épaisse, la corde 1 la plus aiguë et la plus fine.',
          hint: 'La plus grave est la plus épaisse.',
        },
      },
    ],
  },
  {
    id: 'decouvrir-manche',
    universeId: 'decouvrir',
    title: 'Le manche et les cases',
    summary: 'Les frettes forment des cases : tu apprends à les compter et à y trouver les notes.',
    minutes: 5,
    steps: [
      {
        kind: 'info',
        title: 'Les cases, c’est ce qui change la note',
        body: [
          'Les barres de métal du manche s’appellent les frettes. L’espace entre deux frettes est une case.',
          'On compte les cases depuis la tête : la case 1 est la plus proche du sillet. Une corde à vide, c’est la case 0.',
        ],
        illustration: { kind: 'fretboard', frets: 5, marks: [{ string: 3, fret: 0, label: '0' }, { string: 3, fret: 1, label: '1' }, { string: 3, fret: 2, label: '2' }, { string: 3, fret: 3, label: '3' }] },
      },
      {
        kind: 'info',
        title: 'Une case plus loin, un cran plus haut',
        body: [
          'Quand tu appuies sur une case, tu raccourcis la corde et la note monte. Chaque case monte d’un cran, qu’on appelle un demi-ton.',
          'Sur la corde 6 : à vide c’est {s6}, case 1 c’est un cran plus haut, case 3 c’est le {s3}.',
        ],
        illustration: { kind: 'fretboard', frets: 5, names: true, marks: [{ string: 6, fret: 0 }, { string: 6, fret: 1 }, { string: 6, fret: 3 }] },
      },
      {
        kind: 'info',
        title: 'Les points du manche',
        body: [
          'Les petits points sur le manche marquent les cases 3, 5, 7, 9 et 12. Ils t’évitent de compter à chaque fois.',
          'La case 12 est spéciale : elle joue la même note que la corde à vide, mais une octave plus haut.',
        ],
        illustration: { kind: 'fretboard', frets: 12, marks: [] },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'fret',
          prompt: 'Touche la corde 5 à vide.',
          frets: 5,
          targets: [{ string: 5, fret: 0 }],
          explain: 'À vide, c’est la zone à gauche du sillet : tu ne poses aucun doigt.',
          hint: 'Cherche la case 0 de la 5e ligne en partant du haut.',
        },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'fret',
          prompt: 'Touche la case 3 de la corde 1.',
          frets: 5,
          targets: [{ string: 1, fret: 3 }],
          explain: 'La corde 1 est tout en bas, et la case 3 est la troisième frette depuis le sillet.',
          hint: 'La corde 1 est la ligne du bas. Compte trois cases depuis le sillet.',
        },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'choice',
          prompt: 'Quand tu montes d’une case, que fait le son ?',
          options: [
            { text: 'Il monte d’un cran' },
            { text: 'Il descend d’un cran', why: 'Au contraire : plus tu vas vers la caisse, plus le son est aigu.' },
            { text: 'Il ne change pas', why: 'Si, appuyer sur une case raccourcit la corde et change la note.' },
            { text: 'Il double d’un coup', why: 'Un seul cran à la fois. Il faut douze cases pour monter d’une octave.' },
          ],
          answer: 0,
          explain: 'Chaque case monte d’un demi-ton, un petit cran vers l’aigu.',
          hint: 'La corde devient plus courte.',
        },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'fret',
          prompt: 'Sur la corde 6, trouve la note {s3}.',
          frets: 5,
          targets: [{ string: 6, fret: 3 }],
          explain: 'Il faut monter de 3 cases depuis la corde 6 à vide. Cette note est la même que la corde 3 à vide.',
          hint: 'Regarde les points du manche : la note est sur le premier.',
        },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'fret',
          prompt: 'Sur la corde 6, trouve la même note que la corde 5 à vide ({s5}).',
          frets: 7,
          targets: [{ string: 6, fret: 5 }],
          explain: 'La case 5 de la corde 6 joue la même note que la corde 5 à vide. C’est l’astuce qui sert à accorder la guitare.',
          hint: 'Elle se trouve sur le deuxième point du manche.',
        },
      },
    ],
  },
]
