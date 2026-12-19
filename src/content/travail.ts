import type { StringNo } from '../engine/fretboard'
import type { ChordId } from './chords'
import { ALLER_RETOUR, BASSE, CONTRETEMPS, QUESTION, RELANCE, REPONSE, solo, SYNCOPE } from './lessons/perfectionnement'
import { BAS_HAUT, POP_FOLK, TEMPS } from './lessons/rythme'
import type { Illustration } from './types'

/** Un exercice de la séance de travail : il se répète guitare en main, pendant un temps donné. */
export interface Drill {
  id: string
  title: string
  body: string[]
  /** Ce qu'il faut réussir pour répondre « C'est acquis » : l'application n'entend pas la guitare. */
  goal: string
  illustration?: Illustration
  seconds: number
  /** Métronome proposé d'office pendant le minuteur. */
  click: boolean
  chords: ChordId[]
}

export interface LessonDrill extends Drill {
  lessonId: string
}

const index = (fret: number) => ([6, 5, 4, 3, 2, 1] as StringNo[]).map((string) => ({ string, fret, finger: 1 }))

/**
 * Les exercices propres à une leçon. Ceux qui portent sur un accord (le faire sonner, en changer, le jouer dans une grille)
 * sont construits dans engine/travail.ts à partir des accords connus.
 */
