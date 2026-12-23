import { chordById } from '../chords'
import type { ChordId } from '../chords'
import type { ChoiceExercise, Illustration, Lesson, Stroke } from '../types'
import { chord, choice, fret, info, practice } from './helpers'
import { TEMPS, UN_COUP } from './rythme'

/** Univers 6, les leçons ajoutées entre celles de progresser.ts et de perfectionnement.ts, qui les placent dans l'ordre. */

/** Pouce, index, majeur, annulaire : une note par temps. */
const PIMA: Stroke[] = ['B1', '-', '3', '-', '2', '-', '1', '-']
/** L'aller et retour p, i, m, a, m, i : une mesure à trois temps. */
export const PIMAMI: Stroke[] = ['B1', '3', '2', '1', '2', '3']

export const JOUER_AUX_DOIGTS: Lesson = {
  id: 'progresser-doigts',
  universeId: 'progresser',
  title: 'Jouer aux doigts',
  summary: 'Le pouce pour les basses, trois doigts pour les cordes fines : l’arpège sans médiator.',
  minutes: 8,
  steps: [
    info(
      'À chaque doigt sa corde',
      [
        'Laisse le médiator de côté. Le pouce joue les basses, c’est-à-dire les notes graves, sur les cordes 6, 5 et 4. L’index joue la corde 3, le majeur la corde 2 et l’annulaire la corde 1. L’auriculaire ne joue pas.',
        'Avec un médiator, la main saute d’une corde à l’autre. Ici, trois doigts gardent la leur : seul le pouce se déplace quand la basse change.',
        'Ici, on parle de la main qui gratte, et on écrit le nom de chaque doigt en entier. Les chiffres 1 à 4 restent réservés à la main qui appuie. Si tu croises les lettres p, i, m, a sur une partition, ce sont les initiales de ces quatre doigts.',
      ],
      { kind: 'strings', doigts: true },
    ),
    info('Placer la main', [
      'Pose le pouce sur la corde 6, l’index sur la 3, le majeur sur la 2 et l’annulaire sur la 1. C’est la position de départ : chaque doigt touche déjà sa corde, il n’a plus à la chercher.',
      'Tiens le pouce un peu plus près du manche que l’index. Le pouce descend et l’index remonte : au même endroit, ils se cogneraient.',
      'Chaque doigt se replie vers la paume. S’il tire la corde vers l’extérieur, elle revient claquer contre les frettes. Le bout du doigt suffit : les ongles longs changent le son, mais ne sont pas nécessaires.',
    ]),
    practice(
      'Un doigt par temps, sur {c:Em}',
      [
        'Pose {c:Em}. Joue pouce, index, majeur, annulaire, un doigt par temps. Sur le schéma, chaque case donne la corde à jouer, et le mot dessous dit avec quel doigt. La case rouge est la basse.',
        'Va assez lentement pour préparer chaque doigt sur sa corde avant qu’il joue.',
      ],
      { kind: 'grille', chords: ['Em'], pattern: PIMA, doigts: true },
      60,
    ),
    fret(
      'Tu joues {c:D} aux doigts. Touche la corde sur laquelle ton pouce commence.',
      4,
      [{ string: 4, fret: 0 }],
      'Dans {c:D}, la note la plus grave est {s4}, la corde 4 à vide. Le pouce y va, et l’index, le majeur et l’annulaire restent sur les cordes 3, 2 et 1.',
      'Le pouce joue la corde la plus grave de l’accord. Dans {c:D}, deux cordes ne se jouent pas. Une corde à vide se touche au-dessus de la grosse barre.',
    ),
    practice(
      'Le pouce change de corde',
      [
        'Enchaîne {c:Em} et {c:Am}, une mesure chacun. Le pouce passe de la corde 6 à la corde 5 ; les trois autres doigts gardent leur corde.',
        'Vise la basse avant tout : si elle tombe à l’heure, l’arpège tient, même quand une note fine manque.',
      ],
      { kind: 'grille', chords: ['Em', 'Am', 'Em', 'Am'], pattern: PIMA, doigts: true },
      90,
    ),
    choice(
      'Dans ton arpège aux doigts, la corde 1 s’entend toujours moins que les autres. Que travailles-tu ?',
      'L’annulaire, d’abord seul',
      [
        ['Le pouce, pour qu’il joue plus fort', 'Une basse plus forte creuserait encore l’écart avec la corde 1.'],
        ['Le tempo, pour enchaîner plus vite', 'Plus vite, chaque doigt a moins de temps pour se préparer : l’écart resterait, moins facile à entendre.'],
        ['La main qui appuie, pour serrer davantage', 'Une corde mal appuyée grésille ou s’éteint. Ici, la note est claire, seulement trop faible.'],
      ],
      'La corde 1 revient à l’annulaire, souvent le moins indépendant des trois doigts. Quelques notes seul, puis l’arpège entier : il finit par peser autant que les autres.',
      'La note est claire, donc bien appuyée. Quel doigt de l’autre main s’occupe de cette corde ?',
    ),
    info(
      'L’aller et retour',
      [
        'Après l’annulaire, reviens par le majeur puis l’index. L’ordre complet : pouce, index, majeur, annulaire, majeur, index. Cela fait six notes, donc une mesure à trois temps, comptée « 1 et 2 et 3 et ».',
        'Le pouce tombe toujours sur le 1. C’est lui qui fait entendre la valse ; les cinq autres notes restent égales entre elles.',
      ],
      { kind: 'grille', chords: ['Am'], pattern: PIMAMI, doigts: true },
    ),
    practice(
      'L’aller et retour sur trois accords',
      [
        'Joue {c:G}, {c:C}, {c:G}, {c:D}, une mesure chacun. Le pouce va sur la corde 6, puis 5, puis 6, puis 4.',
        'Règle un tempo lent : il y a deux notes par battement. Pendant la dernière note, la main qui appuie part déjà vers l’accord suivant.',
      ],
      { kind: 'grille', chords: ['G', 'C', 'G', 'D'], pattern: PIMAMI, doigts: true },
      120,
    ),
  ],
}

