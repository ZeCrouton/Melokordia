import type { Lesson } from '../types'
import { choice, fret, info, match, order, part, picChoice, practice } from './helpers'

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
          'Une guitare se désaccorde vite, surtout quand elle est neuve ou quand la température change. Désaccordée, elle sonne faux, même si tu joues les bons accords.',
          'Accorder, c’est régler chaque corde pour qu’elle donne sa bonne note.',
        ],
        { kind: 'strings' },
      ),
      info(
        'Les mécaniques : tendre ou détendre',
        [
          'Chaque corde est attachée à une mécanique, la petite clé sur la tête de la guitare. En la tournant, tu tends ou tu détends la corde.',
          'Corde plus tendue : note plus aiguë. Corde plus détendue : note plus grave. Tourne tout doucement : un petit mouvement change déjà beaucoup.',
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
        'Tu veux que la note d’une corde devienne plus aiguë. Que fais-tu ?',
        'Je tends la corde avec la mécanique',
        [
          ['Je détends la corde avec la mécanique', 'Détendre la corde rend le son plus grave, pas plus aigu.'],
          ['Je pose un doigt sur la corde', 'Un doigt change la note quand tu joues, mais n’accorde pas la corde.'],
          ['Je gratte plus fort', 'La force du coup ne change pas la note.'],
        ],
        'Plus la corde est tendue, plus la note est aiguë.',
        'Pense à un élastique : plus il est tendu, plus il sonne aigu.',
      ),
      info('Le plus simple : un accordeur gratuit', [
        'Installe une application d’accordeur gratuite sur ton téléphone. Gratte une corde à vide : l’application te dit si la note est trop grave, trop aiguë ou juste.',
        'Si tu ne sais pas dans quel sens tourner la mécanique, tourne un tout petit peu et regarde l’application : si la note monte, c’est que tu tends la corde. Sinon, tourne dans l’autre sens.',
      ]),
      info(
        'L’astuce de la case 5',
        [
          'Sans accordeur, tu peux accorder une corde à partir de la corde d’à côté, si celle-là est déjà juste.',
          'Appuie sur la corde 6, case 5 (le rond sur le schéma) et gratte. La note doit être la même que celle de la corde 5 à vide. Si elles sonnent différemment, tourne la mécanique de la corde 5 jusqu’à ce qu’elles soient identiques.',
          'La même astuce marche de la corde 5 à la corde 4 et de la corde 4 à la corde 3 : case 5. Et aussi de la corde 2 à la corde 1 : case 5.',
        ],
        { kind: 'fretboard', frets: 7, marks: [{ string: 6, fret: 5, label: '5' }] },
      ),
      info(
        'Une seule exception',
        [
          'Pour accorder la corde 2 à partir de la corde 3, appuie à la case 4 et non à la case 5.',
        ],
        { kind: 'fretboard', frets: 7, marks: [{ string: 3, fret: 4, label: '4' }] },
      ),
      fret(
        'Pour accorder la corde 4, appuie sur la corde 5 à la case qui doit sonner comme la corde 4 à vide.',
        7,
        [{ string: 5, fret: 5 }],
        'La case 5 de la corde 5 joue la même note que la corde 4 à vide.',
        'Comme sur le premier schéma : toujours la case 5.',
      ),
      fret(
        'Pour accorder la corde 2, appuie sur la corde 3 à la bonne case.',
        7,
        [{ string: 3, fret: 4 }],
        'C’est l’exception : sur la corde 3, on appuie à la case 4 pour accorder la corde 2.',
        'Relis l’étape « Une seule exception ».',
      ),
      practice('Accorde ta guitare', [
        'Ouvre ton accordeur. Pour chaque corde, de la 6 à la 1 : gratte-la à vide, regarde l’application, tourne doucement la mécanique jusqu’à ce que la note soit juste.',
        'Quand tu as fini la corde 1, reprends la corde 6 : en accordant les autres, elle a pu bouger un peu.',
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
      info(
        'Assis, le dos droit',
        [
          'Assieds-toi sur une chaise sans accoudoirs, le dos droit et les pieds à plat sur le sol.',
          'La caisse de la guitare repose sur ta cuisse, la droite si tu es droitier. Elle touche ton ventre sans être serrée.',
        ],
        { kind: 'posture', variant: 'bon', annotated: true },
      ),
      info(
        'Le manche monte un peu',
        [
          'Le manche pointe légèrement vers le haut. Il ne doit pas tomber vers le sol, ni rester à plat.',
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
      picChoice(
        'Quel dessin montre la bonne position du manche ?',
        ['Le manche un peu levé', { kind: 'posture', variant: 'bon' }],
        [
          ['Le manche à l’horizontale', { kind: 'posture', variant: 'manche-plat' }, 'À plat, ton poignet se tord et se fatigue vite.'],
          ['Le manche vers le sol', { kind: 'posture', variant: 'manche-bas' }, 'Vers le sol, ta main atteint mal les cordes et ton dos se voûte.'],
        ],
        'Un manche un peu levé garde ton poignet naturel et ton dos droit.',
        'Compare avec le dessin de la leçon.',
      ),
      choice(
        'Sur ce dessin, où repose la caisse de la guitare ?',
        'Sur la cuisse',
        [
          ['Sur le sol, entre les pieds', 'Sur le dessin, la caisse est posée plus haut : sur la cuisse.'],
          ['Sur le ventre, sans appui', 'La caisse repose sur la cuisse, elle ne tient pas toute seule contre le ventre.'],
          ['Sur la chaise', 'La chaise est sous la cuisse. La caisse est posée sur la cuisse.'],
        ],
        'La caisse sur la cuisse garde la guitare stable et laisse tes mains libres.',
        'Regarde le dessin : la guitare est posée sur ton genou.',
        { kind: 'posture', variant: 'bon', annotated: true },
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
        'Relis les deux premières étapes.',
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
          'Il sert d’appui, il ne pince pas fort. Ta main doit rester détendue.',
        ],
        { kind: 'pouce', variant: 'derriere' },
      ),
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
      picChoice(
        'Quel dessin montre le pouce bien placé ?',
        ['Le pouce derrière le manche', { kind: 'pouce', variant: 'derriere' }],
        [['Le pouce par-dessus le manche', { kind: 'pouce', variant: 'dessus' }, 'Par-dessus, le pouce gêne les cordes et ta main se crispe.']],
        'Le pouce soutient le manche par derrière et laisse les 4 doigts libres.',
        'Le pouce n’a pas de numéro : il reste de l’autre côté du manche.',
      ),
      choice(
        'Sur ce schéma, quel doigt est posé sur la corde 4 ?',
        'Le doigt 3, l’annulaire',
        [
          ['Le doigt 2, le majeur', 'Le doigt 2 est sur la corde 5, juste à gauche.'],
          ['Le doigt 1, l’index', 'Le doigt 1 n’est pas utilisé dans cet accord.'],
          ['Le pouce', 'Le pouce n’appuie pas sur les cordes : il est derrière le manche.'],
        ],
        'Sur la corde 4, le rond porte le chiffre 3 : c’est l’annulaire.',
        'Lis le chiffre dans le rond de la corde 4.',
        { kind: 'chord', chord: 'Em', hideName: true },
      ),
      practice(
        'Un doigt par case',
        [
          'Pose le doigt 1 sur la corde 1, case 1. Puis le doigt 2 sur la case 2, le doigt 3 sur la case 3 et le doigt 4 sur la case 4, comme sur le schéma.',
          'Compte à voix haute. Le pouce reste derrière le manche, la main reste détendue. Recommence plusieurs fois, sans te presser.',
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
      info(
        'Où poser le doigt dans la case',
        [
          'Une case est l’espace entre deux barres de métal. Place le bout de ton doigt tout près de la barre du bas, du côté de la caisse, sans la toucher (le doigt sur le schéma).',
          'Il suffit alors d’appuyer légèrement pour que la corde sonne net.',
        ],
        { kind: 'appui', variant: 'bon' },
      ),
      info(
        'Si c’est mal placé',
        [
          'Trop loin de cette barre, la corde grésille. Posé sur la barre, le son est étouffé.',
          'Appuie avec le bout du doigt, la partie un peu dure, et pas avec le plat du doigt : à plat, tu touches aussi la corde voisine.',
        ],
        { kind: 'appui', variant: 'loin' },
      ),
      info('Ongles courts, doigts qui piquent', [
        'Garde les ongles de la main qui appuie courts : sinon, ils gênent le bout du doigt.',
        'Au début, le bout des doigts peut faire un peu mal. C’est normal, ça passe avec quelques jours de pratique. Si ça fait vraiment mal, fais une pause.',
      ]),
      picChoice(
        'Quel dessin montre le bon endroit pour le doigt ?',
        ['Près de la barre côté caisse', { kind: 'appui', variant: 'bon' }],
        [
          ['Loin de la barre', { kind: 'appui', variant: 'loin' }, 'Là, il faut appuyer très fort et la corde grésille.'],
          ['Sur la barre', { kind: 'appui', variant: 'sur-barre' }, 'Sur la barre, le son est étouffé.'],
        ],
        'Tout près de la barre côté caisse, sans la toucher : le son est net.',
        'Regarde où est le doigt par rapport à la barre du bas.',
      ),
      picChoice(
        'Sur quel dessin le doigt touche-t-il aussi la corde voisine ?',
        ['Le doigt à plat', { kind: 'appui', variant: 'plat' }],
        [
          ['Le bout du doigt près de la barre', { kind: 'appui', variant: 'bon' }, 'Ici le doigt ne touche qu’une seule corde.'],
          ['Le doigt loin de la barre', { kind: 'appui', variant: 'loin' }, 'Ici aussi le doigt ne touche qu’une seule corde.'],
        ],
        'À plat, le doigt étouffe la corde d’à côté. Il faut appuyer avec le bout du doigt.',
        'Regarde combien de cordes le doigt recouvre.',
      ),
      match(
        'Relie chaque problème à sa cause.',
        [
          ['La corde grésille', 'Doigt trop loin de la barre'],
          ['Le son est étouffé', 'Doigt posé sur la barre'],
          ['Une corde voisine sonne mal', 'Doigt trop à plat'],
          ['Le bout des doigts fait mal', 'Normal au début'],
        ],
        'Grésillement : rapproche le doigt de la barre. Son étouffé : décale-le avant la barre. Corde voisine : appuie avec le bout du doigt. Douleur : ça passe avec la pratique.',
        'Relis les deux premières étapes.',
      ),
      practice(
        'Teste un appui net',
        [
          'Pose ton index sur la corde 2, case 1, près de la barre du bas. Gratte seulement la corde 2 : le son doit être net.',
          'Si ça grésille, rapproche le doigt de la barre. Si c’est étouffé, éloigne-le un peu. Essaie ensuite avec les autres doigts.',
        ],
        { kind: 'fretboard', frets: 4, marks: [{ string: 2, fret: 1, finger: 1 }] },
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
      info(
        'Où gratter',
        [
          'La main qui gratte passe au-dessus de la rosace, le grand trou rond de la caisse. Le son y est rond et plein.',
          'Près du chevalet, en bas, il devient dur. Près du manche, il devient maigre.',
        ],
        { kind: 'parts', highlight: ['rosace'] },
      ),
      info(
        'Pouce ou médiator',
        [
          'Tu peux gratter avec le pouce, ou avec un médiator : une petite pièce de plastique en forme de triangle. Pour commencer, le médiator est souvent plus simple.',
          'Tiens-le entre le pouce et l’index, avec seulement la pointe qui dépasse.',
        ],
        { kind: 'mediator', variant: 'bon' },
      ),
      info('Un poignet souple', [
        'Le mouvement vient du poignet, comme quand tu secoues une main mouillée. Le bras reste calme.',
        'Ne serre pas le médiator : plus tu serres, plus le son est dur.',
      ]),
      part(
        'Touche l’endroit où tu grattes les cordes.',
        'rosace',
        'Oui : on gratte au-dessus de la rosace, là où le son est le plus rond.',
        'C’est le grand trou rond de la caisse.',
      ),
      picChoice(
        'Quel dessin montre la bonne façon de tenir le médiator ?',
        ['Seule la pointe dépasse', { kind: 'mediator', variant: 'bon' }],
        [['Presque tout le médiator dépasse', { kind: 'mediator', variant: 'trop-sort' }, 'Il plie et glisse : tu perds le contrôle de ton geste.']],
        'Seule la pointe dépasse : le médiator est bien tenu et le son est net.',
        'Regarde ce qui dépasse entre les doigts.',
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
          'Gratte les 6 cordes à vide, vers le bas, au rythme de 1, 2, 3, 4 : un coup sur chaque chiffre. Garde le poignet souple.',
          'Écoute : le son doit être régulier, ni trop fort ni trop dur.',
        ],
        { kind: 'strum', pattern: ['D', '-', 'D', '-', 'D', '-', 'D', '-'] },
        40,
      ),
    ],
  },
]
