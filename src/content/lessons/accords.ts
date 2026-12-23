import type { Lesson } from '../types'
import { UN_COUP } from './rythme'

export const ACCORDS: Lesson[] = [
  {
    id: 'accords-premiers',
    universeId: 'accords',
    title: 'Tes deux premiers accords',
    summary: 'Tu apprends à lire un schéma d’accord, puis à poser les doigts pour deux accords faciles.',
    minutes: 8,
    steps: [
      {
        kind: 'info',
        title: 'Un accord, c’est quoi ?',
        body: [
          'Un accord, ce sont plusieurs notes jouées ensemble : en grattant plusieurs cordes, dont certaines avec un doigt posé sur le manche. Au moins trois notes différentes se combinent, et leur association donne à l’accord son caractère. C’est ce qui sert à accompagner une chanson.',
          'Voici le schéma de l’accord {c:Em}. Il se lit comme le manche : la tête en haut, la corde 6 à gauche, la corde 1 à droite.',
          'Le « m » de {c:Em} veut dire mineur : un accord au caractère plus sombre. Sans « m », l’accord est majeur, plus lumineux.',
        ],
        illustration: { kind: 'chord', chord: 'Em' },
      },
      {
        kind: 'info',
        title: 'Lire un schéma d’accord',
        body: [
          'Un pion coloré montre où poser un doigt. Le chiffre dans le pion dit quel doigt : 1 = index, 2 = majeur, 3 = annulaire, 4 = auriculaire.',
          'Un rond au-dessus d’une corde : tu grattes cette corde à vide, sans doigt dessus.',
          'Une croix au-dessus d’une corde : tu ne grattes pas cette corde. Pourquoi ? La note la plus grave est le socle de l’accord. L’accord sonne mieux quand ce socle est la note qui lui donne son nom : {n:9} pour un accord de {n:9}. Les cordes plus graves que cette note restent donc muettes.',
        ],
        illustration: { kind: 'chord', chord: 'Em' },
      },
      {
        kind: 'exercise',
        exercise: {
          type: 'choice',
          prompt: 'Sur un schéma, la corde 6 porte une croix. Que fais-tu ?',
          options: [
            { text: 'Je gratte à partir de la corde 5' },
            { text: 'Je gratte la corde 6 à vide', why: 'Gratter à vide est indiqué par un rond, pas par une croix.' },
            { text: 'Je l’étouffe avec le pouce en grattant tout', why: 'Possible avec de l’expérience, mais ce n’est pas ce que dit la croix : elle demande simplement de ne pas jouer la corde.' },
          ],
          answer: 0,
          explain: 'Une croix signale une corde qu’on ne joue pas : le geste commence à la corde suivante.',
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
          'La corde 6 a une croix : la note la plus grave doit être celle qui donne son nom à l’accord. Pour {c:Am}, c’est {s5}, la corde 5 à vide. Gratter aussi la corde 6, {s6}, déplacerait le socle de l’accord.',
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
          'Si une corde est étouffée, arrondis le doigt qui appuie : appuie avec la pointe, et vérifie qu’il ne touche pas la corde voisine.',
        ],
        illustration: { kind: 'chords', chords: ['Em', 'Am'] },
        seconds: undefined,
      },
      {
        kind: 'practice',
        title: 'Ta première suite d’accords',
        body: [
          'Une suite d’accords écrite dans des cases s’appelle une grille. Chaque case dure quatre battements : c’est une mesure. Compte 1, 2, 3, 4, gratte une fois sur le 1, là où se trouve la flèche, puis laisse sonner.',
          'Chaque accord dure deux mesures. Si tes doigts ne sont pas prêts à la première, continue de compter et gratte à la deuxième : le temps ne s’arrête pas, même quand tu cherches l’accord.',
          'De {c:Em} à {c:Am}, le majeur et l’annulaire se décalent ensemble d’une corde, puis l’index se pose. Commence lentement : règle le tempo, la vitesse, sur 50 battements par minute.',
        ],
        illustration: { kind: 'grille', chords: ['Em', 'Em', 'Am', 'Am'], pattern: UN_COUP },
        seconds: 90,
      },
    ],
  },
]