const nth = (pitch: number, semitones: number) => (pitch + semitones) % 12
/** « La tierce de Mi majeur est Sol♯, 4 demi-tons au-dessus de Mi » */
const tierce = (id: ChordId) => {
  const c = chordById(id)
  const n = c.minor ? 3 : 4
  return `la tierce de {c:${id}} est {n:${nth(c.root, n)}}, ${n} demi-tons au-dessus de {n:${c.root}}`
}
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

/** Deux accords à entendre, sans leur nom : majeur ou mineur, l'un après l'autre. */
export function pairQuestion(a: ChordId, b: ChordId): ChoiceExercise {
  const right = [chordById(a).minor, chordById(b).minor]
  const kinds: [string, [boolean, boolean]][] = [
    ['Deux accords majeurs', [false, false]],
    ['Deux accords mineurs', [true, true]],
    ['Un majeur, puis un mineur', [false, true]],
    ['Un mineur, puis un majeur', [true, false]],
  ]
  return {
    type: 'choice',
    prompt: 'Écoute ces deux accords : majeurs ou mineurs ?',
    illustration: { kind: 'ecoute', chords: [a, b] },
    options: kinds.map(([text, [x, y]]) => ({
      text,
      why: x !== right[0] && y !== right[1] ? 'Aucun des deux ne correspond. Réécoute en jugeant d’abord le premier, puis le second.' : x !== right[0] ? 'Le second est juste. Réécoute le premier.' : y !== right[1] ? 'Le premier est juste. Réécoute le second.' : undefined,
    })),
    answer: kinds.findIndex(([, [x, y]]) => x === right[0] && y === right[1]),
    explain: `On entend {c:${a}}, puis {c:${b}}. ${cap(tierce(a))} ; ${tierce(b)}.`,
    hint: 'Juge chaque accord seul, avant de les comparer : sonne-t-il plutôt clair et ouvert, ou plus sombre ?',
  }
}

const RANKS = ['premier', 'deuxième', 'troisième', 'quatrième']

/** Une suite de quatre accords dont un seul est mineur : le retrouver, comme on le fait en cherchant une chanson à l'oreille. */
export function suiteQuestion(chords: ChordId[]): ChoiceExercise {
  const at = chords.findIndex((c) => chordById(c).minor)
  return {
    type: 'choice',
    prompt: 'Dans cette suite, un seul accord est mineur. Lequel ?',
    illustration: { kind: 'ecoute', chords },
    options: RANKS.map((r, i) => ({ text: `Le ${r}`, why: i === at ? undefined : `Le ${r} est majeur. Le mineur se trouve ${i < at ? 'après' : 'avant'} lui.` })),
    answer: at,
    explain: `La suite est ${chords.map((c) => `{c:${c}}`).join(', ')}. Le ${RANKS[at]} est mineur : ${tierce(chords[at])}.`,
    hint: 'Trois accords partagent le même caractère clair. À quel moment la suite s’assombrit-elle ?',
  }
}

