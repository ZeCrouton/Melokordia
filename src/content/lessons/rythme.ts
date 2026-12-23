import type { Lesson } from '../types'
import { choice, info, practice, strum } from './helpers'

export const TEMPS: ('D' | 'U' | '-')[] = ['D', '-', 'D', '-', 'D', '-', 'D', '-']
export const BAS_HAUT: ('D' | 'U' | '-')[] = ['D', 'U', 'D', 'U', 'D', 'U', 'D', 'U']
/** Un seul coup, sur le premier temps : le reste de la mesure sert à changer d'accord. */
export const UN_COUP: ('D' | 'U' | '-')[] = ['D', '-', '-', '-', '-', '-', '-', '-']
/** Deux coups par mesure, sur le 1 et le 3. */
export const DEUX_COUPS: ('D' | 'U' | '-')[] = ['D', '-', '-', '-', 'D', '-', '-', '-']
/** Une mesure à trois temps : un coup par temps, puis le même avec deux remontées. */
export const TROIS_TEMPS: ('D' | 'U' | '-')[] = ['D', '-', 'D', '-', 'D', '-']
export const TROIS_TEMPS_BALANCE: ('D' | 'U' | '-')[] = ['D', '-', 'D', 'U', 'D', 'U']
export const POP_FOLK: ('D' | 'U' | '-')[] = ['D', '-', 'D', 'U', '-', 'U', 'D', 'U']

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
        'Tu la reconnais quand tu tapes du pied en écoutant de la musique. Écoute l’exemple : chaque coup tombe sur un battement.',
      ], { kind: 'strum', pattern: TEMPS }),
      info(
        'Compter 1, 2, 3, 4',
        [
          'Chaque battement s’appelle aussi un temps. On regroupe le plus souvent les temps par quatre : 1, 2, 3, 4, puis on recommence. Un groupe s’appelle une mesure. D’autres chansons se comptent par trois : tu les joueras plus tard.',
          'Sur nos schémas, une mesure à quatre battements a huit cases : les chiffres sont les battements, les « et » sont entre les battements.',
        ],
        { kind: 'strum', pattern: TEMPS },
      ),
      info('Vite ou lent : le tempo et le métronome', [
        'La vitesse de la pulsation s’appelle le tempo. Plus il est rapide, plus les battements se suivent vite.',
        'On le mesure en battements par minute (BPM). Un battement par seconde, c’est 60 BPM. Pour commencer, choisis un tempo lent : un geste lent et exact s’apprend mieux, et la vitesse vient ensuite d’elle-même.',
        'Le métronome est un outil qui fait un clic à chaque battement, toujours à la même vitesse. Il t’évite d’accélérer ou de ralentir sans t’en rendre compte. Dans Melokordia, le premier clic de chaque mesure est plus aigu : tu sais toujours où est le 1.',
      ]),
      choice(
        'Une chanson a quatre temps par mesure et un tempo de 60 BPM. L’accord change à chaque mesure. Combien de temps dure chaque accord ?',
        '4 secondes',
        [
          ['1 seconde', 'C’est la durée d’un seul battement : une mesure en compte quatre.'],
          ['60 secondes', '60, c’est le nombre de battements dans une minute, pas la durée d’une mesure.'],
          ['2 secondes', 'En 2 secondes, seuls deux battements sont passés : la mesure n’en est qu’à sa moitié.'],
        ],
        'À 60 BPM, un battement dure une seconde, et une mesure en compte quatre. C’est le temps que tu as pour préparer l’accord suivant ; à 120 BPM, il n’en reste que la moitié.',
        'Combien dure un battement, et combien y en a-t-il dans une mesure ?',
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
      practice(
        'Un coup par battement',
        [
          'Prends ta guitare. Gratte les cordes à vide, un coup vers le bas sur chaque battement, en comptant à voix haute.',
          'Le métronome joue avec toi. Si ton coup et le clic se confondent, tu es juste. Si tu entends les deux séparément, écoute lequel arrive en premier : c’est ce qui te dit s’il faut ralentir ou avancer.',
        ],
        { kind: 'strum', pattern: TEMPS },
        60,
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
          'Gratter vers le bas, c’est aller de la corde 6 vers la corde 1. Gratter vers le haut, c’est revenir de la corde 1 vers la corde 6. En remontant, trois ou quatre cordes fines suffisent : chercher à toutes les toucher fait accrocher le médiator.',
          'Sur nos schémas : flèche rouge vers le bas, flèche bleue vers le haut.',
        ],
        { kind: 'strum', pattern: BAS_HAUT },
      ),
      info('Les « et » entre les temps', [
        'Entre deux battements, on peut jouer un coup de plus. On compte alors : 1 et 2 et 3 et 4 et.',
        'Les chiffres sont les temps. Les « et » tombent entre deux temps : ce sont les contretemps.',
      ], { kind: 'strum', pattern: BAS_HAUT }),
      info('La main ne s’arrête jamais', [
        'Astuce de guitaristes : ta main descend sur les chiffres et remonte sur les « et », même quand tu ne grattes pas.',
        'Elle balance toujours, comme un pendule. Ce mouvement continu est ton horloge interne : tes coups tombent au bon endroit parce que ta main ne s’arrête jamais, même quand elle ne touche pas les cordes.',
      ], { kind: 'strum', pattern: TEMPS }),
      choice(
        'Tu joues un coup sur le 2 et un autre sur le « et » qui suit. Dans quel sens grattes-tu le second ?',
        'Vers le haut, sans arrêter la main',
        [
          ['Vers le bas, comme le premier', 'La main devrait remonter à vide puis redescendre avant le temps 3 : deux fois plus de mouvement dans le même temps.'],
          ['Peu importe, les deux sonnent pareil', 'Le son diffère, et surtout un sens choisi au hasard casse le balancement qui te garde en rythme.'],
          ['Vers le haut, après avoir arrêté la main', 'Le sens est bon, mais en s’arrêtant la main perd le repère du temps.'],
        ],
        'La main descend sur les temps et remonte entre eux. Le coup du « et » se prend donc au passage, en remontant, sans geste supplémentaire.',
        'Où se trouve ta main juste après avoir joué le 2 vers le bas ?',
      ),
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
          'Les cases avec un tiret sont les moments où tu ne grattes pas : ta main passe à côté des cordes, mais elle continue de balancer.',
        ],
        { kind: 'strum', pattern: POP_FOLK },
      ),
      strum(
        'Retrouve à l’oreille un motif que tu n’as pas encore vu.',
        ['D', '-', 'D', 'U', 'D', '-', 'D', 'U'],
        'Vers le bas sur les quatre temps, vers le haut sur le « et » du 2 et celui du 4. C’est ainsi qu’on retrouve la rythmique d’une chanson : d’abord les temps, puis ce qui se glisse entre eux.',
        'Repère d’abord les coups qui tombent avec le métronome : la main descend. Ceux qui tombent entre deux clics se jouent en remontant.',
      ),
      choice(
        'Dans le motif pop-folk, rien ne sonne sur le 3, et tu repars souvent trop tôt après. Que fais-tu ?',
        'Je descends la main sans toucher les cordes',
        [
          ['J’arrête la main en l’air jusqu’au coup suivant', 'Une main arrêtée doit deviner quand repartir : c’est ce qui te fait partir trop tôt.'],
          ['J’ajoute un coup vers le bas sur le 3', 'Tu retrouves le temps, mais tu joues un autre motif : ce vide fait son caractère.'],
          ['J’accélère pour passer le vide plus vite', 'Le silence dure aussi longtemps qu’un coup joué : le raccourcir décale toute la mesure.'],
        ],
        'La descente à vide mesure la durée du silence. La main est alors en bas au bon moment, prête à remonter sur le « et » du 3.',
        'Souviens-toi de l’image du pendule.',
      ),
      practice(
        'Joue le motif sur {c:Em}',
        [
          'Pose {c:Em}. Joue le motif pop-folk, mesure après mesure, en comptant 1 et 2 et 3 et 4 et.',
          'Si tu te perds, reviens au motif simple : un coup vers le bas sur chaque temps.',
        ],
        { kind: 'strum', pattern: POP_FOLK, chord: 'Em' },
        90,
      ),
    ],
  },
]