export const LESSON_DRILLS: LessonDrill[] = [
  {
    id: 'cordes-viser',
    lessonId: 'decouvrir-cordes',
    title: 'Viser la bonne corde',
    body: [
      'Dis un numéro de corde au hasard, joue cette corde seule avec le pouce, puis nomme sa note. De la corde 6 à la corde 1 : {s6}, {s5}, {s4}, {s3}, {s2}, {s1}.',
      'Change souvent de corde, et évite de les prendre dans l’ordre : c’est en sautant de l’une à l’autre que la main apprend les distances.',
    ],
    goal: 'Dix fois de suite, tu joues la bonne corde du premier coup et tu la nommes.',
    illustration: { kind: 'strings' },
    seconds: 90,
    click: false,
    chords: [],
  },
  {
    id: 'manche-reperes',
    lessonId: 'decouvrir-manche',
    title: 'Aller droit à la case',
    body: [
      'Sur la corde 1, joue la case 3, puis la 5, puis la 7, et reviens. Regarde le point repère avant de bouger, puis déplace toute la main d’un seul geste.',
      'Le son peut encore grésiller : ici, on travaille la distance. La netteté vient avec la leçon sur l’appui.',
    ],
    goal: 'Ton index arrive dans la bonne case sans tâtonner, dans un sens comme dans l’autre.',
    illustration: { kind: 'fretboard', frets: 7, marks: [3, 5, 7].map((fret) => ({ string: 1 as const, fret, finger: 1 })) },
    seconds: 90,
    click: false,
    chords: [],
  },
  {
    id: 'accorder',
    lessonId: 'decouvrir-accordage',
    title: 'Accorder de plus en plus vite',
    body: [
      'Ouvre ton accordeur. Avant de regarder l’écran, écoute la corde et devine si elle est trop grave ou trop aiguë, puis vérifie.',
      'Accorde les six cordes, puis contrôle la corde 6 une seconde fois : la tension des autres a pu la faire bouger.',
    ],
    goal: 'Les six cordes sont justes avant la fin du minuteur.',
    illustration: { kind: 'strings' },
    seconds: 120,
    click: false,
    chords: [],
  },
  {
    id: 'accorder-oreille',
    lessonId: 'decouvrir-accordage',
    title: 'Comparer deux cordes à l’oreille',
    body: [
      'Joue la corde 6, case 5, puis la corde 5 à vide : les deux notes doivent être identiques. Continue avec les cordes suivantes, toujours en case 5, sauf sur la corde 3 où l’on appuie en case 4.',
      'Fais sonner les deux cordes ensemble et écoute le battement : plus il est lent, plus elles sont proches.',
    ],
    goal: 'Tu dis pour chaque paire si elle est juste, et l’accordeur te donne raison.',
    illustration: { kind: 'fretboard', frets: 5, marks: ([6, 5, 4, 2] as StringNo[]).map((string) => ({ string, fret: 5, label: '5' })).concat({ string: 3, fret: 4, label: '4' }) },
    seconds: 120,
    click: false,
    chords: [],
  },
  {
    id: 'posture',
    lessonId: 'mains-position',
    title: 'Retrouver la position sans réfléchir',
    body: [
      'Pose ta guitare, lève-toi, puis réinstalle-toi. Vérifie dans l’ordre : dos droit, caisse sur la cuisse, manche un peu levé, épaules basses.',
      'Recommence plusieurs fois. Une bonne position prise par habitude t’évite de corriger ton corps pendant que tu joues.',
    ],
    goal: 'Trois fois de suite, la position est bonne du premier coup, sans rien corriger.',
    illustration: { kind: 'posture', variant: 'bon', annotated: true },
    seconds: 60,
    click: false,
    chords: [],
  },
  {
    id: 'quatre-doigts',
    lessonId: 'mains-doigts',
    title: 'Quatre doigts, quatre cases',
    body: [
      'Sur la corde 1, joue les cases 1, 2, 3 et 4 avec l’index, le majeur, l’annulaire et le petit doigt, une note par battement. Passe ensuite à la corde 2, puis continue jusqu’à la corde 6.',
      'Laisse chaque doigt posé quand le suivant arrive : la main apprend à s’ouvrir sans bouger. Si elle fatigue, arrête-toi et secoue-la.',
    ],
    goal: 'Les quatre notes s’enchaînent sur chaque corde, sans que la main se déplace.',
    illustration: { kind: 'fretboard', frets: 4, marks: [1, 2, 3, 4].map((f) => ({ string: 1 as const, fret: f, finger: f })) },
    seconds: 120,
    click: true,
    chords: [],
  },
  {
    id: 'pression',
    lessonId: 'mains-appuyer',
    title: 'Trouver la pression juste',
    body: [
      'Pose un doigt sur la corde 2, case 1, sans appuyer, et joue la corde en boucle. Appuie un peu plus à chaque coup, et arrête-toi dès que la note devient nette.',
      'Garde cette force : appuyer davantage fatigue la main sans améliorer le son. Recommence avec chaque doigt, puis sur d’autres cordes.',
    ],
    goal: 'Chaque doigt donne une note nette du premier coup, sans crisper la main.',
    illustration: { kind: 'fretboard', frets: 4, marks: [{ string: 2, fret: 1, finger: 1 }] },
    seconds: 90,
    click: false,
    chords: [],
  },
  {
    id: 'coups-reguliers',
    lessonId: 'mains-droite',
    title: 'Des coups tous pareils',
    body: [
      'Gratte les six cordes à vide, vers le bas, un coup par battement. Cherche le même volume et la même durée à chaque coup.',
      'Change ensuite le volume sans changer la vitesse : quatre coups doux, quatre coups forts. Le poignet reste souple dans les deux cas.',
    ],
    goal: 'Tes coups tombent avec le métronome pendant une minute, même quand le volume change.',
    illustration: { kind: 'strum', pattern: TEMPS },
    seconds: 90,
    click: true,
    chords: [],
  },
  {
    id: 'huit-de-memoire',
    lessonId: 'accords-memo',
    title: 'Les huit accords de mémoire',
    body: [
      'Dis le nom d’un accord, pose-le, puis gratte-le. Enchaîne avec un autre, dans le désordre : {c:Em}, {c:Am}, {c:C}, {c:G}, {c:D}, {c:E}, {c:A}, {c:Dm}.',
      'Aucun schéma n’est affiché, exprès : chercher dans sa mémoire la renforce davantage que relire. Si l’un d’eux ne revient pas, regarde-le dans l’Explorateur après l’exercice.',
    ],
    goal: 'Chaque accord est en place en moins de cinq secondes.',
    seconds: 120,
    click: false,
    chords: ['Em', 'Am', 'C', 'G', 'D', 'E', 'A', 'Dm'],
  },
  {
    id: 'pulsation',
    lessonId: 'rythme-pulsation',
    title: 'Sentir les temps dans le corps',
    body: [
      'Tape du pied sur chaque battement. Frappe dans tes mains sur 1 et 3 pendant une minute, puis sur 2 et 4.',
      'Frapper sur 2 et 4 est plus difficile : l’oreille ne s’appuie plus sur le premier temps, c’est donc à toi de le garder en tête.',
    ],
    goal: 'Tu passes de « 1 et 3 » à « 2 et 4 » sans que ton pied s’arrête.',
    illustration: { kind: 'strum', pattern: TEMPS },
    seconds: 120,
    click: true,
    chords: [],
  },
  {
    id: 'balancement',
    lessonId: 'rythme-bas-haut',
    title: 'Le balancement, cordes étouffées',
    body: [
      'Pose la main gauche à plat sur les cordes, sans appuyer (la droite si tu es gaucher) : tu n’entends plus de notes, seulement le frottement. Gratte vers le bas sur les temps, vers le haut sur les « et ».',
      'Sans accord à tenir, toute ton attention va au geste. Écoute l’écart entre les coups : il doit rester identique.',
    ],
    goal: 'Une minute sans accroc, avec des coups vers le haut aussi réguliers que les coups vers le bas.',
    illustration: { kind: 'strum', pattern: BAS_HAUT },
    seconds: 120,
    click: true,
    chords: [],
  },
  {
    id: 'pop-folk',
    lessonId: 'rythme-motifs',
    title: 'Le motif pop-folk sans y penser',
    body: [
      'Pose {c:Em} et joue le motif en boucle. Compte à voix haute pendant quatre mesures, puis arrête de compter sans arrêter la main.',
      'Quand il tourne tout seul, parle ou chante par-dessus : si le rythme tient, c’est qu’il est devenu automatique.',
    ],
    goal: 'Le motif continue pendant que tu parles.',
    illustration: { kind: 'strum', pattern: POP_FOLK },
    seconds: 120,
    click: true,
    chords: ['Em'],
  },
  {
    id: 'une-minute',
    lessonId: 'enchainer-changer',
    title: 'Une minute de changements',
    body: [
      'Passe de {c:Em} à {c:Am} autant de fois que possible en une minute, avec un seul coup par accord. Compte chaque accord qui sonne net.',
      'Note ton chiffre quelque part : en le comparant d’une séance à l’autre, tu verras un progrès que l’on ne sent pas d’un jour à l’autre.',
    ],
    goal: 'Vingt accords nets dans la minute, ou plus que la dernière fois.',
    illustration: { kind: 'chords', chords: ['Em', 'Am'] },
    seconds: 60,
    click: false,
    chords: ['Em', 'Am'],
  },
  {
    id: 'grille-sans-arret',
    lessonId: 'enchainer-grille',
    title: 'Une grille sans jamais s’arrêter',
    body: [
      'Joue la grille en boucle, un coup vers le bas par temps. Si un accord rate, continue de gratter et rattrape-toi à la mesure suivante.',
      'Continuer malgré l’erreur est un vrai exercice : en jouant avec quelqu’un, la musique ne t’attendra pas.',
    ],
    goal: 'Quatre tours complets sans que la main droite s’arrête (la gauche si tu es gaucher).',
    illustration: { kind: 'grille', chords: ['Em', 'C', 'G', 'D'], pattern: TEMPS },
    seconds: 120,
    click: true,
    chords: ['Em', 'C', 'G', 'D'],
  },
  {
    id: 'clair-de-la-lune',
    lessonId: 'enchainer-morceau',
    title: 'Au clair de la lune, en chantant',
    body: [
      'Joue la grille une première fois sans chanter, puis chante ou fredonne par-dessus. Reste sur un coup par temps tant que la voix et la main se gênent.',
      'Si tu te perds, garde la main qui gratte et reprends le chant au début de la ligne suivante.',
    ],
    goal: 'La chanson va jusqu’au bout, voix et guitare ensemble.',
    illustration: { kind: 'grille', chords: ['G', 'D', 'G', 'G', 'G', 'D', 'G', 'G'], pattern: TEMPS },
    seconds: 120,
    click: true,
    chords: ['G', 'D'],
  },
  {
    id: 'arpege',
    lessonId: 'progresser-arpeges',
    title: 'Un arpège régulier',
    body: [
      'Pose {c:Em} et joue les cordes 6, 3, 2, puis 3, une note par battement. Après quatre tours, passe à {c:Am} : la basse devient la corde 5, les autres cordes ne changent pas.',
      'Change d’accord pendant la dernière note, pour que la nouvelle basse tombe sur le temps 1.',
    ],
    goal: 'Les notes ont toutes la même durée, même au moment du changement.',
    illustration: { kind: 'chords', chords: ['Em', 'Am'] },
    seconds: 120,
    click: true,
    chords: ['Em', 'Am'],
  },
  {
    id: 'barre-progressif',
    lessonId: 'progresser-barres',
    title: 'Le barré, de la case 5 à la case 1',
    body: [
      'Couche l’index en case 5 et joue les cordes une par une. Quand elles sonnent toutes, descends d’une case vers la tête, et recommence.',
      'On commence en case 5 parce que la corde y est plus facile à enfoncer : près de la grosse barre du haut, elle résiste davantage. Relâche la main toutes les dix secondes.',
    ],
    goal: 'Cinq cordes sur six sonnent net, une case plus bas que la dernière fois.',
    illustration: { kind: 'fretboard', frets: 6, marks: index(5) },
    seconds: 90,
    click: false,
    chords: [],
  },
  {
    id: 'suite-sol',
    lessonId: 'progresser-suites',
    title: 'La suite 1, 5, 6, 4 par cœur',
    body: [
      'Joue {c:G}, {c:D}, {c:Em}, {c:C} en boucle. Dis le numéro de l’accord au moment où tu le joues : 1, 5, 6, 4.',
      'Associer le numéro au son te permettra de reconnaître cette suite dans une chanson, et de la rejouer dans une autre tonalité.',
    ],
    goal: 'Quatre tours sans regarder la grille, en annonçant chaque numéro.',
    illustration: { kind: 'grille', chords: ['G', 'D', 'Em', 'C'], pattern: POP_FOLK },
    seconds: 120,
    click: true,
    chords: ['G', 'D', 'Em', 'C'],
  },
  {
    id: 'suite-la',
    lessonId: 'progresser-suites',
    title: 'La suite 1, 4, 5 dans deux tonalités',
    body: [
      'Joue {c:A}, {c:D}, {c:E}, {c:A} pendant une minute, puis la même suite en {c:G} : {c:G}, {c:C}, {c:D}, {c:G}.',
      'Écoute ce qui ne change pas : l’attente sur le 5, le repos sur le 1.',
    ],
    goal: 'Tu passes d’une tonalité à l’autre sans t’arrêter.',
    illustration: { kind: 'grille', chords: ['A', 'D', 'E', 'A'], pattern: TEMPS },
    seconds: 120,
    click: true,
    chords: ['A', 'D', 'E', 'G', 'C'],
  },
  {
    id: 'contretemps',
    lessonId: 'progresser-contretemps',
    title: 'Tenir les contretemps',
    body: [
      'Pose {c:Am}. Joue quatre mesures avec un coup par temps, puis quatre mesures seulement sur les « et ». Alterne sans t’arrêter.',
      'Ton pied marque les temps du début à la fin : c’est lui qui t’empêche de glisser.',
    ],
    goal: 'Tu passes des temps aux contretemps sans perdre le métronome.',
    illustration: { kind: 'strum', pattern: CONTRETEMPS, chord: 'Am' },
    seconds: 120,
    click: true,
    chords: ['Am'],
  },
  {
    id: 'syncope',
    lessonId: 'progresser-contretemps',
    title: 'Le motif syncopé en boucle',
    body: [
      'Joue le motif syncopé sur {c:G} seul jusqu’à ce qu’il tourne, puis sur la grille entière.',
      'Si un changement casse le motif, reviens à deux accords : {c:G} et {c:D}. Un motif solide sur deux accords vaut mieux qu’une grille hésitante.',
    ],
    goal: 'Deux tours de grille sans coup ajouté ni oublié.',
    illustration: { kind: 'grille', chords: ['G', 'D', 'Em', 'C'], pattern: SYNCOPE },
    seconds: 120,
    click: true,
    chords: ['G', 'D', 'Em', 'C'],
  },
  {
    id: 'capodastre',
    lessonId: 'progresser-capodastre',
    title: 'La même grille à trois hauteurs',
    body: [
      'Joue la grille sans capodastre, puis en case 2, puis en case 4. À chaque fois, trouve le vrai nom du premier accord : une case vaut un demi-ton.',
      'Pose la pince, vérifie les six cordes, puis joue : le geste entier doit prendre moins de dix secondes. Sans capodastre, joue la grille et annonce les noms de mémoire.',
    ],
    goal: 'Tu trouves les trois noms, {n:7}, {n:9} et {n:11}, sans compter sur tes doigts.',
    illustration: { kind: 'grille', chords: ['G', 'C', 'D', 'G'], pattern: POP_FOLK },
    seconds: 120,
    click: false,
    chords: ['G', 'C', 'D'],
  },
  {
    id: 'basse-viser',
    lessonId: 'progresser-basse',
    title: 'Viser la basse',
    body: [
      'Pose {c:C}. Joue seulement les deux basses, sans l’accord : corde 5, corde 4, une note par temps. Quand elles tombent juste, ajoute l’accord entre les deux.',
      'Pose le côté de la main près du chevalet si tu as du mal à viser : elle garde ainsi un point de repère.',
    ],
    goal: 'Huit mesures sans toucher une corde voisine à la place de la basse.',
    illustration: { kind: 'strum', pattern: BASSE, chord: 'C' },
    seconds: 120,
    click: true,
    chords: ['C'],
  },
  {
    id: 'basse-grille',
    lessonId: 'progresser-basse',
    title: 'La basse alternée sur une grille',
    body: [
      'Joue la grille en basse alternée. Avant chaque changement, pense à la corde du prochain temps 1 : 6 pour {c:G}, 5 pour {c:C}, 4 pour {c:D}.',
      'Si l’accord n’est pas prêt à temps, joue quand même la basse : c’est elle qui porte le rythme.',
    ],
    goal: 'Trois tours où chaque temps 1 tombe sur la bonne corde.',
    illustration: { kind: 'grille', chords: ['G', 'C', 'G', 'D'], pattern: BASSE },
    seconds: 120,
    click: true,
    chords: ['G', 'C', 'D'],
  },
  {
    id: 'pentatonique',
    lessonId: 'progresser-pentatonique',
    title: 'La gamme, aller et retour',
    body: [
      'Joue la gamme en montant puis en descendant, deux notes par temps. Si une note s’éteint ou grésille, baisse le tempo de 10.',
      'Quand elle est nette, pars d’une autre corde que la 6 : tu apprendras la position, et pas seulement la suite de gestes.',
    ],
    goal: 'Un aller et retour net, sans regarder le schéma.',
    illustration: solo(ALLER_RETOUR),
    seconds: 120,
    click: true,
    chords: [],
  },
  {
    id: 'solo',
    lessonId: 'progresser-pentatonique',
    title: 'Inventer la suite d’une mélodie',
    body: [
      'Un solo ressemble souvent à un dialogue : quelques notes posent une question, les suivantes y répondent. La question semble rester en suspens, la réponse donne l’impression que c’est fini.',
      'Joue la première mesure telle qu’elle est écrite : c’est la question. Laisse un court silence, puis invente ta réponse avec les notes de la gamme. Les mesures suivantes te donnent un exemple.',
      'Termine ta réponse sur {n:9}, la note de repos de cette gamme. Recommence avec une réponse différente à chaque fois.',
    ],
    goal: 'Trois réponses différentes, qui se terminent toutes sur {n:9}.',
    illustration: solo([...QUESTION, ...REPONSE, ...RELANCE, ...REPONSE]),
    seconds: 120,
    click: true,
    chords: [],
  },
]

