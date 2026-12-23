import type { Pos } from '../../engine/fretboard'
import type { Illustration, Lesson, Melody } from '../types'
import { choice, fret, info, match, part, practice } from './helpers'

const SOL: Pos = { string: 3, fret: 0 }
const LA: Pos = { string: 3, fret: 2 }
const SI: Pos = { string: 2, fret: 0 }
/** La première phrase d'« Au clair de la lune » (domaine public) : une note par battement, quatre mesures. */
export const AU_CLAIR: Illustration = {
  kind: 'melodie',
  melody: [SOL, SOL, SOL, LA, SI, null, LA, null, SOL, SI, LA, LA, SOL, null, null, null].flatMap((n): Melody => [n, null]),
  frets: 3,
  marks: [SOL, { ...LA, finger: 2 }, SI],
}

/** Univers 1 : la fin (accordage). Les trois premières leçons sont dans decouvrir.ts. */
export const ACCORDAGE: Lesson[] = [
  {
    id: 'decouvrir-accordage',
    universeId: 'decouvrir',
    title: 'Accorder sa guitare',
    summary: 'Pourquoi accorder, comment tourner les mécaniques, et l’astuce de la case 5.',
    minutes: 6,
    steps: [
      info(
        'Pourquoi accorder sa guitare ?',
        [
          'Une guitare se désaccorde : les cordes s’étirent un peu, surtout quand elles sont neuves, et le bois réagit à la température et à l’humidité. La tension de chaque corde change, et sa note avec elle.',
          'Désaccordée, elle sonne faux, même si tu joues les bons accords.',
          'Accorder, c’est régler chaque corde pour qu’elle donne sa bonne note.',
        ],
        { kind: 'strings' },
      ),
      info(
        'Les mécaniques : tendre ou détendre',
        [
          'Chaque corde est attachée à une mécanique, la petite clé sur la tête de la guitare. En la tournant, tu tends ou tu détends la corde.',
          'Corde plus tendue : note plus aiguë. Corde plus détendue : note plus grave. Tourne tout doucement : un petit mouvement change déjà beaucoup.',
          'Accorde de préférence en montant vers la note. Si tu la dépasses, redescends un peu sous la bonne note, puis remonte : la mécanique se stabilise et la corde reste juste plus longtemps.',
          'Ne force pas : une corde trop tendue peut casser. Avant de tourner, vérifie que tu agis sur la mécanique de la bonne corde.',
          'Des cordes neuves se désaccordent pendant plusieurs jours : réaccorde souvent, c’est normal.',
        ],
        { kind: 'parts', highlight: ['mecaniques'] },
      ),
      info(
        'Les six notes à obtenir',
        [
          'De la corde 6 à la corde 1, les notes à vide doivent être : {s6}, {s5}, {s4}, {s3}, {s2}, {s1}.',
          'Tu n’as pas besoin de les deviner : un accordeur te dit si la note est juste.',
        ],
        { kind: 'strings' },
      ),
      choice(
        'Ton accordeur indique que la corde est trop grave. Que fais-tu ?',
        'Je tends un peu la corde',
        [
          ['Je détends un peu la corde', 'Détendre la corde rendrait la note encore plus grave.'],
          ['Je gratte plus fort pour monter la note', 'La force du coup ne change pas la note.'],
          ['Je laisse, ça se règle en jouant', 'Une corde fausse reste fausse : tous tes accords sonneront faux.'],
        ],
        'Trop grave : il faut tendre la corde, doucement, en regardant l’accordeur.',
        'Plus la corde est tendue, plus la note est aiguë.',
      ),
      info('Le plus simple : un accordeur', [
        'Un accordeur écoute une corde et te dit si sa note est trop grave, trop aiguë ou juste. Celui de Melokordia utilise le micro de ton appareil : tu vas t’en servir à la fin de cette leçon, puis le retrouver sur l’accueil.',
        'Si tu ne sais pas dans quel sens tourner la mécanique, tourne un tout petit peu et rejoue la corde : si la note monte, c’est que tu la tends. Sinon, tourne dans l’autre sens.',
        'Dans une pièce bruyante, le micro entend tout. Un accordeur à pince, fixé sur la tête de la guitare, capte les vibrations du bois et n’est pas gêné par le bruit.',
      ]),
      info(
        'L’astuce de la case 5',
        [
          'Sans accordeur, tu peux accorder une corde à partir de la corde d’à côté, si celle-là est déjà juste.',
          'Appuie sur la corde 6, case 5 (le rond sur le schéma) et gratte. La note doit être la même que celle de la corde 5 à vide. Si elles sonnent différemment, tourne la mécanique de la corde 5 jusqu’à ce qu’elles soient identiques.',
          'La même astuce marche de la corde 5 à la corde 4, de la corde 4 à la corde 3, et de la corde 2 à la corde 1 : toujours la case 5.',
          'Cette astuce suppose que la première corde est juste : accorde d’abord la corde 6 avec l’accordeur. Elle dépanne, mais l’accordeur reste la référence.',
        ],
        { kind: 'fretboard', frets: 7, marks: [{ string: 6, fret: 5, label: '5' }] },
      ),
      info(
        'Pourquoi la case 5, et comment entendre l’écart',
        [
          'Chaque case monte la note d’un demi-ton, le plus petit écart entre deux notes sur la guitare. Entre deux cordes voisines, la guitare est accordée avec un écart de 5 demi-tons : à la case 5, tu retrouves donc exactement la note de la corde suivante.',
          'Pour entendre si les deux cordes sont d’accord, fais-les sonner ensemble. Tant que leurs notes diffèrent un peu, le son ondule, une sorte de « ouah-ouah ». L’ondulation ralentit à mesure que tu t’approches, et disparaît quand la corde est juste.',
        ],
        { kind: 'fretboard', frets: 7, marks: [{ string: 6, fret: 5, label: '5' }] },
      ),
      info(
        'Une seule exception',
        [
          'Entre la corde 3 ({s3}) et la corde 2 ({s2}), l’écart est de 4 demi-tons au lieu de 5. C’est pourquoi, pour accorder la corde 2 à partir de la corde 3, tu appuies à la case 4 et non à la case 5.',
          'C’est la façon standard d’accorder une guitare : ce compromis rend beaucoup d’accords faciles à placer sous les doigts. Ce n’est pas une irrégularité à corriger.',
        ],
        { kind: 'fretboard', frets: 7, marks: [{ string: 3, fret: 4, label: '4' }] },
      ),
      fret(
        'Pour accorder la corde 4, appuie sur la corde 5 à la case qui doit sonner comme la corde 4 à vide.',
        7,
        [{ string: 5, fret: 5 }],
        'La case 5 de la corde 5 joue la même note que la corde 4 à vide.',
        'Entre ces deux cordes, l’écart est de 5 demi-tons, et chaque case en vaut un.',
      ),
      fret(
        'Pour accorder la corde 2, appuie sur la corde 3 à la bonne case.',
        7,
        [{ string: 3, fret: 4 }],
        'C’est l’exception : sur la corde 3, on appuie à la case 4 pour accorder la corde 2.',
        'C’est la seule paire de cordes voisines séparée de 4 demi-tons au lieu de 5.',
      ),
      practice('Accorde ta guitare', [
        'Pour chaque corde, de la 6 à la 1 : gratte-la seule, à vide, lis le conseil, puis tourne doucement la mécanique jusqu’à ce que la note soit juste.',
        'Quand tu as fini la corde 1, reprends la corde 6 : en accordant les autres, elle a pu bouger un peu.',
        'Tu peux aussi le faire à l’oreille : écoute la note de référence, joue ta corde, et rapproche les deux.',
      ], { kind: 'accordeur' }),
    ],
  },
]

