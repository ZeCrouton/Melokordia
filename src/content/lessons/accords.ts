import type { Lesson } from '../types'

export const ACCORDS: Lesson[] = [
  {
    id: 'accords-premiers',
    universeId: 'accords',
    title: 'Tes deux premiers accords',
    summary: 'Tu apprends à lire un schéma d’accord, puis à poser les doigts pour deux accords faciles.',
    minutes: 6,
    steps: [
      {
        kind: 'info',
        title: 'Un accord, c’est quoi ?',
        body: [
          'Un accord, ce sont plusieurs cordes jouées ensemble, avec quelques doigts posés sur le manche. C’est ce qui sert à accompagner une chanson.',
          'Voici le schéma de l’accord {c:Em}. Il se lit comme le manche : la tête en haut, la corde 6 à gauche, la corde 1 à droite.',
        ],
        illustration: { kind: 'chord', chord: 'Em' },
      },
      {
        kind: 'info',
        title: 'Lire un schéma d’accord',
        body: [
          'Un pion coloré montre où poser un doigt. Le chiffre dans le pion dit quel doigt : 1 = index, 2 = majeur, 3 = annulaire, 4 = auriculaire.',
          'Un rond au-dessus d’une corde : tu grattes cette corde à vide, sans doigt dessus.',
          'Une croix au-dessus d’une corde : tu ne grattes pas cette corde.',
        ],
        illustration: { kind: 'chord', chord: 'Em' },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'choice',
          prompt: 'Que veut dire une croix au-dessus d’une corde ?',
          options: [
            { text: 'On ne gratte pas cette corde' },
            { text: 'On gratte cette corde à vide', why: 'Gratter à vide, c’est le petit rond. La croix veut dire le contraire.' },
            { text: 'On l’appuie avec le pouce', why: 'La croix ne parle pas de doigt : elle dit juste de ne pas gratter cette corde.' },
            { text: 'On la gratte très fort', why: 'La croix ne change pas la force : elle dit de laisser la corde de côté.' },
          ],
          answer: 0,
          explain: 'Une croix, c’est une corde qu’on ne gratte pas.',
          hint: 'La croix est le contraire du rond.',
        },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'chord',
          prompt: 'Place tes doigts pour {c:Em}.',
          chord: 'Em',
          explain: 'Le majeur (2) sur la corde 5 et l’annulaire (3) sur la corde 4, tous les deux à la case 2. Les autres cordes sont grattées à vide.',
          hint: 'Deux doigts, tous les deux à la case 2 : un sur la corde 5, un sur la corde 4.',
        },
      },
      {
        kind: 'info',
        title: 'Un deuxième accord : {c:Am}',
        body: [
          '{c:Am} ressemble à {c:Em} : on garde les deux mêmes doigts, mais ils se décalent d’une corde vers la droite (cordes 4 et 3). On ajoute l’index sur la case 1 de la corde 2.',
          'La corde 6 a une croix : on ne la gratte pas.',
        ],
        illustration: { kind: 'chord', chord: 'Am' },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'chord',
          prompt: 'Place tes doigts pour {c:Am}.',
          chord: 'Am',
          explain: 'L’index (1) sur la case 1 de la corde 2, le majeur (2) sur la case 2 de la corde 4, l’annulaire (3) sur la case 2 de la corde 3. La corde 6 n’est pas grattée.',
          hint: 'Trois doigts : un sur la case 1, deux sur la case 2.',
        },
      },
      {
        kind: 'practice',
        title: 'Joue {c:Em} et {c:Am}',
        body: [
          'Pose {c:Em} et gratte les six cordes une par une : chaque note doit sonner net. Fais pareil avec {c:Am}, sans la corde 6.',
          'Si une corde est étouffée, relève le doigt qui la touche.',
        ],
        illustration: { kind: 'chords', chords: ['Em', 'Am'] },
        seconds: undefined,
      },
    ],
  },
]
