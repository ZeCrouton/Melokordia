import type { Lesson } from '../types'
import { choice, info, match, practice, strum } from './helpers'

const TEMPS: ('D' | 'U' | '-')[] = ['D', '-', 'D', '-', 'D', '-', 'D', '-']
const BAS_HAUT: ('D' | 'U' | '-')[] = ['D', 'U', 'D', 'U', 'D', 'U', 'D', 'U']
const POP_FOLK: ('D' | 'U' | '-')[] = ['D', '-', 'D', 'U', '-', 'U', 'D', 'U']

/** Univers 4 : le rythme. Les schémas montrent une mesure à 4 temps, découpée en 8 : 1 et 2 et 3 et 4 et. */
export const RYTHME: Lesson[] = [
  {
    id: 'rythme-pulsation',
    universeId: 'rythme',
    title: 'La pulsation',
    summary: 'Le battement régulier de la musique, et comment le compter.',
    minutes: 4,
    steps: [
      info('Le battement régulier', [
        'Dans une chanson, il y a un battement régulier, comme un cœur. On l’appelle la pulsation.',
        'Tu la reconnais quand tu tapes du pied en écoutant de la musique.',
      ]),
      info(
        'Compter 1, 2, 3, 4',
        [
          'On regroupe les battements par quatre : 1, 2, 3, 4, puis on recommence. Un groupe de quatre s’appelle une mesure.',
          'Sur nos schémas, une mesure est un rectangle de huit cases : les chiffres sont les battements, les « et » sont entre les battements.',
        ],
        { kind: 'strum', pattern: TEMPS },
      ),
      info('Vite ou lent : le tempo', [
        'La vitesse de la pulsation s’appelle le tempo. Plus il est rapide, plus les battements se suivent vite.',
        'On le mesure en battements par minute (BPM). Un battement par seconde, c’est 60 BPM. Pour commencer, choisis un tempo lent : un geste lent et exact s’apprend mieux, et la vitesse vient ensuite d’elle-même.',
      ]),
      choice(
        'Tu tapes du pied en comptant 1, 2, 3, 4, 1, 2, 3, 4. Combien de mesures as-tu comptées ?',
        'Deux mesures',
        [
          ['Une mesure', 'Une mesure se compte 1, 2, 3, 4 : ici tu as compté deux fois.'],
          ['Huit mesures', 'Huit, c’est le nombre de battements : une mesure en contient quatre.'],
          ['Quatre mesures', 'Quatre, c’est le nombre de battements dans une seule mesure.'],
        ],
        'Une mesure = 4 battements. Huit battements font deux mesures.',
        'Un groupe de 1, 2, 3, 4 = une mesure.',
      ),
      practice(
        'Tape la pulsation',
        [
          'Sans guitare, tape du pied en comptant à voix haute : 1, 2, 3, 4, puis recommence.',
          'Garde exactement le même rythme, ni plus vite, ni plus lent.',
        ],
        { kind: 'strum', pattern: TEMPS },
        40,
      ),
    ],
  },
  {
    id: 'rythme-bas-haut',
    universeId: 'rythme',
    title: 'Bas, haut et le médiator',
    summary: 'Les deux sens du geste, les « et » et la main qui balance sans s’arrêter.',
    minutes: 5,
    steps: [
      info(
        'Vers le bas, vers le haut',
        [
          'Gratter vers le bas, c’est aller de la corde 6 vers la corde 1. Gratter vers le haut, c’est revenir de la corde 1 vers la corde 6.',
          'Sur nos schémas : flèche rouge vers le bas, flèche bleue vers le haut.',
        ],
        { kind: 'strum', pattern: BAS_HAUT },
      ),
      info('Les « et » entre les temps', [
        'Entre deux battements, on peut jouer un coup de plus. On compte alors : 1 et 2 et 3 et 4 et.',
        'Les chiffres tombent sur les battements, on les appelle les temps. Les « et » tombent entre deux : ce sont les contretemps.',
      ]),
      info('La main ne s’arrête jamais', [
        'Astuce de guitaristes : ta main descend sur les chiffres et remonte sur les « et », même quand tu ne grattes pas.',
        'Elle balance toujours, comme un pendule. Ce mouvement continu est ton horloge interne : tes coups tombent au bon endroit parce que ta main ne s’arrête jamais, même quand elle ne touche pas les cordes.',
      ]),
      match(
        'Relie chaque élément à sa signification.',
        [
          ['Flèche rouge', 'Coup vers le bas'],
          ['Flèche bleue', 'Coup vers le haut'],
          ['Un chiffre (1, 2, 3, 4)', 'Un temps'],
          ['Un « et »', 'Un contretemps'],
        ],
        'Rouge = bas, bleu = haut. Les chiffres sont les temps, les « et » sont les contretemps.',
        'Relis la couleur des flèches et la partie sur les « et ».',
      ),
      strum('Reproduis cette rythmique.', BAS_HAUT, 'Bas, haut, bas, haut… : un coup sur chaque case.', 'Alterne rouge et bleu : bas, haut, bas, haut.'),
      practice(
        'Bas, haut, bas, haut',
        [
          'Gratte les cordes à vide en alternant : un coup vers le bas sur chaque chiffre, un coup vers le haut sur chaque « et ».',
          'Compte à voix haute : 1 et 2 et 3 et 4 et. Garde le poignet souple.',
        ],
        { kind: 'strum', pattern: BAS_HAUT },
        45,
      ),
    ],
  },
  {
    id: 'rythme-motifs',
    universeId: 'rythme',
    title: 'Tes premières rythmiques',
    summary: 'Des petits motifs à répéter à chaque mesure.',
    minutes: 6,
    steps: [
      info(
        'Un motif à répéter',
        [
          'Une rythmique est un petit motif que l’on répète à chaque mesure. Le plus simple : un coup vers le bas sur chaque temps.',
        ],
        { kind: 'strum', pattern: TEMPS },
      ),
      info(
        'Le motif pop-folk',
        [
          'Voici un motif très utilisé : bas sur le 1, bas puis haut autour du 2, haut après le 3, puis bas et haut sur le 4.',
          'Certaines cases sont vides : ta main passe sans gratter, mais elle continue de balancer.',
        ],
        { kind: 'strum', pattern: POP_FOLK },
      ),
      strum('Reproduis le motif simple : un coup vers le bas sur chaque temps.', TEMPS, 'Un coup vers le bas sur 1, 2, 3 et 4, et rien sur les « et ».', 'Seules les cases en gras (1, 2, 3, 4) ont une flèche.'),
      strum(
        'Reproduis le motif pop-folk.',
        POP_FOLK,
        'Bas sur le 1, bas et haut sur le 2, haut sur le « et » du 3, bas et haut sur le 4.',
        'Regarde le modèle case par case, de gauche à droite.',
      ),
      choice(
        'Quand une case est vide, que fait ta main ?',
        'Elle passe sans gratter',
        [
          ['Elle s’arrête', 'La main ne s’arrête jamais : elle balance en continu.'],
          ['Elle gratte quand même vers le haut', 'Une case vide veut dire qu’on ne gratte pas.'],
          ['Elle gratte deux fois plus fort', 'La force ne change pas : on ne gratte simplement pas.'],
        ],
        'La main balance sans cesse : elle ne touche les cordes que sur les cases qui ont une flèche.',
        'Souviens-toi de l’image du pendule.',
      ),
      practice(
        'Joue le motif sur {c:Em}',
        [
          'Pose {c:Em}. Joue le motif pop-folk, mesure après mesure, en comptant 1 et 2 et 3 et 4 et.',
          'Si tu te perds, reviens au motif simple : un coup vers le bas sur chaque temps.',
        ],
        { kind: 'strum', pattern: POP_FOLK },
        90,
      ),
    ],
  },
]
