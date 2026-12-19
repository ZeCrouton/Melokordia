import type { Lesson } from '../types'
import { choice, fret, info, match, order, practice } from './helpers'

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
          'Une guitare se désaccorde vite, surtout quand elle est neuve ou quand la température change. Une guitare désaccordée sonne faux, même si tu joues les bons accords.',
          'Accorder, c’est régler chaque corde pour qu’elle donne sa bonne note.',
        ],
        { kind: 'strings' },
      ),
      info(
        'Les mécaniques : tendre ou détendre',
        [
          'Chaque corde est attachée à une mécanique, la petite clé sur la tête de la guitare. En la tournant, tu tends ou tu détends la corde.',
          'Corde plus tendue : note plus aiguë. Corde plus détendue : note plus grave. Tourne doucement : un petit mouvement change déjà beaucoup.',
        ],
        { kind: 'parts', highlight: ['mecaniques'] },
      ),
      info('Les six notes à retenir', [
        'De la corde 6 à la corde 1, les notes à vide sont : {s6}, {s5}, {s4}, {s3}, {s2}, {s1}.',
        'Répète-les à voix haute en montrant chaque corde du doigt, jusqu’à ce que ce soit automatique.',
      ]),
      choice(
        'Tu veux que la note d’une corde devienne plus aiguë. Que fais-tu ?',
        'Je tends la corde avec la mécanique',
        [
          ['Je détends la corde avec la mécanique', 'Détendre la corde rend le son plus grave, pas plus aigu.'],
          ['Je pose un doigt sur la corde', 'Un doigt change la note en jouant, mais n’accorde pas la corde.'],
          ['Je gratte plus fort', 'La force du coup ne change pas la note.'],
        ],
        'Plus la corde est tendue, plus la note est aiguë.',
        'Pense à un élastique : plus il est tendu, plus il sonne aigu.',
      ),
      fret(
        'Pour accorder la corde 4, appuie sur la corde 5 à la case qui doit sonner comme la corde 4 à vide.',
        7,
        [{ string: 5, fret: 5 }],
        'La case 5 de la corde 5 joue la même note que la corde 4 à vide. Si les deux sonnent pareil, la corde 4 est bien accordée.',
        'C’est la case du deuxième point, comme pour la corde 6.',
      ),
      choice(
        'Pour accorder la corde 2, sur quelle case de la corde 3 appuies-tu ?',
        'La case 4',
        [
          ['La case 5', 'La case 5 marche pour toutes les cordes, sauf pour celle-ci : le Si est une case plus bas.'],
          ['La case 3', 'La case 3 donne une note trop grave : il faut monter d’une case de plus.'],
          ['La case 7', 'La case 7 est beaucoup trop aiguë pour la corde 2.'],
        ],
        'La corde 3 est la seule exception : on appuie à la case 4, et non à la case 5.',
        'C’est l’exception à la règle de la case 5.',
      ),
      practice('Accorde ta guitare', [
        'Utilise un accordeur gratuit, par exemple une application d’accordeur sur ton téléphone. Joue chaque corde à vide, de la 6 à la 1, et tourne doucement la mécanique jusqu’à la bonne note.',
        'Si la corde est trop basse, tends-la. Si elle est trop haute, détends-la un peu, puis remonte.',
      ]),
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
      info('Assis, le dos droit', [
        'Pour commencer, assieds-toi sur une chaise sans accoudoirs, le dos droit et les pieds à plat sur le sol.',
        'La caisse de la guitare repose sur ta cuisse (la droite si tu es droitier). Elle touche ton torse sans être serrée.',
      ]),
      info('Le manche monte un peu', [
        'Le manche pointe légèrement vers le haut, comme une flèche en diagonale. Il ne doit pas tomber vers le sol.',
        'Ton bras qui gratte retient doucement la caisse. Ton épaule reste détendue.',
      ]),
      info('Une main qui appuie, une main qui gratte', [
        'La main qui appuie (la gauche si tu es droitier) tient le manche et pose les doigts sur les cordes.',
        'La main qui gratte (la droite si tu es droitier) passe au-dessus de la rosace.',
      ]),
      choice(
        'Où repose la caisse de la guitare ?',
        'Sur ta cuisse, contre ton torse',
        [
          ['Sur le sol, entre tes pieds', 'Par terre, tu ne peux pas la contrôler et tu te penches en avant.'],
          ['Sur une table', 'Sur une table, tes bras sont trop hauts et tu te fatigues vite.'],
          ['Dans le vide, sans appui', 'Sans appui, la guitare bouge et tes mains se crispent.'],
        ],
        'La caisse sur la cuisse garde la guitare stable, et tes mains sont libres.',
        'Pense à l’endroit où elle est stable et près de toi.',
      ),
      choice(
        'Comment pointe le manche ?',
        'Légèrement vers le haut',
        [
          ['Droit vers le sol', 'Vers le sol, ta main a du mal à atteindre les cordes et ton dos se voûte.'],
          ['À l’horizontale, très bas', 'À plat, ton poignet se tord et se fatigue vite.'],
          ['Vers toi, sur le côté', 'Le manche doit rester devant toi, pas tourné vers ton visage.'],
        ],
        'Un manche un peu levé garde ton poignet naturel et ton dos droit.',
        'Pense à une flèche en diagonale.',
      ),
      match(
        'Relie chaque partie du corps à sa bonne position.',
        [
          ['Le dos', 'Reste droit'],
          ['Les pieds', 'À plat sur le sol'],
          ['La caisse', 'Sur la cuisse'],
          ['Le manche', 'Un peu levé'],
        ],
        'Dos droit, pieds à plat, caisse sur la cuisse, manche un peu levé : c’est la position de base.',
        'Relis les deux premières cartes de la leçon.',
      ),
      practice(
        'Installe-toi',
        [
          'Prends ta guitare et installe-toi comme dans la leçon. Vérifie un point après l’autre : dos droit, pieds à plat, caisse sur la cuisse, manche un peu levé.',
          'Respire, laisse tes épaules descendre.',
        ],
        undefined,
        30,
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
      info('Le pouce reste derrière', [
        'Le pouce n’a pas de numéro : il reste derrière le manche, à peu près en face de ton index ou de ton majeur.',
        'Il sert d’appui, il ne pince pas fort. Ta main doit rester détendue.',
      ]),
      match(
        'Relie chaque numéro à son doigt.',
        [
          ['Doigt 1', 'L’index'],
          ['Doigt 2', 'Le majeur'],
          ['Doigt 3', 'L’annulaire'],
          ['Doigt 4', 'Le petit doigt'],
        ],
        'On compte à partir de l’index : 1 index, 2 majeur, 3 annulaire, 4 petit doigt.',
        'Le 1 est le doigt le plus proche du pouce.',
      ),
      choice(
        'Où se place le pouce ?',
        'Derrière le manche',
        [
          ['Par-dessus le manche, sur les cordes', 'Sur les cordes, il gênerait les autres doigts. Il reste derrière.'],
          ['Sur la caisse', 'La caisse est trop loin : le pouce soutient le manche.'],
          ['Il appuie sur une corde, comme les autres', 'Le pouce n’a pas de numéro : on garde les 4 autres doigts pour les cordes.'],
        ],
        'Le pouce soutient le manche par derrière et laisse les 4 doigts libres.',
        'Il n’a pas de numéro : il reste de l’autre côté du manche.',
      ),
      choice(
        'Sur ce schéma, quel doigt est posé sur la corde 4 ?',
        'Le doigt 3, l’annulaire',
        [
          ['Le doigt 2, le majeur', 'Le doigt 2 est sur la corde 5, juste à gauche.'],
          ['Le doigt 1, l’index', 'Le doigt 1 n’est pas utilisé dans cet accord.'],
          ['Le pouce', 'Le pouce n’appuie pas sur les cordes : il est derrière le manche.'],
        ],
        'Sur la corde 4, le pion porte le chiffre 3 : c’est l’annulaire.',
        'Lis le chiffre dans le pion de la corde 4.',
        { kind: 'chord', chord: 'Em' },
      ),
      practice(
        'Un doigt par case',
        [
          'Pose le doigt 1 sur la corde 1, case 1. Puis le doigt 2 sur la case 2, le doigt 3 sur la case 3 et le doigt 4 sur la case 4.',
          'Compte à voix haute. Le pouce reste derrière le manche, la main reste détendue. Recommence plusieurs fois.',
        ],
        {
          kind: 'fretboard',
          frets: 4,
          marks: [
            { string: 1, fret: 1, finger: 1 },
            { string: 1, fret: 2, finger: 2 },
            { string: 1, fret: 3, finger: 3 },
            { string: 1, fret: 4, finger: 4 },
          ],
        },
        40,
      ),
    ],
  },
  {
    id: 'mains-appuyer',
    universeId: 'mains',
    title: 'Bien appuyer sur une corde',
    summary: 'Le bout du doigt, près de la barre : la clé d’un son net.',
    minutes: 5,
    steps: [
      info('Le bout du doigt, en petite arche', [
        'Appuie avec le bout du doigt, la partie un peu dure, et non avec le plat du doigt. Le doigt arrive presque droit, comme une petite arche.',
        'Ainsi, tu ne touches pas les cordes voisines sans le vouloir.',
      ]),
      info('Près de la barre', [
        'Dans la case, place ton doigt tout près de la barre de métal qui est du côté de la caisse (la barre du bas, sur nos schémas), sans la toucher.',
        'Trop loin de cette barre, la corde grésille. Posé sur la barre, le son est étouffé.',
      ]),
      info('Ongles courts, doigts qui piquent', [
        'Garde les ongles de la main qui appuie courts : sinon, ils gênent le bout du doigt.',
        'Au début, le bout des doigts peut faire un peu mal. C’est normal, ça passe avec quelques jours de pratique. Si ça fait vraiment mal, fais une pause.',
      ]),
      choice(
        'Avec quelle partie du doigt appuies-tu sur la corde ?',
        'Avec le bout du doigt',
        [
          ['Avec le plat du doigt', 'À plat, tu étouffes les cordes voisines.'],
          ['Avec l’ongle', 'L’ongle n’appuie pas assez bien et glisse.'],
          ['Avec le milieu du doigt, replié', 'Replié ainsi, le doigt touche les cordes voisines.'],
        ],
        'Le bout du doigt appuie fort sur une seule corde sans toucher les autres.',
        'Pense à la petite arche.',
      ),
      choice(
        'Où places-tu le doigt dans la case ?',
        'Tout près de la barre côté caisse, sans la toucher',
        [
          ['Sur la barre de métal', 'Sur la barre, le son est étouffé.'],
          ['Au milieu de la case', 'Au milieu, il faut appuyer beaucoup plus fort et le son est moins net.'],
          ['Tout près de la barre côté tête', 'Là, tu es loin de la barre qui fait sonner la note : la corde grésille.'],
        ],
        'Tout près de la barre côté caisse, il suffit d’appuyer légèrement pour avoir un son net.',
        'La barre qui compte est celle du bas de la case, côté caisse.',
      ),
      match(
        'Relie chaque problème à sa cause.',
        [
          ['La corde grésille', 'Doigt trop loin de la barre'],
          ['Le son est étouffé', 'Doigt posé sur la barre'],
          ['Une corde voisine sonne mal', 'Doigt trop à plat'],
          ['Le bout des doigts fait mal', 'Normal au début'],
        ],
        'Grésillement : rapproche le doigt de la barre. Son étouffé : décale-le avant la barre. Corde voisine : relève le doigt en arche. Douleur : ça passe avec la pratique.',
        'Relis les trois premières étapes.',
      ),
      practice(
        'Teste un appui net',
        [
          'Pose ton index sur la corde 2, case 1, près de la barre. Gratte uniquement la corde 2 : le son doit être net.',
          'Si ça grésille, rapproche le doigt de la barre. Si c’est étouffé, éloigne-le un peu de la barre. Essaie ensuite avec les autres doigts.',
        ],
        { kind: 'fretboard', frets: 4, marks: [{ string: 2, fret: 1, finger: 1 }] },
        40,
      ),
    ],
  },
  {
    id: 'mains-droite',
    universeId: 'mains',
    title: 'La main qui gratte',
    summary: 'Où gratter, comment tenir le médiator et garder un poignet souple.',
    minutes: 4,
    steps: [
      info('Où gratter', [
        'La main qui gratte passe au-dessus de la rosace, là où le manche se termine. Le son y est rond et plein.',
        'Près du chevalet, il devient dur. Près de la tête, il devient maigre.',
      ]),
      info('Pouce ou médiator', [
        'Tu peux gratter avec le pouce, ou avec un médiator : une petite pièce de plastique en forme de triangle. Pour commencer, le médiator est souvent plus simple.',
        'Tiens-le entre le pouce et l’index, avec seulement la pointe qui dépasse.',
      ]),
      info('Un poignet souple', [
        'Le mouvement vient du poignet, comme quand tu secoues une main mouillée. Le bras reste calme.',
        'Ne serre pas le médiator : plus tu serres, plus le son est dur.',
      ]),
      choice(
        'Où grattes-tu les cordes ?',
        'Au-dessus de la rosace',
        [
          ['Près de la tête', 'Là-bas, la main qui appuie est déjà au travail et le son est trop maigre.'],
          ['Tout près du chevalet', 'Près du chevalet, le son est dur et pincé.'],
          ['Au milieu du manche', 'Au milieu du manche, tu gênes la main qui appuie.'],
        ],
        'Au-dessus de la rosace, le son est le plus chaud et le plus équilibré.',
        'Pense au grand trou rond.',
      ),
      choice(
        'D’où vient le mouvement pour gratter ?',
        'Du poignet',
        [
          ['De l’épaule', 'Avec l’épaule, tu te fatigues vite et tu manques de précision.'],
          ['Du coude seulement', 'Le coude fait bouger tout le bras : le coup devient lourd.'],
          ['Des doigts crispés', 'Des doigts crispés donnent un son dur et fatiguent la main.'],
        ],
        'Le poignet souple donne un geste léger, régulier et sans fatigue.',
        'Pense à secouer une main mouillée.',
      ),
      order(
        'Remets ces étapes dans l’ordre.',
        [
          'Prendre le médiator entre le pouce et l’index',
          'Laisser dépasser seulement la pointe',
          'Placer la main au-dessus de la rosace',
          'Faire descendre le médiator sur les 6 cordes',
        ],
        'On prend le médiator, on règle la pointe, on place la main, puis on gratte.',
        'Commence par ce qui se passe dans la main, avant de bouger.',
      ),
      practice(
        'Gratte les cordes à vide',
        [
          'Gratte les 6 cordes à vide, vers le bas, au rythme de 1, 2, 3, 4. Garde le poignet souple.',
          'Écoute : le son doit être régulier, ni trop fort ni trop dur.',
        ],
        { kind: 'strum', pattern: ['D', '-', 'D', '-', 'D', '-', 'D', '-'] },
        40,
      ),
    ],
  },
]