/** L'accord avec lequel travailler chaque accord en premier : un enchaînement fréquent, ou qui garde des doigts en place. */
export const PARTNER: Partial<Record<ChordId, ChordId>> = { Am: 'Em', C: 'Am', G: 'C', D: 'G', E: 'Am', A: 'D', Dm: 'Am', F: 'C' }
/** D'autres changements fréquents, pour les révisions. */
export const MORE_PAIRS: [ChordId, ChordId][] = [['G', 'Em'], ['A', 'E'], ['D', 'Em']]

/** De petites grilles à jouer en fin de séance, de la plus simple à la plus riche. */
export const GRILLES: ChordId[][] = [
  ['Em', 'Am', 'Em', 'Am'],
  ['C', 'Am', 'Em', 'Am'],
  ['G', 'Em', 'C', 'G'],
  ['G', 'C', 'D', 'G'],
  ['G', 'D', 'Em', 'C'],
  ['Am', 'E', 'Am', 'E'],
  ['Am', 'G', 'C', 'E'],
  ['A', 'D', 'A', 'E'],
  ['Am', 'Dm', 'E', 'Am'],
  ['C', 'Am', 'Dm', 'G'],
  ['C', 'F', 'G', 'C'],
  ['Am', 'F', 'C', 'G'],
]