export const MAJEUR_MINEUR: Lesson = {
  id: 'progresser-majeur-mineur',
  universeId: 'progresser',
  title: 'Majeur ou mineur, à l’oreille',
  summary: 'Reconnaître le caractère d’un accord sans le voir, pour retrouver une chanson.',
  minutes: 6,
  steps: [
    info(
      'Une seule note les sépare',
      [
        'Passe de {c:E} à {c:Em} : seul l’index se lève. Une seule note change, et tout le caractère de l’accord change avec elle.',
        'Cette note s’appelle la tierce, parce qu’elle est la troisième en comptant à partir de celle qui donne son nom à l’accord. Dans un accord majeur, elle est 4 demi-tons au-dessus de cette note ; dans un accord mineur, 3 seulement.',
      ],
      { kind: 'chords', chords: ['E', 'Em'] },
    ),
    info(
      'Ce que l’oreille cherche',
      [
        'On décrit souvent l’accord majeur comme clair, et l’accord mineur comme plus sombre. C’est un repère d’écoute, pas une règle : une chanson en majeur peut être triste.',
        'Compare {c:A} et {c:Am} : sur la corde 2, la note descend d’une case.',
        'Quand tu cherches une chanson à l’oreille, la basse te donne le plus souvent le nom de l’accord. Entendre s’il est majeur ou mineur te donne le reste.',
      ],
      { kind: 'chords', chords: ['A', 'Am'] },
    ),
    { kind: 'exercise', exercise: pairQuestion('Dm', 'D') },
    { kind: 'exercise', exercise: pairQuestion('G', 'C') },
    { kind: 'exercise', exercise: suiteQuestion(['D', 'G', 'Em', 'A']) },
    choice(
      'Tu retrouves une chanson à l’oreille. La basse est bonne, mais {c:D} sonne trop clair. Quel accord essaies-tu en premier ?',
      '{c:Dm}',
      [
        ['{c:G}', 'Sa basse est {n:7} : tu perdrais celle que tu as déjà trouvée.'],
        ['{c:Em}', 'Il est bien mineur, mais sa basse est {n:4}, pas {n:2}.'],
        ['{c:Am}', 'Il est bien mineur, mais sa basse est {n:9}, pas {n:2}.'],
      ],
      'La basse donne {n:2}, le nom de l’accord. S’il sonne trop clair, sa tierce est trop haute : {c:Dm} garde la basse et baisse cette seule note d’un demi-ton.',
      'La basse ne doit pas bouger. Que reste-t-il à changer ?',
    ),
    practice(
      'Fais entendre la différence',
      [
        'Joue {c:E}, {c:Em}, {c:A}, {c:Am}, un seul coup par mesure, et laisse sonner. Ferme les yeux juste après le coup.',
        'De {c:E} à {c:Em}, lève seulement l’index. De {c:A} à {c:Am}, les trois doigts bougent, mais une seule note change.',
      ],
      { kind: 'grille', chords: ['E', 'Em', 'A', 'Am'], pattern: UN_COUP },
      90,
    ),
  ],
}

