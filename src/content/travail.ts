import type { StringNo } from '../engine/fretboard'
import type { ChordId } from './chords'
import { ALLER_RETOUR, BASSE, CONTRETEMPS, QUESTION, RELANCE, REPONSE, solo, SYNCOPE } from './lessons/perfectionnement'
import { AU_CLAIR } from './lessons/mains'
import { AMAZING_GRACE, AU_CLAIR_ENTIER, AU_CLAIR_GRILLE, HYMNE_JOIE_FIN, MARIN, MARIN_AIR } from './lessons/chansons'
import { PIMAMI } from './lessons/approfondir'
import { BAS_HAUT, POP_FOLK, TEMPS, TROIS_TEMPS } from './lessons/rythme'
import type { Illustration, Stroke } from './types'

/** Une étape d'un exercice guidé : sa consigne, et la rythmique exacte qui est montrée et jouée pour elle. */
export interface DrillStage {
  title: string
  /** Une ou deux phrases : ce qu'il faut faire pendant cette étape. */
  text: string
  pattern: Stroke[]
  /** L'accord de l'étape, ou un accord par mesure. Absent : cordes à vide. */
  chord?: ChordId | ChordId[]
  /** Nombre de mesures de l'étape. */
  bars: number
}

/** Un exercice de la séance de travail : il se répète guitare en main, pendant un temps donné. */
export interface Drill {
  id: string
  title: string
  /** Présentation courte de l'exercice. Quand il est découpé en étapes, ce sont elles qui portent les consignes. */
  body: string[]
  /** Exercice guidé : les étapes s'enchaînent, le schéma et le son suivent l'étape en cours. */
  stages?: DrillStage[]
  /** Le raisonnement derrière l'exercice, rangé dans un encart repliable, hors de la phase de jeu. */
  why?: string[]
  /** L'élève compte ses changements entre ces deux accords : son chiffre est gardé et remplace le verdict. */
  count?: [ChordId, ChordId]
  /** Ce qu'il faut réussir pour répondre « C'est acquis » : l'application n'entend pas la guitare. */
  goal: string
  illustration?: Illustration
  seconds: number
  /** Métronome proposé d'office pendant le minuteur. */
  click: boolean
  chords: ChordId[]
}

/** L'accord de chaque mesure d'un tour complet des étapes ; `null` : cordes à vide. */
export const barsOf = (stages: DrillStage[]): (ChordId | null)[] =>
  stages.flatMap((st) => {
    const chords = [st.chord ?? null].flat()
    return Array.from({ length: st.bars }, (_, b) => chords[b % chords.length])
  })

