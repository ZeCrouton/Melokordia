import type { Lesson } from '../types'

export const ACCORDS: Lesson[] = [
  {
    id: 'accords-premiers',
    universeId: 'accords',
    title: 'Tes deux premiers accords',
    summary: 'Tu apprends à lire un diagramme, puis à poser les doigts pour deux accords mineurs.',
    minutes: 6,
    steps: [
      {
        kind: 'info',
        title: 'Un accord, c’est plusieurs cordes ensemble',
        body: [
          'Quand tu grattes plusieurs cordes d’un coup, avec des doigts posés à des endroits précis, tu joues un accord.',
          'Chaque accord se note par un diagramme. Voici {c:Em}, l’un des plus faciles : il n’utilise que deux doigts.',
        ],
        illustration: { kind: 'chord', chord: 'Em' },
      },
      {
        kind: 'info',
        title: 'Lire un diagramme',
        body: [
          'Les lignes verticales sont les cordes : la 6 à gauche, la 1 à droite. Les lignes horizontales sont les frettes.',
          'Un pion coloré dit où poser un doigt, et son numéro dit lequel : 1 index, 2 majeur, 3 annulaire, 4 auriculaire.',
          'Un rond au-dessus de la corde : tu la joues à vide. Une croix : tu ne la joues pas.',
        ],
        illustration: { kind: 'chord', chord: 'Em' },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'choice',
          prompt: 'Que veut dire une croix au-dessus d’une corde ?',
          options: [
            { text: 'On ne joue pas cette corde' },
            { text: 'On joue cette corde à vide', why: 'À vide, c’est le petit rond. La croix veut dire le contraire.' },
            { text: 'On la joue avec le pouce', why: 'La croix ne parle pas de doigt : elle dit si la corde est jouée ou pas.' },
            { text: 'On la joue très fort', why: 'La croix ne change pas la force, elle dit de laisser la corde de côté.' },
          ],
          answer: 0,
          explain: 'Une croix, c’est une corde qu’on évite, en la laissant au repos ou en la touchant du doigt sans la jouer.',
          hint: 'Regarde l’accord {c:Am} plus loin : la corde la plus grave porte une croix.',
        },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'chord',
          prompt: 'Pose tes doigts pour {c:Em}.',
          chord: 'Em',
          explain: 'Le doigt 2 va sur la corde 5, case 2, et le doigt 3 sur la corde 4, case 2. Les autres cordes sont jouées à vide.',
          hint: 'Deux doigts, tous les deux à la case 2, sur les cordes 5 et 4.',
        },
      },
      {
        kind: 'info',
        title: 'Un deuxième accord : {c:Am}',
        body: [
          '{c:Am} ressemble beaucoup à {c:Em} : les deux doigts sont aux mêmes cases, mais sur d’autres cordes, et on ajoute l’index.',
          'La corde 6 porte une croix : on ne la joue pas.',
        ],
        illustration: { kind: 'chord', chord: 'Am' },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'chord',
          prompt: 'Pose tes doigts pour {c:Am}.',
          chord: 'Am',
          explain: 'Index case 1 sur la corde 2, majeur case 2 sur la corde 4, annulaire case 2 sur la corde 3. La corde 6 n’est pas jouée.',
          hint: 'Trois doigts : un sur la case 1, deux sur la case 2.',
        },
      },
    ],
  },
]