export const SEPTIEMES: Lesson = {
  id: 'progresser-septiemes',
  universeId: 'progresser',
  title: '{c:A7} et {c:D7}',
  summary: 'Une note de plus dans l’accord, pour annoncer celui qui suit.',
  minutes: 8,
  steps: [
    info(
      'Un accord qui appelle le suivant',
      [
        'Pose {c:A}, puis lève le majeur : tu obtiens {c:A7}. La corde 3 sonne à vide et ajoute une quatrième note à l’accord, {s3}.',
        'En comptant à partir de {n:9}, {s3} est la septième note : c’est le 7 du nom. Elle crée une tension avec les autres, et l’oreille attend l’accord suivant.',
        'Certaines méthodes utilisent le majeur et l’annulaire. Les cases et le son sont les mêmes ; garder l’index et l’annulaire évite de les déplacer en venant de {c:A}.',
      ],
      { kind: 'chords', chords: ['A', 'A7'] },
    ),
    chord(
      'Place tes doigts pour {c:A7}.',
      'A7',
      'L’index (1) est sur la corde 4, case 2, et l’annulaire (3) sur la corde 2, case 2. Entre les deux, la corde 3 à vide joue la septième, {s3}.',
      'C’est {c:A} sans l’un de ses trois doigts. Lequel appuie sur la corde qui doit sonner {s3} à vide ?',
    ),
    info(
      '{c:D7}, le triangle retourné',
      [
        'Index : corde 2, case 1. Majeur : corde 3, case 2. Annulaire : corde 1, case 2. La pointe du triangle regarde maintenant vers la tête.',
        'Sur la corde 2, {n:2} laisse la place à {n:0}, la septième note à partir de {n:2}. Comme pour {c:D}, on gratte à partir de la corde 4.',
        'En venant de {c:C}, laisse l’index posé : il tient déjà la corde 2, case 1.',
      ],
      { kind: 'chords', chords: ['D', 'D7'] },
    ),
    chord(
      'Place tes doigts pour {c:D7}.',
      'D7',
      'L’index (1) est sur la corde 2, case 1, le majeur (2) sur la corde 3, case 2 et l’annulaire (3) sur la corde 1, case 2.',
      'L’index est au même endroit que dans {c:C}. Les deux autres doigts sont une case plus loin, sur les cordes voisines.',
    ),
    info(
      'Du 5 vers le 1',
      [
        'Dans une suite, la septième se place le plus souvent sur l’accord 5, celui qui crée l’attente. En {c:G}, le 5 est {c:D} : avec {c:D7}, le retour à {c:G} s’entend mieux.',
        'De même, en {c:D}, le 5 est {c:A}, et {c:A7} ramène vers {c:D}.',
      ],
      { kind: 'grille', chords: ['G', 'C', 'D7', 'G'], pattern: TEMPS },
    ),
    choice(
      'Tu joues {c:D}, {c:G}, {c:A}, {c:D}. Tu veux que la fin sonne davantage comme une arrivée. Que changes-tu ?',
      'Je remplace {c:A} par {c:A7}',
      [
        ['Je remplace le dernier {c:D} par {c:D7}', '{c:D7} relance au lieu de conclure : on attendrait encore un accord, {c:G}.'],
        ['Je remplace {c:G} par {c:Em}', 'La suite change de caractère, mais l’accord qui prépare l’arrivée reste le même.'],
        ['Je remplace {c:A} par {c:Am}', 'Tu perds {n:1}, la note qui monte d’un demi-ton vers {n:2} : l’arrivée serait moins nette.'],
      ],
      'L’accord juste avant la fin prépare l’arrivée. La septième de {c:A7}, {n:7}, descend d’un demi-ton vers {n:6}, une note de {c:D} : c’est ce petit pas que l’oreille attend.',
      'Quel accord vient juste avant l’arrivée, et comment renforcer l’attente qu’il crée ?',
    ),
    practice(
      'De {c:A7} à {c:D}',
      [
        'Quatre coups par accord. L’annulaire reste au contact de la corde 2 et glisse de la case 2 à la case 3 : il te guide.',
        'Relâche la pression pendant qu’il glisse, puis pose l’index et le majeur autour de lui.',
      ],
      { kind: 'grille', chords: ['A7', 'D', 'A7', 'D'], pattern: TEMPS },
      90,
    ),
    practice(
      'La suite 1, 4, 5 avec {c:D7}',
      [
        'Joue {c:G}, {c:C}, {c:D7}, {c:G}. De {c:C} à {c:D7}, l’index ne quitte pas la corde 2.',
        'Écoute le retour à {c:G} : la tension de {c:D7} doit se détendre à cet endroit.',
      ],
      { kind: 'grille', chords: ['G', 'C', 'D7', 'G'], pattern: TEMPS },
      90,
    ),
  ],
}

const PETIT_SI_MINEUR: Illustration = {
  kind: 'fretboard',
  frets: 5,
  marks: [
    { string: 4, fret: 4, finger: 3 },
    { string: 3, fret: 4, finger: 4 },
    { string: 2, fret: 3, finger: 2 },
    { string: 1, fret: 2, finger: 1 },
  ],
}