/** Un morceau à chanter en jouant. */
export const isSong = (d: Pick<Drill, 'illustration'>) => d.illustration?.kind === 'grille' && !!d.illustration.chant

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
      'Sur la corde 1, joue la case 3, puis la 5, puis la 7, et reviens. Regarde la case visée avant de bouger, puis déplace toute la main d’un seul geste. Si ton manche porte des points, ces trois cases sont marquées.',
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
      'Allume le micro, puis lance le minuteur. Avant de regarder l’écran, écoute la corde et devine si elle est trop grave ou trop aiguë, puis vérifie.',
      'Accorde les six cordes, puis contrôle la corde 6 une seconde fois : la tension des autres a pu la faire bouger.',
    ],
    goal: 'Les six cordes sont justes avant la fin du minuteur.',
    illustration: { kind: 'accordeur' },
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
      'Fais sonner les deux cordes ensemble et écoute le son onduler (« ouah-ouah ») : plus l’ondulation est lente, plus les deux notes sont proches.',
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
      'Sur la corde 1, joue les cases 5, 6, 7 et 8 avec l’index, le majeur, l’annulaire et le petit doigt, une note par battement. Passe ensuite à la corde 2, puis continue jusqu’à la corde 6.',
      'En case 5, l’écart entre les doigts est plus petit et la corde plus souple. Quand c’est facile, décale toute la main d’une case vers la tête : les cases s’élargissent peu à peu.',
      'Laisse chaque doigt posé quand le suivant arrive : la main apprend à s’ouvrir sans bouger. Si elle fatigue, arrête-toi et secoue-la.',
    ],
    goal: 'Les quatre notes s’enchaînent sur chaque corde, sans que la main se déplace.',
    illustration: { kind: 'fretboard', first: 5, frets: 8, marks: [1, 2, 3, 4].map((f) => ({ string: 1 as const, fret: f + 4, finger: f })) },
    seconds: 120,
    click: true,
    chords: [],
  },
  {
    id: 'deux-cordes',
    lessonId: 'mains-doigts',
    title: 'Aller sur une corde, revenir sur l’autre',
    body: [
      'Joue les cases 5, 6, 7 et 8 de la corde 6, une note par battement, puis les cases 8, 7, 6 et 5 de la corde 5. Recommence avec les cordes 4 et 3, puis 2 et 1.',
      'Au retour, pose les quatre doigts avant de jouer, puis retire-les un par un : la note suivante est déjà prête quand tu lèves un doigt.',
    ],
    goal: 'Le passage d’une corde à l’autre ne fait pas de trou entre les notes.',
    illustration: { kind: 'fretboard', first: 5, frets: 8, marks: ([6, 5] as StringNo[]).flatMap((string) => [1, 2, 3, 4].map((f) => ({ string, fret: f + 4, finger: f }))) },
    seconds: 90,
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
    body: ['Gratte les six cordes à vide, vers le bas, un coup par battement.'],
    stages: [
      { title: 'Tous pareils', text: 'Un coup vers le bas à chaque temps. Cherche le même volume et la même durée à chaque coup.', pattern: TEMPS, bars: 4 },
      { title: 'Quatre coups doux', text: 'Même vitesse, mais en jouant doux. Le poignet reste souple.', pattern: TEMPS, bars: 1 },
      { title: 'Quatre coups forts', text: 'Même vitesse, en jouant fort. Le schéma ne change pas : seule ta force de jeu change.', pattern: TEMPS, bars: 1 },
    ],
    why: ['Changer le volume sans changer la vitesse apprend à garder un geste régulier : le poignet reste souple dans les deux cas.'],
    goal: 'Tes coups tombent avec le métronome pendant une minute, même quand le volume change.',
    seconds: 90,
    click: true,
    chords: [],
  },
  {
    id: 'au-clair-memoire',
    lessonId: 'mains-droite',
    title: 'Au clair de la lune, de mémoire',
    body: [
      'Joue l’air une fois en suivant le tableau, puis une fois en regardant seulement ta main, puis une fois en regardant ailleurs. Recommence.',
      'Si tu bloques, chante la suite avant de la chercher : ton oreille connaît déjà l’air, et elle guide tes doigts vers la bonne corde.',
    ],
    goal: 'L’air entier trois fois de suite, sans regarder le tableau ni toucher une corde voisine.',
    illustration: AU_CLAIR,
    seconds: 120,
    click: true,
    chords: [],
  },
  {
    id: 'depart-du-coup',
    lessonId: 'mains-droite',
    title: 'Choisir la corde de départ',
    body: [
      'Gratte vers le bas en partant de la corde 6, quatre fois. Puis quatre fois en partant de la corde 5, et quatre fois en partant de la corde 4. Va toujours jusqu’à la corde 1.',
      'Beaucoup d’accords ne se jouent pas sur les six cordes. Si la main sait d’où partir, les cordes graves ne viennent pas brouiller le son.',
    ],
    goal: 'Quatre coups de suite depuis la corde 4, sans toucher les cordes 5 et 6.',
    illustration: { kind: 'strings' },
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
    body: ['Sans guitare, tape du pied sur chaque battement, et frappe dans tes mains aux moments marqués sur le schéma.'],
    stages: [
      { title: 'Le pied sur chaque temps', text: 'Tape du pied à chaque flèche, sur 1, 2, 3 et 4. Compte à voix haute.', pattern: TEMPS, bars: 4 },
      { title: 'Les mains sur 1 et 3', text: 'Garde le pied sur chaque temps et frappe dans tes mains à chaque flèche, sur le 1 et le 3.', pattern: ['D', '-', '-', '-', 'D', '-', '-', '-'], bars: 4 },
      { title: 'Les mains sur 2 et 4', text: 'Même pied, mais frappe maintenant sur le 2 et le 4 seulement.', pattern: ['-', '-', 'D', '-', '-', '-', 'D', '-'], bars: 4 },
    ],
    why: ['Frapper sur 2 et 4 est plus difficile : l’oreille ne s’appuie plus sur le premier temps, c’est donc à toi de le garder en tête.', 'Ici, la flèche du schéma marque seulement le moment où tu frappes dans tes mains : il n’y a pas de guitare dans cet exercice.'],
    goal: 'Tu passes de « 1 et 3 » à « 2 et 4 » sans que ton pied s’arrête.',
    seconds: 120,
    click: true,
    chords: [],
  },
  {
    id: 'un-deux-quatre',
    lessonId: 'rythme-pulsation',
    title: 'Un coup, deux coups, quatre coups',
    body: ['Gratte les cordes à vide, toujours vers le bas, en faisant varier le nombre de coups par mesure.'],
    stages: [
      { title: 'Un coup par mesure', text: 'Un seul coup, sur le 1. Compte jusqu’à 4 et laisse sonner.', pattern: ['D', '-', '-', '-', '-', '-', '-', '-'], bars: 4 },
      { title: 'Deux coups par mesure', text: 'Un coup sur le 1 et un coup sur le 3. Garde le 2 et le 4 dans ta tête.', pattern: ['D', '-', '-', '-', 'D', '-', '-', '-'], bars: 4 },
      { title: 'Un coup par temps', text: 'Un coup sur chaque chiffre : 1, 2, 3, 4.', pattern: TEMPS, bars: 4 },
    ],
    why: ['Compte jusqu’à 4 du début à la fin, même quand tu ne joues pas : la durée d’un silence se mesure comme celle d’un son. C’est ce qui garde le coup du 1 en place d’une étape à l’autre.'],
    goal: 'Tu passes d’une étape à l’autre et le coup du 1 tombe toujours avec le métronome.',
    seconds: 120,
    click: true,
    chords: [],
  },
  {
    id: 'mesure-muette',
    lessonId: 'rythme-pulsation',
    title: 'Garder le temps dans le silence',
    body: ['Alterne une mesure de quatre coups vers le bas et une mesure de silence, en comptant tout le temps.'],
    stages: [
      { title: 'Joue quatre coups', text: 'Quatre coups vers le bas, un par temps. Juste après le 4, pose la main à plat sur les cordes pour couper le son.', pattern: TEMPS, bars: 1 },
      { title: 'Silence : compte quand même', text: 'Ne joue rien et compte 1, 2, 3, 4 dans ta tête, la main immobile. Au 1 de la mesure suivante, rejoue quatre coups.', pattern: ['-', '-', '-', '-', '-', '-', '-', '-'], bars: 1 },
    ],
    why: ['Couper le son rend le silence audible : sinon les cordes sonnent encore et tu n’entends pas si tu repars trop tôt. On a tendance à repartir trop tôt, parce qu’un silence paraît plus long qu’il n’est.', 'Quand tu tombes juste à chaque fois, décoche le métronome : ton pied devient ton seul repère.'],
    goal: 'Huit reprises de suite exactement sur le 1.',
    seconds: 90,
    click: true,
    chords: [],
  },
  {
    id: 'balancement',
    lessonId: 'rythme-bas-haut',
    title: 'Le balancement, cordes étouffées',
    body: ['Pose la main gauche à plat sur les cordes, sans appuyer (la droite si tu es gaucher) : tu n’entends plus de notes, seulement le frottement.'],
    stages: [
      { title: 'Vers le bas sur les temps', text: 'Gratte vers le bas à chaque temps. Le bras remonte ensuite sans toucher les cordes.', pattern: TEMPS, bars: 2 },
      { title: 'Bas sur les temps, haut sur les « et »', text: 'Gratte maintenant aussi vers le haut entre les temps, sans que le bras change de vitesse.', pattern: BAS_HAUT, bars: 6 },
    ],
    why: ['Sans accord à tenir, toute ton attention va au geste. Écoute l’écart entre les coups : il doit rester identique.'],
    goal: 'Une minute sans accroc, avec des coups vers le haut aussi réguliers que les coups vers le bas.',
    seconds: 120,
    click: true,
    chords: [],
  },
  {
    id: 'simple-double',
    lessonId: 'rythme-bas-haut',
    title: 'Passer des temps aux « et »',
    body: ['Sur les cordes à vide, alterne des mesures avec seulement des coups vers le bas, puis avec des coups vers le bas et vers le haut.'],
    stages: [
      { title: 'Seulement vers le bas', text: 'Un coup vers le bas à chaque temps, rien sur les « et ».', pattern: TEMPS, bars: 4 },
      { title: 'Bas et haut', text: 'Ajoute les coups vers le haut sur les « et ». Le tempo ne change pas.', pattern: BAS_HAUT, bars: 4 },
    ],
    why: ['L’avant-bras ne va pas plus vite dans la deuxième partie : il remontait déjà, sans toucher les cordes. Si tu te sens pressé, c’est qu’il s’arrêtait en bas.'],
    goal: 'On entend deux fois plus de coups, et le tempo n’a pas bougé.',
    seconds: 120,
    click: true,
    chords: [],
  },
  {
    id: 'haut-choisi',
    lessonId: 'rythme-bas-haut',
    title: 'Remonter à vide ou en jouant',
    body: ['Le bras balance en continu ; tu choisis seulement les moments où tu touches les cordes.'],
    stages: [
      { title: 'Tous les temps vers le bas', text: 'Un coup vers le bas à chaque temps. Le bras remonte à vide entre les coups.', pattern: TEMPS, bars: 2 },
      { title: 'Un haut après le 1 et le 3', text: 'Ajoute un coup vers le haut après le 1 et après le 3 seulement. Après le 2 et le 4, la main remonte sans toucher les cordes.', pattern: ['D', 'U', 'D', '-', 'D', 'U', 'D', '-'], bars: 4 },
    ],
    why: ['Presque tous les motifs se construisent ainsi : le geste reste le même, et tu choisis seulement les moments où tu touches les cordes.'],
    goal: 'Une minute sans ajouter de coup après le 2 ou le 4.',
    seconds: 90,
    click: true,
    chords: [],
  },
  {
    id: 'pop-folk',
    lessonId: 'rythme-motifs',
    title: 'Le motif pop-folk sans y penser',
    body: ['Pose {c:Em} et joue le motif en boucle, jusqu’à ce qu’il tourne tout seul.'],
    stages: [
      { title: 'En comptant à voix haute', text: 'Joue le motif sur {c:Em} en comptant « 1 et 2 et 3 et 4 et » à voix haute.', pattern: POP_FOLK, bars: 4, chord: 'Em' },
      { title: 'Sans compter', text: 'Arrête de compter à voix haute, mais continue de compter dans ta tête. La main ne change pas.', pattern: POP_FOLK, bars: 4, chord: 'Em' },
      { title: 'En parlant par-dessus', text: 'Parle ou chante par-dessus pendant que la main joue le motif.', pattern: POP_FOLK, bars: 4, chord: 'Em' },
    ],
    why: ['Quand le motif tourne tout seul pendant que tu parles, c’est qu’il est devenu automatique.'],
    goal: 'Le motif continue pendant que tu parles.',
    seconds: 120,
    click: true,
    chords: ['Em'],
  },
  {
    id: 'motif-morceaux',
    lessonId: 'rythme-motifs',
    title: 'Monter le motif en deux moitiés',
    body: ['Pose {c:Em}. Tu joues chaque moitié du motif seule, puis les deux réunies.'],
    stages: [
      { title: 'Première moitié : 1 et 2 et', text: 'Bas sur le 1, rien sur le « et », bas sur le 2, haut sur le « et ». Ne joue rien sur le 3 et le 4.', pattern: ['D', '-', 'D', 'U', '-', '-', '-', '-'], bars: 4, chord: 'Em' },
      { title: 'Seconde moitié : 3 et 4 et', text: 'Ne joue rien sur le 1 et le 2. Puis rien sur le 3, haut sur son « et », bas sur le 4, haut sur son « et ».', pattern: ['-', '-', '-', '-', '-', 'U', 'D', 'U'], bars: 4, chord: 'Em' },
      { title: 'Les deux réunies', text: 'Joue le motif entier, sans coup sur le 3.', pattern: POP_FOLK, bars: 4, chord: 'Em' },
    ],
    why: ['Une difficulté isolée se règle en quelques minutes ; noyée dans le motif entier, elle se répète à chaque mesure.'],
    goal: 'Quatre mesures entières de suite, sans coup joué sur le 3.',
    seconds: 120,
    click: true,
    chords: ['Em'],
  },
  {
    id: 'motif-changement',
    lessonId: 'rythme-motifs',
    title: 'Garder le motif en changeant d’accord',
    body: ['Joue le motif pop-folk en changeant d’accord à chaque mesure : {c:Em}, {c:Am}, {c:Em}, {c:Am}. La main qui gratte ne s’arrête jamais.'],
    stages: [
      { title: 'Une mesure sur {c:Em}', text: 'Joue le motif sur {c:Em}. Au dernier coup de la mesure, vers le haut, lève les doigts pour être prêt à poser {c:Am} sur le 1.', pattern: POP_FOLK, bars: 1, chord: 'Em' },
      { title: 'Une mesure sur {c:Am}', text: 'Joue le motif sur {c:Am}. Au dernier coup de la mesure, vers le haut, lève les doigts pour être prêt à poser {c:Em} sur le 1.', pattern: POP_FOLK, bars: 1, chord: 'Am' },
    ],
    why: ['Si le dernier coup touche des cordes à vide, on l’entend à peine, et tu gagnes le temps de poser l’accord sur le 1.'],
    goal: 'Quatre tours de grille sans que le motif change au moment du passage.',
    seconds: 120,
    click: true,
    chords: ['Em', 'Am'],
  },
  {
    id: 'accents',
    lessonId: 'rythme-motifs',
    title: 'Faire ressortir le 2 et le 4',
    body: ['Étouffe les cordes avec la main qui appuie. Tu joues en bas-haut et tu donnes plus d’ampleur aux coups du 2 et du 4.'],
    stages: [
      { title: 'Bas-haut régulier', text: 'Joue en bas-haut, tous les coups avec la même force.', pattern: BAS_HAUT, bars: 4 },
      { title: 'Seulement le 2 et le 4', text: 'Ne joue plus que le 2 et le 4. Le bras balance toujours, mais touche les cordes seulement à ces deux moments.', pattern: ['-', '-', 'D', '-', '-', '-', 'D', '-'], bars: 4 },
      { title: 'Bas-haut avec le 2 et le 4 plus forts', text: 'Rejoue en bas-haut. Les coups du 2 et du 4 prennent plus d’ampleur, sans arriver plus tôt. Le schéma est le même qu’à l’étape 1 : la force ne se dessine pas.', pattern: BAS_HAUT, bars: 4 },
    ],
    why: ['Dans beaucoup de chansons, le tambour au son sec de la batterie, la caisse claire, frappe sur le 2 et le 4. Les marquer à la guitare donne le même élan, même quand tu joues seul.'],
    goal: 'En fermant les yeux, tu entends clairement le 2 et le 4 sortir du reste.',
    seconds: 90,
    click: true,
    chords: [],
  },
  {
    id: 'motif-paliers',
    lessonId: 'rythme-motifs',
    title: 'Accélérer par paliers',
    body: ['Pose {c:Em} et règle un tempo où le motif pop-folk est facile.'],
    stages: [
      { title: 'Huit mesures propres', text: 'Joue le motif sur {c:Em} à un tempo où il est facile. Vise huit mesures propres.', pattern: POP_FOLK, bars: 8, chord: 'Em' },
      { title: 'Cinq battements de plus', text: 'Augmente la vitesse de 5 battements par minute, avec le bouton + du tempo, puis rejoue huit mesures propres. Si le geste se crispe ou qu’un coup saute, redescends de 10.', pattern: POP_FOLK, bars: 8, chord: 'Em' },
    ],
    why: ['Répéter un motif raté l’apprend tel quel : on accélère seulement ce qui est déjà juste.'],
    goal: 'Huit mesures propres, 5 battements par minute plus vite que la dernière fois.',
    seconds: 120,
    click: true,
    chords: ['Em'],
  },
  {
    id: 'anticiper',
    lessonId: 'enchainer-changer',
    title: 'Partir avant le temps 1',
    body: ['Quatre coups vers le bas sur {c:Em}, puis quatre sur {c:Am}, et ainsi de suite.'],
    stages: [
      { title: 'Quatre coups sur {c:Em}', text: 'Après le coup du 4, lève les doigts et pose {c:Am} : il doit être en place avant le 1 suivant.', pattern: TEMPS, chord: 'Em', bars: 1 },
      { title: 'Quatre coups sur {c:Am}', text: 'Après le coup du 4, lève les doigts et pose {c:Em} : il doit être en place avant le 1 suivant.', pattern: TEMPS, chord: 'Am', bars: 1 },
    ],
    why: ['Un changement en retard vient presque toujours d’un départ trop tardif, pas de doigts trop lents. Raccourcir un peu le 4 s’entend beaucoup moins qu’un 1 manqué.'],
    goal: 'Huit changements de suite où le coup du 1 sonne net.',
    seconds: 90,
    click: true,
    chords: ['Em', 'Am'],
  },
  {
    id: 'grille-sans-arret',
    lessonId: 'enchainer-grille',
    title: 'Une grille sans jamais s’arrêter',
    body: ['Joue la grille en boucle, un coup vers le bas par temps. Si un accord rate, continue de gratter et rattrape-toi à la mesure suivante.'],
    why: ['Continuer malgré l’erreur est un vrai exercice : en jouant avec quelqu’un, la musique ne t’attendra pas.'],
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
    body: ['Joue la grille un premier tour sans chanter, puis chante ou fredonne par-dessus. Reste sur un coup par temps tant que la voix et la main se gênent.'],
    why: ['Si tu te perds, garde la main qui gratte et reprends le chant au début de la ligne suivante.'],
    goal: 'La chanson va jusqu’au bout, voix et guitare ensemble.',
    illustration: AU_CLAIR_GRILLE,
    seconds: 120,
    click: true,
    chords: ['G', 'D'],
  },
  {
    id: 'morceau-milieu',
    lessonId: 'enchainer-morceau',
    title: 'Repartir du milieu du morceau',
    body: ['Choisis une mesure au hasard dans le schéma et joue la chanson à partir de là, jusqu’à la fin. Recommence avec une autre mesure.'],
    why: ['À force de toujours reprendre au début, on connaît bien les premières mesures et mal les suivantes. Savoir repartir de partout te permet de continuer après une erreur.'],
    goal: 'Tu repars de quatre mesures différentes sans hésiter sur l’accord.',
    illustration: { kind: 'grille', chords: ['G', 'D', 'G', 'G', 'G', 'D', 'G', 'G'], pattern: TEMPS },
    seconds: 90,
    click: true,
    chords: ['G', 'D'],
  },
  {
    id: 'clair-entier',
    lessonId: 'enchainer-morceau',
    title: 'Au clair de la lune, en entier',
    body: [
      'La chanson complète, seize mesures. Les deux premières lignes et la dernière, tu les connais. Travaille d’abord seule la troisième, de « Ma chandelle » à « feu » : {c:D}, {c:Am}, {c:D}, {c:D}.',
      'Enchaîne ensuite le tout, un coup vers le bas par temps, en chantant ou en fredonnant.',
    ],
    why: ['La troisième ligne se joue sans aucun {c:G}, l’accord de repos : cette absence crée une attente, et le retour du premier air y répond. C’est ce contraste qui fait vivre une chanson à deux airs.'],
    goal: 'Les seize mesures sans t’arrêter, avec la voix.',
    illustration: AU_CLAIR_ENTIER,
    seconds: 120,
    click: true,
    chords: ['G', 'D', 'Am'],
  },
  {
    id: 'marin',
    lessonId: 'enchainer-morceau',
    title: 'Drunken Sailor',
    body: [
      'Un chant de marins traditionnel, en anglais, avec deux accords. Deux coups par mesure, sur le 1 et le 3. Quand c’est solide, passe au motif pop-folk et monte le tempo : à bord, il rythmait le travail.',
      'Le refrain se joue sur la même grille : « Way, hay, and up she rises », trois fois, puis « Early in the morning ».',
    ],
    why: ['Ici, l’accord de repos est {c:Em}, un accord mineur. Compare avec « Au clair de la lune », qui se repose sur un accord majeur : la couleur est plus sombre, même quand le tempo est vif.'],
    goal: 'Un couplet et un refrain à la suite, sans ralentir aux changements.',
    illustration: MARIN,
    seconds: 120,
    click: true,
    chords: ['Em', 'D'],
  },
  {
    id: 'trois-temps-changer',
    lessonId: 'enchainer-trois-temps',
    title: 'Changer d’accord à trois temps',
    body: ['Une mesure par accord, trois coups vers le bas. Compte 1, 2, 3 à voix haute et marque un peu plus le 1.'],
    stages: [
      { title: 'Une mesure sur {c:G}', text: 'Trois coups. Après celui du 3, lève les doigts vers {c:C}.', pattern: TROIS_TEMPS, chord: 'G', bars: 1 },
      { title: 'Une mesure sur {c:C}', text: 'Trois coups. Après celui du 3, lève les doigts vers {c:G}.', pattern: TROIS_TEMPS, chord: 'C', bars: 1 },
      { title: 'Une mesure sur {c:G}', text: 'Trois coups. Après celui du 3, lève les doigts vers {c:D}.', pattern: TROIS_TEMPS, chord: 'G', bars: 1 },
      { title: 'Une mesure sur {c:D}', text: 'Trois coups. Après celui du 3, lève les doigts vers {c:G}.', pattern: TROIS_TEMPS, chord: 'D', bars: 1 },
    ],
    why: ['L’habitude des quatre temps pousse à attendre un battement de trop. Compter à voix haute la corrige plus vite que de surveiller sa main.'],
    goal: 'Quatre tours sans ajouter de quatrième temps.',
    seconds: 90,
    click: true,
    chords: ['G', 'C', 'D'],
  },
  {
    id: 'amazing-grace',
    lessonId: 'enchainer-trois-temps',
    title: 'Amazing Grace, en chantant',
    body: [
      'Écoute la note de départ, puis lance le minuteur. Pendant le décompte, chante « A- » sur le 3 : le premier accord tombe sur « ma ».',
      'Joue un coup par temps. Quand la voix et la main ne se gênent plus, ajoute un coup vers le haut après le 2 et après le 3.',
    ],
    why: ['Aux mesures 7 et 8, la voix tient « me » pendant que la guitare continue. Garder les trois coups réguliers à cet endroit évite de repartir trop tôt.'],
    goal: 'Les seize mesures jusqu’au bout, voix et guitare ensemble.',
    illustration: AMAZING_GRACE,
    seconds: 120,
    click: true,
    chords: ['G', 'C', 'D'],
  },
  {
    id: 'joie-fin',
    lessonId: 'enchainer-tablature',
    title: 'Hymne à la joie, la seconde phrase',
    body: [
      'Les trois premières mesures sont celles de la leçon. Seule la dernière change : lis-la avant de jouer, et repère où elle descend.',
      'Joue ensuite les deux phrases à la suite, la première de mémoire.',
    ],
    why: ['La première phrase s’arrête sur {n:9} et reste en suspens ; la seconde finit sur {n:7}, la note de repos. Repérer ce qui se répète divise par deux ce qu’il faut lire.'],
    goal: 'Les deux phrases enchaînées, sans t’arrêter pour chercher une case.',
    illustration: HYMNE_JOIE_FIN,
    seconds: 90,
    click: true,
    chords: [],
  },
  {
    id: 'marin-air',
    lessonId: 'enchainer-tablature',
    title: 'L’air de Drunken Sailor',
    body: [
      'Le début de la mélodie, sur les cordes 2, 3 et 4. Déchiffre une mesure à la fois, sans le métronome, puis remets-le.',
      'Le majeur prend la case 2 et le petit doigt la case 4. Les notes répétées entre deux temps se jouent en remontant.',
    ],
    why: ['Changer de corde en lisant est la vraie difficulté d’une tablature. Nommer la corde avant de jouer, « deux, quatre, trois, deux », prépare la main qui gratte.'],
    goal: 'Les quatre mesures deux fois de suite, sans toucher une corde voisine.',
    illustration: MARIN_AIR,
    seconds: 120,
    click: true,
    chords: [],
  },
  {
    id: 'arpege',
    lessonId: 'progresser-arpeges',
    title: 'Un arpège régulier',
    body: [
      'Pose {c:Em} et joue la basse, corde 6, puis les cordes 3, 2 et 3, une note par battement. Après deux mesures, passe à {c:Am} : la basse devient la corde 5, les autres cordes ne changent pas. Sur le schéma, la case rouge est la basse.',
      'Change d’accord pendant la dernière note, pour que la nouvelle basse tombe sur le temps 1.',
    ],
    goal: 'Les notes ont toutes la même durée, même au moment du changement.',
    illustration: { kind: 'grille', chords: ['Em', 'Em', 'Am', 'Am'], pattern: ['B1', '-', '3', '-', '2', '-', '3', '-'] },
    seconds: 120,
    click: true,
    chords: ['Em', 'Am'],
  },
  {
    id: 'arpege-quatre',
    lessonId: 'progresser-arpeges',
    title: 'Quatre cordes, quatre temps',
    body: [
      'Pose {c:Em} et joue la basse, corde 6, puis les cordes 3, 2 et 1, une note par battement. Après deux mesures, passe à {c:Am} avec la basse sur la corde 5. Sur le schéma, la case rouge est la basse.',
      'Suis le médiator des yeux au début, puis regarde ailleurs : la main doit apprendre l’écart entre la basse et la corde 3, qui est le plus grand saut.',
    ],
    goal: 'Quatre tours de grille sans jouer une corde à la place d’une autre.',
    illustration: { kind: 'grille', chords: ['Em', 'Em', 'Am', 'Am'], pattern: ['B1', '-', '3', '-', '2', '-', '1', '-'] },
    seconds: 90,
    click: true,
    chords: ['Em', 'Am'],
  },
  {
    id: 'doigts-annulaire',
    lessonId: 'progresser-doigts',
    title: 'Majeur et annulaire en alternance',
    body: [
      'Pose {c:Em}. Le majeur joue la corde 2, l’annulaire la corde 1, un doigt par temps. Laisse le pouce posé sur la corde 6, sans la jouer : il stabilise la main.',
      'Compare les deux notes à l’oreille : elles doivent avoir le même poids. C’est l’annulaire qui a besoin d’attention, car il bouge difficilement sans entraîner ses voisins.',
    ],
    goal: 'Huit mesures de suite où l’annulaire s’entend autant que le majeur.',
    illustration: { kind: 'grille', chords: ['Em'], pattern: ['2', '-', '1', '-', '2', '-', '1', '-'], doigts: true },
    seconds: 60,
    click: true,
    chords: ['Em'],
  },
  {
    id: 'doigts-croches',
    lessonId: 'progresser-doigts',
    title: 'L’arpège à huit notes',
    body: [
      'Deux notes par battement, dans cet ordre : pouce, index, majeur, index, annulaire, index, majeur, index. L’index revient une note sur deux, sur la corde 3 ; les autres doigts tournent autour de lui.',
      'Commence sur un seul accord, sans métronome, jusqu’à ce que l’ordre des doigts vienne sans y penser. Lance ensuite la grille.',
    ],
    why: ['Cet arpège tient une mesure entière à quatre temps : il convient à la plupart des chansons lentes que tu accompagnes d’habitude au médiator.'],
    goal: 'Trois tours de grille avec des notes régulières et la basse sur chaque 1.',
    illustration: { kind: 'grille', chords: ['C', 'Am', 'Em', 'G'], pattern: ['B1', '3', '2', '3', '1', '3', '2', '3'], doigts: true },
    seconds: 120,
    click: true,
    chords: ['C', 'Am', 'Em', 'G'],
  },
  {
    id: 'doigts-amazing',
    lessonId: 'progresser-doigts',
    title: 'Amazing Grace, aux doigts',
    body: [
      'La même chanson en arpège : à la place des coups, joue les cordes une par une. À chaque mesure, le pouce joue la basse, puis l’index, le majeur, l’annulaire, le majeur et l’index jouent les cordes 3, 2, 1, 2, 3. Joue d’abord sans chanter.',
      'Chante ensuite par-dessus. Pendant le décompte, « A- » tombe sur le 3, et le pouce entre avec « ma ».',
    ],
    why: ['Le pouce marque chaque 1 : si tu perds le fil, tais les autres doigts et garde seulement la basse jusqu’à la mesure suivante.'],
    goal: 'Les seize mesures jusqu’au bout, sans perdre la basse.',
    illustration: { ...AMAZING_GRACE, pattern: PIMAMI, doigts: true },
    seconds: 150,
    click: true,
    chords: ['G', 'C', 'D'],
  },
  {
    id: 'barre-progressif',
    lessonId: 'progresser-barres',
    title: 'Le barré, de la case 5 à la case 1',
    body: [
      'Couche l’index en case 5 et joue les cordes une par une. Quand elles sonnent toutes, recule d’une case vers la tête, et recommence.',
      'On commence en case 5 parce que la corde y est plus facile à enfoncer : près de la grosse barre du haut, elle résiste davantage. Relâche la main toutes les dix secondes.',
    ],
    goal: 'Cinq cordes sur six sonnent net, une case plus près de la tête que la dernière fois.',
    illustration: { kind: 'fretboard', frets: 6, marks: index(5) },
    seconds: 90,
    click: false,
    chords: [],
  },
  {
    id: 'barre-relacher',
    lessonId: 'progresser-barres',
    title: 'Poser et relâcher le barré',
    body: [
      'Couche l’index en case 5, gratte un coup sur le 1, puis relâche complètement la pression jusqu’à la fin de la mesure, sans quitter les cordes. Recommence à chaque mesure.',
      'Un barré tenu sans pause fatigue vite le pouce et l’avant-bras. Alterner appui et repos te laisse répéter plus longtemps, et apprend à la main à n’appuyer qu’au bon moment.',
    ],
    goal: 'Huit mesures de suite avec un son net sur le 1 et une main détendue ensuite.',
    illustration: { kind: 'fretboard', frets: 6, marks: index(5) },
    seconds: 90,
    click: true,
    chords: [],
  },
  {
    id: 'tierce-chantee',
    lessonId: 'progresser-majeur-mineur',
    title: 'Chanter la note qui change',
    body: [
      'Joue {c:D}, puis la corde 1 seule, et chante cette note : c’est la tierce, celle qui rend l’accord majeur ou mineur. Fais de même avec {c:Dm} : elle descend d’une case, et ta voix avec elle.',
      'Lance ensuite le minuteur et chante la tierce de chaque accord pendant qu’il sonne, sans jouer la corde 1 seule avant.',
    ],
    why: ['On retient mieux un écart que l’on a chanté qu’un écart seulement entendu. Si la note est trop aiguë, chante-la plus bas : même note, autre hauteur de voix.'],
    goal: 'Quatre mesures de suite où ta voix trouve la tierce sans aide.',
    illustration: { kind: 'grille', chords: ['D', 'Dm', 'D', 'Dm'], pattern: ['D', '-', '-', '-', '-', '-', '-', '-'] },
    seconds: 90,
    click: true,
    chords: ['D', 'Dm'],
  },
  {
    id: 'suite-mineure',
    lessonId: 'progresser-majeur-mineur',
    title: 'La même suite, majeure puis mineure',
    body: [
      'Joue {c:A}, {c:D}, {c:E}, {c:A}, puis {c:Am}, {c:Dm}, {c:E}, {c:Am}. Les basses ne changent pas : seul le caractère des accords bascule à la cinquième mesure.',
      '{c:E} reste majeur dans les deux moitiés : c’est lui qui ramène vers le premier accord, et sa tierce rend ce retour plus net.',
    ],
    goal: 'Trois tours sans arrêt, en entendant la bascule avant de regarder la grille.',
    illustration: { kind: 'grille', chords: ['A', 'D', 'E', 'A', 'Am', 'Dm', 'E', 'Am'], pattern: TEMPS },
    seconds: 120,
    click: true,
    chords: ['A', 'D', 'E', 'Am', 'Dm'],
  },
  {
    id: 'suite-sol',
    lessonId: 'progresser-suites',
    title: 'La suite 1, 5, 6, 4 par cœur',
    body: ['Joue {c:G}, {c:D}, {c:Em}, {c:C} en boucle avec le motif pop-folk, en disant le numéro de l’accord au moment où tu le joues.'],
    stages: [
      { title: '{c:G}, accord numéro 1', text: 'Dis « 1 » en posant l’accord, puis joue le motif pop-folk.', pattern: POP_FOLK, chord: 'G', bars: 1 },
      { title: '{c:D}, accord numéro 5', text: 'Dis « 5 » en posant l’accord, puis joue le motif pop-folk.', pattern: POP_FOLK, chord: 'D', bars: 1 },
      { title: '{c:Em}, accord numéro 6', text: 'Dis « 6 » en posant l’accord, puis joue le motif pop-folk.', pattern: POP_FOLK, chord: 'Em', bars: 1 },
      { title: '{c:C}, accord numéro 4', text: 'Dis « 4 » en posant l’accord, puis joue le motif pop-folk.', pattern: POP_FOLK, chord: 'C', bars: 1 },
    ],
    why: ['Associer le numéro au son te permettra de reconnaître cette suite dans une chanson, et de la rejouer dans une autre tonalité.'],
    goal: 'Quatre tours sans regarder la grille, en annonçant chaque numéro.',
    seconds: 120,
    click: true,
    chords: ['G', 'D', 'Em', 'C'],
  },
  {
    id: 'suite-la',
    lessonId: 'progresser-suites',
    title: 'La suite 1, 4, 5 dans deux tonalités',
    body: ['Joue {c:A}, {c:D}, {c:E}, {c:A}, puis la même suite en {c:G} : {c:G}, {c:C}, {c:D}, {c:G}. Enchaîne les deux suites sans t’arrêter.'],
    why: ['Écoute ce qui ne change pas : l’attente sur le 5, le repos sur le 1.'],
    goal: 'Tu passes d’une tonalité à l’autre sans t’arrêter.',
    illustration: { kind: 'grille', chords: ['A', 'D', 'E', 'A', 'G', 'C', 'D', 'G'], pattern: TEMPS },
    seconds: 120,
    click: true,
    chords: ['A', 'D', 'E', 'G', 'C'],
  },
  {
    id: 'septieme-comparer',
    lessonId: 'progresser-septiemes',
    title: 'Avec et sans septième',
    body: [
      'Joue {c:D}, {c:G}, {c:A}, {c:D}, puis la même suite avec {c:A7} à la place de {c:A}. Écoute la différence à l’arrivée sur le dernier {c:D}.',
      'Pour revenir de {c:A7} à {c:D}, laisse l’annulaire sur la corde 2 : il glisse d’une case.',
    ],
    goal: 'Trois tours à temps, avec une corde 3 qui sonne nettement dans {c:A7}.',
    illustration: { kind: 'grille', chords: ['D', 'G', 'A', 'D', 'D', 'G', 'A7', 'D'], pattern: TEMPS },
    seconds: 120,
    click: true,
    chords: ['D', 'G', 'A', 'A7'],
  },
  {
    id: 'blues-la',
    lessonId: 'progresser-septiemes',
    title: 'Un blues en douze mesures',
    body: [
      'Le blues tient souvent en trois lignes de quatre mesures : quatre fois {c:A7} ; deux fois {c:D7}, puis deux fois {c:A7} ; enfin {c:E}, {c:D7}, {c:A7} et {c:E}.',
      'Quatre coups vers le bas par mesure. Suis la ligne où tu es plutôt que de compter jusqu’à douze.',
    ],
    why: ['Ici, les septièmes n’attendent pas forcément un autre accord : elles sont partout, et c’est leur tension qui donne au blues son caractère.', 'Le dernier {c:E} ramène au début. Pour finir, remplace-le par {c:A7}.'],
    goal: 'Deux fois les douze mesures sans t’arrêter ni perdre ta place.',
    illustration: { kind: 'grille', chords: ['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E', 'D7', 'A7', 'E'], pattern: TEMPS },
    seconds: 120,
    click: true,
    chords: ['A7', 'D7', 'E'],
  },
  {
    id: 'contretemps',
    lessonId: 'progresser-contretemps',
    title: 'Tenir les contretemps',
    body: ['Pose {c:Am} et alterne des mesures sur les temps et des mesures sur les « et », sans t’arrêter.'],
    stages: [
      { title: 'Un coup par temps', text: 'Un coup à chaque chiffre : 1, 2, 3, 4.', pattern: TEMPS, chord: 'Am', bars: 4 },
      { title: 'Seulement sur les « et »', text: 'Joue seulement sur les « et », entre les chiffres, vers le haut. Ton pied marque toujours les temps.', pattern: CONTRETEMPS, chord: 'Am', bars: 4 },
    ],
    why: ['Ton pied marque les temps du début à la fin : c’est lui qui t’empêche de glisser.'],
    goal: 'Tu passes des temps aux contretemps sans perdre le métronome.',
    seconds: 120,
    click: true,
    chords: ['Am'],
  },
  {
    id: 'syncope',
    lessonId: 'progresser-contretemps',
    title: 'Le motif syncopé en boucle',
    body: ['Joue le motif syncopé sur {c:G} seul jusqu’à ce qu’il tourne, puis sur la grille entière.'],
    stages: [
      { title: 'Le motif sur {c:G} seul', text: 'Bas sur le 1, haut sur le « et » du 2, haut sur le « et » du 3, bas sur le 4. Répète jusqu’à ce qu’il tourne tout seul.', pattern: SYNCOPE, chord: 'G', bars: 4 },
      { title: 'La grille entière', text: 'Un accord par mesure : {c:G}, {c:D}, {c:Em}, {c:C}. Le motif ne change pas, sans coup ajouté ni oublié.', pattern: SYNCOPE, chord: ['G', 'D', 'Em', 'C'], bars: 4 },
    ],
    why: ['Si un changement casse le motif, reviens à deux accords : {c:G} et {c:D}. Un motif solide sur deux accords vaut mieux qu’une grille hésitante.'],
    goal: 'Deux tours de grille sans coup ajouté ni oublié.',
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
    illustration: { kind: 'grille', chords: ['G', 'C', 'D', 'G'], pattern: POP_FOLK, seul: true },
    seconds: 120,
    click: false,
    chords: ['G', 'C', 'D'],
  },
  {
    id: 'basse-viser',
    lessonId: 'progresser-basse',
    title: 'Viser la basse',
    body: ['Pose {c:C}. Tu joues d’abord seulement les deux basses, la corde 5 puis la corde 4, puis tu ajoutes l’accord entre les deux.'],
    stages: [
      { title: 'Les deux basses seules', text: 'Joue la corde 5 sur le 1, puis la corde 4 sur le 3. Rien d’autre.', pattern: ['B1', '-', '-', '-', 'B2', '-', '-', '-'], chord: 'C', bars: 4 },
      { title: 'Les basses et l’accord', text: 'Ajoute un coup d’accord vers le bas sur le 2 et sur le 4, entre les deux basses.', pattern: BASSE, chord: 'C', bars: 4 },
    ],
    why: ['Pose le côté de la main près du chevalet si tu as du mal à viser : elle garde ainsi un point de repère.'],
    goal: 'Huit mesures sans toucher une corde voisine à la place de la basse.',
    seconds: 120,
    click: true,
    chords: ['C'],
  },
  {
    id: 'basse-grille',
    lessonId: 'progresser-basse',
    title: 'La basse alternée sur une grille',
    body: ['Joue la grille en basse alternée. Avant chaque changement, pense à la corde du prochain temps 1.'],
    why: ['Si l’accord n’est pas prêt à temps, joue quand même la basse : c’est elle qui porte le rythme.'],
    goal: 'Trois tours où chaque temps 1 tombe sur la bonne corde.',
    illustration: { kind: 'grille', chords: ['G', 'C', 'G', 'D'], pattern: BASSE },
    seconds: 120,
    click: true,
    chords: ['G', 'C', 'D'],
  },
  {
    id: 'basse-valse',
    lessonId: 'progresser-basse',
    title: 'Basse, accord, accord',
    body: ['L’accompagnement classique de la valse : la basse seule sur le 1, puis deux coups légers sur les cordes fines, sur le 2 et le 3.'],
    why: ['La basse seule marque le temps fort sans que tu aies à forcer. Une fois le geste en place, essaie-le sur « Amazing Grace ».'],
    goal: 'Quatre tours où chaque 1 est une basse seule, sur la bonne corde.',
    illustration: { kind: 'grille', chords: ['G', 'C', 'G', 'D'], pattern: ['B1', '-', 'D', '-', 'D', '-'] },
    seconds: 120,
    click: true,
    chords: ['G', 'C', 'D'],
  },
  {
    id: 'si-mineur-relache',
    lessonId: 'progresser-si-mineur',
    title: 'Poser et relâcher {c:Bm}',
    body: [
      'Pose {c:Bm}, gratte un coup sur le 1 à partir de la corde 5, puis relâche la pression jusqu’à la fin de la mesure, sans quitter les cordes.',
      'À la mesure suivante, il suffit d’appuyer de nouveau : la main retient la forme sans se fatiguer à la tenir.',
    ],
    goal: 'Huit mesures de suite avec un son net sur le 1 et une corde 6 muette.',
    illustration: { kind: 'chord', chord: 'Bm' },
    seconds: 90,
    click: true,
    chords: ['Bm'],
  },
  {
    id: 'si-mineur-trois',
    lessonId: 'progresser-si-mineur',
    title: 'L’accord 3 en {c:G}',
    body: [
      'En {c:G}, {c:Bm} est l’accord 3. Joue la suite 1, 3, 4, 5 : {c:G}, {c:Bm}, {c:C}, {c:D}.',
      'La basse monte jusqu’à {c:D}, puis le 5 ramène au début. Prépare {c:Bm} dès le quatrième temps de {c:G} : c’est le changement le plus long.',
    ],
    goal: 'Quatre tours sans que le changement vers {c:Bm} ralentisse la main qui gratte.',
    illustration: { kind: 'grille', chords: ['G', 'Bm', 'C', 'D'], pattern: TEMPS },
    seconds: 120,
    click: true,
    chords: ['G', 'Bm', 'C', 'D'],
  },
  {
    id: 'pentatonique',
    lessonId: 'progresser-pentatonique',
    title: 'La gamme, aller et retour',
    body: [
      'Joue la gamme en montant puis en descendant, deux notes par temps. Si une note s’éteint ou grésille, ralentis de 10 battements par minute.',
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
export const PARTNER: Partial<Record<ChordId, ChordId>> = { Am: 'Em', C: 'Am', G: 'C', D: 'G', E: 'Am', A: 'D', Dm: 'Am', F: 'C', A7: 'D', D7: 'G', Bm: 'D' }
/** D'autres changements fréquents, pour les révisions. */
export const MORE_PAIRS: [ChordId, ChordId][] = [['G', 'Em'], ['A', 'E'], ['D', 'Em'], ['C', 'D7'], ['A', 'Bm']]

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
  ['G', 'C', 'D7', 'G'],
  ['D', 'G', 'A7', 'D'],
  ['D', 'A', 'Bm', 'G'],
  ['Bm', 'G', 'D', 'A'],
]