export const MAINS: Lesson[] = [
  {
    id: 'mains-position',
    universeId: 'mains',
    title: 'Tenir sa guitare',
    summary: 'Assis, le dos droit, la caisse sur la cuisse et le manche un peu levé.',
    minutes: 4,
    steps: [
      info(
        'Assis, le dos droit',
        [
          'Assieds-toi sur une chaise sans accoudoirs, qui laissent ton bras libre. Garde le dos droit et les pieds à plat sur le sol : tu restes stable et tu te fatigues moins vite.',
          'La caisse de la guitare repose sur ta cuisse, la droite si tu es droitier. Elle touche ton ventre sans être serrée.',
        ],
        { kind: 'posture', variant: 'bon', annotated: true },
      ),
      info(
        'Le manche monte un peu',
        [
          'Le manche pointe légèrement vers le haut. Cette inclinaison garde dans son axe naturel le poignet de la main qui appuie et ramène les cordes à portée des doigts. Il ne doit pas tomber vers le sol, ni rester à plat.',
          'Ton bras qui gratte retient doucement la caisse. Tes épaules restent détendues.',
        ],
        { kind: 'posture', variant: 'bon' },
      ),
      info(
        'Une main qui appuie, une main qui gratte',
        [
          'La main qui appuie (la gauche si tu es droitier) tient le manche et pose les doigts sur les cordes.',
          'La main qui gratte (la droite si tu es droitier) passe au-dessus de la rosace, le grand trou rond de la caisse.',
        ],
        { kind: 'posture', variant: 'bon' },
      ),
      choice(
        'Après quelques minutes dans cette position, le poignet de la main qui appuie fatigue. Que faut-il corriger ?',
        'Relever un peu le manche',
        [
          ['Baisser le manche vers le sol', 'Vers le sol, la main atteint encore plus mal les cordes et le dos se voûte.'],
          ['Serrer la guitare contre soi', 'Serrer raidit l’épaule et étouffe la caisse, sans rien changer à l’angle du poignet.'],
          ['Appuyer plus fort sur les cordes', 'Plus de force fatigue davantage : c’est l’angle du poignet qui pose problème.'],
        ],
        'Le manche est à l’horizontale, ce qui oblige le poignet à se tordre. Un peu relevé, il laisse le poignet dans son axe naturel.',
        'Observe l’angle du manche, puis imagine celui du poignet.',
        { kind: 'posture', variant: 'manche-plat' },
      ),
      choice(
        'Après dix minutes, tu as mal au bas du dos et tu te penches pour voir la main qui appuie. Quelle est la bonne correction ?',
        'Je redresse le dos et je relève le manche',
        [
          ['Je me penche un peu plus pour mieux voir', 'En te penchant, tu voûtes le dos : la douleur augmente.'],
          ['Je pose la guitare à plat sur mes genoux', 'À plat, ton poignet se tord et se fatigue vite.'],
          ['Je serre la guitare contre moi pour la caler', 'Serrer étouffe la caisse, donc le son, et raidit l’épaule.'],
        ],
        'Un dos droit et un manche un peu levé évitent de te pencher : le dos est soulagé et ta main reste visible.',
        'Comment rapprocher ta main de tes yeux sans rapprocher tes yeux de ta main ?',
      ),
      practice(
        'Installe-toi',
        [
          'Prends ta guitare et installe-toi comme sur le dessin. Vérifie un point après l’autre : dos droit, pieds à plat, caisse sur la cuisse, manche un peu levé.',
          'Tu peux te mettre devant un miroir, ou demander à quelqu’un de te prendre en photo, pour comparer avec le dessin.',
        ],
        { kind: 'posture', variant: 'bon', annotated: true },
      ),
    ],
  },
  {
    id: 'mains-doigts',
    universeId: 'mains',
    title: 'Les doigts de la main qui appuie',
    summary: 'Les numéros des doigts, et le rôle du pouce derrière le manche.',
    minutes: 4,
    steps: [
      info(
        'Quatre doigts, quatre numéros',
        [
          'Pour jouer, on utilise 4 doigts. On les numérote à partir de celui qui est le plus proche du pouce : 1 index, 2 majeur, 3 annulaire, 4 auriculaire (le petit doigt).',
          'Ces numéros sont ceux que tu vois dans les schémas d’accords.',
        ],
        { kind: 'hand' },
      ),
      info(
        'Le pouce reste derrière',
        [
          'Le pouce n’a pas de numéro : il reste derrière le manche, à peu près en face de ton index ou de ton majeur.',
          'Derrière le manche, il sert d’appui : les doigts restent arrondis et libres de bouger au-dessus des cordes. Il ne pince pas fort, ta main reste détendue.',
          'S’il passe par-dessus pendant que tu joues, la main remonte : les doigts n’ont plus la place de s’arrondir, se couchent et touchent les cordes voisines.',
        ],
        { kind: 'pouce' },
      ),
      choice(
        'Ton index est posé à la case 5. Sans déplacer la main, un doigt par case, lequel joue la case 7 ?',
        'L’annulaire, le doigt 3',
        [
          ['Le majeur, le doigt 2', 'Le majeur tombe juste après l’index : à la case 6.'],
          ['Le petit doigt, le doigt 4', 'Le petit doigt tombe à la case 8.'],
          ['L’index, en glissant', 'La main se déplacerait, et il faudrait la ramener pour la note suivante.'],
        ],
        'Un doigt par case : index en 5, majeur en 6, annulaire en 7, petit doigt en 8. La main couvre quatre cases sans bouger, ce qui rend les enchaînements plus rapides.',
        'Pose les doigts l’un après l’autre, une case chacun, en partant de l’index.',
      ),
      practice(
        'Un doigt par case',
        [
          'Sur la corde 1, pose le doigt 1 à la case 5, puis le doigt 2 à la case 6, le doigt 3 à la case 7 et le doigt 4 à la case 8, comme sur le schéma. Les chiffres à gauche sont les numéros des cases.',
          'On commence en case 5 parce que les cases y sont plus étroites et la corde plus souple que près de la tête : la main s’ouvre sans forcer.',
          'Compte à voix haute. Le pouce reste derrière le manche, la main reste détendue. Recommence plusieurs fois, sans te presser.',
        ],
        {
          kind: 'fretboard',
          first: 5,
          frets: 8,
          marks: [
            { string: 1, fret: 5, finger: 1 },
            { string: 1, fret: 6, finger: 2 },
            { string: 1, fret: 7, finger: 3 },
            { string: 1, fret: 8, finger: 4 },
          ],
        },
      ),
    ],
  },
  {
    id: 'mains-appuyer',
    universeId: 'mains',
    title: 'Bien appuyer sur une corde',
    summary: 'Le bout du doigt, près de la frette : la clé d’un son net.',
    minutes: 5,
    steps: [
      info(
        'Où poser le doigt dans la case',
        [
          'Rappel : les frettes sont les barres de métal du manche, et une case est l’espace entre deux frettes. Place le bout de ton doigt dans la case, tout près de la frette côté caisse (celle du bas sur le schéma), sans la toucher.',
          'C’est cette frette qui arrête la corde : plus ton doigt est près d’elle, moins il faut appuyer pour que la corde sonne net.',
        ],
        { kind: 'appui', variant: 'bon' },
      ),
      info(
        'Si c’est mal placé',
        [
          'Doigt trop loin de cette frette : la corde grésille, elle vibre contre le métal. Doigt posé dessus : le son est étouffé, la corde ne peut plus vibrer.',
          'Appuie avec le bout du doigt, la partie un peu dure, et pas avec le plat du doigt : à plat, tu touches aussi la corde voisine.',
        ],
        { kind: 'appui', variant: 'erreurs' },
      ),
      info('Ongles courts, doigts qui piquent', [
        'Garde les ongles de la main qui appuie courts : un ongle long empêche le bout du doigt de se poser bien droit sur la corde.',
        'Au début, le bout des doigts peut faire mal. La peau s’épaissit en quelques semaines de pratique régulière, et la gêne disparaît. Si ça fait vraiment mal, fais une pause.',
        'Une douleur au poignet, au pouce ou à l’avant-bras n’est pas normale : arrête-toi. Dix à quinze minutes, souvent, valent mieux qu’une longue séance.',
      ]),
      choice(
        'Tu appuies sur la corde 2, case 1, et le son grésille. Que fais-tu ?',
        'Je rapproche le doigt de la frette',
        [
          ['Je recule le doigt vers le milieu de la case', 'Plus tu es loin de la frette, plus la corde grésille.'],
          ['Je gratte moins fort', 'Le grésillement vient de l’appui, pas de la force du coup.'],
          ['Je pose le doigt juste sur la frette', 'Sur la frette, le son devient étouffé.'],
        ],
        'Un doigt tout près de la frette côté caisse suffit pour un son net.',
        'Regarde où est ton doigt par rapport à la frette du bas.',
        { kind: 'appui', variant: 'loin' },
      ),
      match(
        'Relie chaque problème à sa cause.',
        [
          ['La corde grésille', 'Doigt trop loin de la frette'],
          ['Le son est étouffé', 'Doigt posé sur la frette'],
          ['Une corde voisine sonne mal', 'Doigt trop à plat'],
          ['Le bout des doigts fait mal', 'Normal au début, la peau s’épaissit'],
        ],
        'Grésillement : rapproche le doigt de la frette. Son étouffé : décale-le avant la frette. Corde voisine : appuie avec le bout du doigt. Douleur : ça passe avec la pratique.',
        'Une corde grésille quand elle vibre contre le métal. Elle est étouffée quand elle ne peut plus vibrer. Quelle place du doigt provoque l’un, puis l’autre ?',
      ),
      practice(
        'Teste un appui net',
        [
          'Pose ton index sur la corde 2, case 1, près de la frette du bas. Gratte seulement la corde 2 : le son doit être net.',
          'Si ça grésille, rapproche le doigt de la frette. Si c’est étouffé, éloigne-le un peu. Essaie ensuite avec les autres doigts.',
        ],
        { kind: 'fretboard', frets: 4, marks: [{ string: 2, fret: 1, finger: 1 }] },
      ),
    ],
  },
  {
    id: 'mains-droite',
    universeId: 'mains',
    title: 'La main qui gratte',
    summary: 'Où gratter, comment tenir le médiator, et un premier air à un doigt.',
    minutes: 7,
    steps: [
      info(
        'Où gratter',
        [
          'La main qui gratte passe au-dessus de la rosace, le grand trou rond de la caisse. Le son y est rond et plein.',
          'Près du chevalet, la pièce qui retient les cordes en bas de la caisse, la corde est plus rigide et vibre moins largement : le son devient fin et métallique. Près du manche, il devient sourd et mou. Au-dessus de la rosace, tu obtiens le meilleur équilibre.',
        ],
        { kind: 'parts', highlight: ['rosace'] },
      ),
      info(
        'Pouce ou médiator',
        [
          'Tu peux gratter avec le pouce, ou avec un médiator : une petite pièce de plastique en forme de triangle. Pour commencer, le médiator est souvent plus simple.',
          'Replie l’index, pose le médiator à plat sur son côté, puis recouvre-le avec le pouce. Seule la pointe dépasse : si trop de plastique dépasse, il fléchit et le geste devient imprécis.',
        ],
        { kind: 'mediator' },
      ),
      info('Un poignet souple', [
        'L’avant-bras monte et descend, et le poignet suit sans se raidir, comme quand tu secoues une main mouillée. L’épaule, elle, reste basse et ne bouge presque pas : un petit mouvement est plus rapide, plus précis et fatigue moins.',
        'Ne serre pas le médiator : une main crispée bloque le poignet et accroche les cordes. Un médiator tenu souplement glisse dessus, et le geste reste fluide.',
      ]),
      part(
        'Où places-tu la main qui gratte pour obtenir le son le plus équilibré ?',
        'rosace',
        'Au-dessus de la rosace : plus près du chevalet, le son est fin et métallique ; plus près du manche, il est sourd.',
        'Ni trop près du chevalet, ni trop près du manche : au milieu, au-dessus du grand trou.',
      ),
      choice(
        'Après quelques minutes, ton avant-bras est crispé et le son est dur. Que fais-tu ?',
        'Je desserre le médiator',
        [
          ['Je gratte plus fort', 'Plus fort, tu te crispes encore plus et le son devient plus dur.'],
          ['Je serre mieux le médiator', 'Plus tu serres, plus le son est dur.'],
          ['Je gratte depuis l’épaule', 'Un mouvement parti de l’épaule est ample et lourd : il fatigue vite et manque de précision.'],
        ],
        'Un médiator peu serré et un poignet souple donnent un geste léger et un son rond.',
        'Pense à secouer une main mouillée.',
      ),
      practice(
        'Gratte les cordes à vide',
        [
          'Gratte les 6 cordes à vide, c’est-à-dire sans appuyer avec l’autre main. Va vers le bas : de la corde 6, la plus épaisse, à la corde 1, la plus fine. Compte 1, 2, 3, 4 et donne un coup sur chaque chiffre. Garde le poignet souple.',
          'Écoute : le son doit être régulier, ni trop fort ni trop dur.',
        ],
        { kind: 'strum', pattern: ['D', '-', 'D', '-', 'D', '-', 'D', '-'] },
        40,
      ),
      info(
        'Lire un air, note par note',
        [
          'Un air se joue une note à la fois. Le tableau se lit de gauche à droite : la ligne « Corde » dit quelle corde jouer, la ligne « Case » dit où appuyer. Le 0 veut dire à vide, sans doigt.',
          'Un tiret veut dire : ne rejoue rien, laisse sonner la note d’avant. Les chiffres du haut, 1, 2, 3, 4, sont les battements que tu comptes.',
          'Voici le début d’« Au clair de la lune », une chanson traditionnelle. Il tient sur deux cordes et un seul doigt : le majeur, corde 3, case 2.',
        ],
        AU_CLAIR,
      ),
      practice(
        'Joue « Au clair de la lune »',
        [
          'Joue une seule corde à la fois, vers le bas, avec un petit geste : plus le médiator va loin, plus il risque de toucher la corde voisine.',
          'Garde le majeur au-dessus de la corde 3, même quand il n’appuie pas : moins il s’éloigne, plus il revient vite.',
          'Fredonne les paroles pour tenir le rythme : « Au clair de la lune, mon ami Pierrot ». Si tu n’as pas le temps de changer de corde, ralentis : sous le tableau, règle le tempo, c’est-à-dire la vitesse, sur 50.',
        ],
        AU_CLAIR,
        90,
      ),
    ],
  },
]