export const SI_MINEUR: Lesson = {
  id: 'progresser-si-mineur',
  universeId: 'progresser',
  title: 'Le {c:Bm} barré, pas à pas',
  summary: 'La forme de {c:Am} deux cases plus loin, puis le barré qui la complète.',
  minutes: 8,
  steps: [
    info(
      'D’abord sur quatre cordes',
      [
        'Avance la forme de {c:Am} de deux cases : chaque note monte de deux demi-tons, et {n:9} devient {n:11}. L’accord devient {c:Bm}.',
        'Annulaire : corde 4, case 4. Petit doigt : corde 3, case 4. Majeur : corde 2, case 3. Index : corde 1, case 2. L’index libère ainsi la place du futur barré.',
        'Toutes les notes de l’accord y sont : tu peux déjà accompagner une chanson, en grattant à partir de la corde 4.',
      ],
      PETIT_SI_MINEUR,
    ),
    practice(
      'Fais sonner les quatre cordes',
      [
        'Pose la version réduite et joue les cordes 4, 3, 2 et 1 une par une. Si la corde 2 s’éteint, redresse le petit doigt : posé une case plus loin sur la corde 3, il la touche sans doute par le côté.',
        'Enlève la main, repose les quatre doigts ensemble, et recommence.',
      ],
      PETIT_SI_MINEUR,
      60,
    ),
    info(
      'Le barré complet',
      [
        'L’index se couche en case 2, de la corde 5 à la corde 1. Les trois autres doigts restent où ils sont.',
        'L’index ne tient à lui seul que les cordes 5 et 1 : sur les trois autres, un doigt appuie plus loin. Et la corde s’enfonce un peu plus facilement en case 2 qu’en case 1. Ce barré demande donc souvent moins de force que {c:F}.',
        'La corde 6 porte une croix : à vide, elle joue {s6}, une note étrangère à l’accord. Laisse le bout de l’index l’effleurer sans appuyer pour qu’elle reste muette.',
      ],
      { kind: 'chord', chord: 'Bm' },
    ),
    choice(
      'Ton {c:Bm} est brouillé dans le grave. Jouées une par une, les cordes 5 à 1 sont pourtant nettes. Que corriges-tu ?',
      'Je fais taire la corde 6',
      [
        ['J’appuie plus fort avec l’index', 'Les cordes 5 à 1 sont déjà nettes : serrer davantage fatigue la main sans rien changer.'],
        ['Je rapproche l’annulaire de la frette', 'Sa corde sonne déjà bien : le défaut vient d’ailleurs.'],
        ['Je gratte à partir de la corde 4', 'Tu perdrais la corde 5, qui joue {n:11}, la note qui donne son nom à l’accord.'],
      ],
      'La corde 6 à vide joue {s6}, qui n’est pas dans {c:Bm} et se mélange à la basse. Le bout de l’index l’effleure, et le grave redevient net.',
      'Toutes les cordes de l’accord vont bien. Laquelle s’entend alors qu’elle ne devrait pas ?',
    ),
    chord(
      'Place tes doigts pour {c:Bm}, avec le barré.',
      'Bm',
      'L’index (1) barre la case 2 de la corde 5 à la corde 1, le majeur (2) est sur la corde 2, case 3, l’annulaire (3) sur la corde 4, case 4 et le petit doigt (4) sur la corde 3, case 4.',
      'C’est la forme de {c:Am} avancée de deux cases, avec l’index couché derrière elle.',
    ),
    fret(
      'Cette forme se déplace, et la corde 5 donne le nom de l’accord. Pour jouer {c:Dm} ainsi, touche la case de la corde 5 où ton index se pose.',
      7,
      [{ string: 5, fret: 5 }],
      'La case 5 de la corde 5 donne {n:2}. L’index posé là, la forme entière sonne {c:Dm} : une autre façon de jouer un accord que tu connais.',
      'En case 2, la corde 5 donne {n:11}. Monte demi-ton par demi-ton jusqu’à {n:2}.',
    ),
    practice(
      'La suite 1, 5, 6, 4 en {c:D}',
      [
        'En {c:D}, l’accord 6 est {c:Bm}. Joue {c:D}, {c:A}, {c:Bm}, {c:G}, quatre coups par accord : c’est la suite que tu connais en {c:G}, dans une autre tonalité.',
        'Si le barré ne sonne pas encore, joue la version sur quatre cordes : garder le rythme compte davantage que l’accord complet.',
      ],
      { kind: 'grille', chords: ['D', 'A', 'Bm', 'G'], pattern: TEMPS },
      120,
    ),
  ],
}
