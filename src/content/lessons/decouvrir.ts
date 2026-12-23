import type { Lesson } from '../types'
import { choice, fret, info, part } from './helpers'

export const DECOUVRIR: Lesson[] = [
  {
    id: 'decouvrir-parties',
    universeId: 'decouvrir',
    title: 'Les parties de la guitare',
    summary: 'Ce que fait chaque pièce, et pourquoi tu en as besoin pour jouer et régler ton instrument.',
    minutes: 4,
    steps: [
      info(
        'Trois zones, trois fonctions',
        [
          'Une guitare acoustique, celle qui se joue sans être branchée, a trois zones : la tête en haut, le manche au milieu, la caisse en bas.',
          'La tête sert à régler les cordes, le manche à choisir les notes, la caisse à produire le son. Chaque geste que tu apprendras concerne l’une des trois.',
        ],
        { kind: 'parts' },
      ),
      info(
        'La tête et les mécaniques',
        [
          'Chaque corde est enroulée sur une mécanique, la petite clé fixée sur la tête. La tourner tend ou détend la corde.',
          'Une corde plus tendue donne une note plus aiguë, c’est-à-dire plus haute, comme un sifflement. Une corde moins tendue donne une note plus grave, plus basse, comme le tonnerre. C’est le seul réglage de la guitare dont tu auras besoin au quotidien : c’est ainsi qu’on l’accorde.',
        ],
        { kind: 'parts', highlight: ['tete', 'mecaniques'] },
      ),
      info(
        'Le manche, les frettes et les cases',
        [
          'Les barres de métal qui traversent le manche sont les frettes. L’espace compris entre deux frettes est une case.',
          'Quand tu appuies sur une corde dans une case, la corde vient se poser sur la frette juste après, côté caisse. C’est elle qui l’arrête : la partie qui vibre raccourcit, et la note change. C’est ainsi qu’on joue des notes et des accords. La main qui appuie est la gauche si tu es droitier.',
        ],
        { kind: 'parts', highlight: ['manche', 'frettes'] },
      ),
      info(
        'La caisse, la rosace et le chevalet',
        [
          'Une corde seule fait très peu de bruit. C’est la caisse, creuse, qui amplifie sa vibration. La rosace, le trou rond, laisse vibrer l’air de la caisse et renforce les sons graves.',
          'Le chevalet, collé en bas de la caisse, retient les cordes et transmet leur vibration à la face avant de la caisse.',
        ],
        { kind: 'parts', highlight: ['caisse', 'rosace', 'chevalet'] },
      ),
      part(
        'La corde 3 sonne trop grave. Quelle pièce utilises-tu pour la corriger ?',
        'mecaniques',
        'Les mécaniques règlent la tension de la corde. En la tendant, tu montes la note.',
        'Cherche la pièce qui tend les cordes.',
      ),
      part(
        'Tu appuies sur une corde, dans une case. Quelle pièce arrête la corde et décide de la note ?',
        'frettes',
        'Ton doigt reste dans la case, entre deux frettes, et la corde s’appuie sur la barre de métal juste après. C’est donc la frette, pas le doigt, qui fixe la longueur qui vibre : voilà pourquoi la note est juste même si le doigt n’est pas au millimètre.',
        'Elle se trouve en travers du manche, sous les cordes.',
      ),
      choice(
        'Une guitare électrique débranchée s’entend à peine, alors qu’une guitare acoustique remplit la pièce. D’où vient la différence ?',
        'De la caisse creuse',
        [
          ['Des cordes, plus tendues', 'La tension règle la hauteur de la note, pas son volume.'],
          ['Du manche, plus long', 'Le manche sert à choisir les notes, pas à les amplifier.'],
          ['Des mécaniques, plus solides', 'Elles servent seulement à accorder les cordes.'],
        ],
        'La corde seule est presque silencieuse : la caisse en amplifie la vibration, et la rosace laisse vibrer l’air de la caisse, ce qui renforce les sons graves.',
        'Quelle partie d’une guitare acoustique contient de l’air ?',
      ),
    ],
  },
  {
    id: 'decouvrir-cordes',
    universeId: 'decouvrir',
    title: 'Les six cordes',
    summary: 'Leur numérotation, ce qui fait leur hauteur, et les six notes à vide.',
    minutes: 5,
    steps: [
      info(
        'De la plus fine à la plus épaisse',
        [
          'Ta guitare a six cordes, numérotées de 1 à 6. La corde 1 est la plus fine et donne le son le plus aigu. La corde 6 est la plus épaisse et donne le son le plus grave.',
          'La hauteur d’une corde dépend de deux choses : son épaisseur et sa tension. Plus elle est fine et tendue, plus elle est aiguë.',
          'Regarde tes trois cordes les plus fines : du fil de métal, ce sont des cordes en acier ; du fil de pêche, ce sont des cordes en nylon, au son plus doux. Indique les tiennes dans les Réglages, et les sons de l’application leur ressembleront.',
        ],
        { kind: 'strings' },
      ),
      info(
        'La convention de lecture',
        [
          'Dans Melokordia, comme dans la plupart des méthodes, les schémas montrent le manche de face, guitare debout, tête en haut.',
          'La corde 6 est à gauche, la corde 1 à droite. Quand tu tiens ta guitare en jouant, la corde 6 est celle du haut, la plus proche de ton visage.',
        ],
        { kind: 'strings', highlight: 6 },
      ),
      info(
        'Les notes des cordes à vide',
        [
          'Une corde à vide est une corde grattée sans qu’aucun doigt n’appuie. De la corde 6 à la corde 1, les notes sont : {s6}, {s5}, {s4}, {s3}, {s2}, {s1}.',
          'Les cordes 6 et 1 donnent la même note, {s6}, mais l’une est très grave et l’autre très aiguë. Elles portent le même nom parce que ce sont les mêmes notes, à des hauteurs différentes.',
        ],
        { kind: 'strings' },
      ),
      choice(
        'La corde la plus fine de ta guitare vient de casser. Laquelle demandes-tu au magasin ?',
        'La corde 1, un {s1} aigu',
        [
          ['La corde 6, un {s6} grave', 'La corde 6 porte le même nom de note, mais c’est la plus épaisse, donc la plus grave.'],
          ['La corde 2, un {s2}', 'C’est sa voisine, un peu plus épaisse.'],
          ['La corde 3, un {s3}', 'Elle est au milieu : deux cordes sont plus fines qu’elle.'],
        ],
        'On numérote de la plus fine (1) à la plus épaisse (6). Les cordes 1 et 6 donnent toutes les deux {s1} : c’est le numéro qui évite de les confondre.',
        'Par quelle corde commence la numérotation ?',
      ),
      choice(
        'Un partenaire te dit : « Joue la quatrième corde à vide. » Quelle note entends-tu ?',
        '{s4}',
        [
          ['{s6}', 'C’est la note de la corde 6.'],
          ['{s2}', 'C’est la note de la corde 2.'],
          ['{s3}', 'C’est la note de la corde 3.'],
        ],
        'La corde 4 donne {s4}. Les six notes, de la 6 à la 1 : {s6}, {s5}, {s4}, {s3}, {s2}, {s1}.',
        'Reprends la liste dans l’ordre en comptant depuis la corde 6.',
      ),
    ],
  },
  {
    id: 'decouvrir-manche',
    universeId: 'decouvrir',
    title: 'Le manche et les cases',
    summary: 'Lire un schéma, repérer une case et comprendre pourquoi la note devient plus aiguë vers la caisse.',
    minutes: 5,
    steps: [
      info(
        'Lire un schéma de manche',
        [
          'Les lignes verticales sont les cordes, de la 6 à gauche à la 1 à droite. Les rectangles entre deux barres horizontales sont les cases.',
          'On compte les cases depuis la tête : la case 1 est la première sous la grosse barre du haut. Cette grosse barre s’appelle le sillet.',
        ],
        { kind: 'fretboard', frets: 4, marks: [] },
      ),
      info(
        'Une corde à vide',
        [
          'Une corde grattée sans appui est dite à vide. Sur le schéma, on la repère au-dessus de la grosse barre du haut.',
          'Ici, les cordes 6 et 5 à vide : on lit leur note.',
        ],
        { kind: 'fretboard', frets: 4, names: true, marks: [{ string: 6, fret: 0 }, { string: 5, fret: 0 }] },
      ),
      info(
        'Plus près de la caisse, plus aigu',
        [
          'Chaque case qui te rapproche de la caisse raccourcit la partie de la corde qui vibre. Une corde plus courte vibre plus vite : la note est plus aiguë. D’une case à la suivante, la note monte du plus petit écart possible sur la guitare, qu’on appelle un demi-ton.',
          'Sur la corde 6 : à vide, {s6} ; case 1, {n:5} ; case 2, {n:6} ; case 3, {s3}.',
          'Le signe ♯ se lit « dièse ». Il veut dire « un demi-ton plus aigu » : {n:6} est donc une case après {n:5}.',
        ],
        { kind: 'fretboard', frets: 4, names: true, marks: [{ string: 6, fret: 0 }, { string: 6, fret: 1 }, { string: 6, fret: 2 }, { string: 6, fret: 3 }] },
      ),
      info(
        'Les repères',
        [
          'Les points sur le manche marquent les cases 3, 5, 7 et 9 (la 12 est marquée de deux points). Tu n’as plus besoin de compter chaque fois : tu trouves une case en partant du point le plus proche.',
          'Beaucoup de guitares classiques n’ont pas ces points, ou les portent sur la tranche du manche, visible d’en haut quand tu joues. Si la tienne n’en a aucun, une petite pastille autocollante sur la tranche, en face de la case 5, te donnera le même repère.',
        ],
        { kind: 'fretboard', frets: 9, marks: [] },
      ),
      fret(
        'Tu cherches un air à l’oreille. Corde 1, case 3, la note est trop aiguë d’un demi-ton. Où déplaces-tu le doigt, sur la même corde ?',
        5,
        [{ string: 1, fret: 2 }],
        'Une case vaut un demi-ton, et la note descend quand on se rapproche de la tête : c’est la case 2. Retrouver un air à l’oreille se fait ainsi, en essayant la case d’avant ou celle d’après.',
        'La note descend quand la partie de corde qui vibre s’allonge. La corde 1 est la colonne de droite si tu es droitier, celle de gauche si tu es gaucher.',
      ),
      choice(
        'Sur la même corde, tu joues la case 2, puis la case 7. Comment sonne la deuxième note ?',
        'Plus aiguë que la première',
        [
          ['Plus grave que la première', 'C’est l’inverse : plus on se rapproche de la caisse, plus la note est aiguë.'],
          ['Identique à la première', 'Cinq cases d’écart, c’est cinq demi-tons : la différence s’entend nettement.'],
        ],
        'Case 7, la partie de corde qui vibre est plus courte qu’en case 2, donc la note est plus aiguë.',
        'Pense à la longueur de la corde qui vibre.',
        { kind: 'fretboard', frets: 7, marks: [{ string: 3, fret: 2 }, { string: 3, fret: 7 }] },
      ),
      fret(
        'Sur la corde 6, trouve la case qui donne la note {s3}.',
        5,
        [{ string: 6, fret: 3 }],
        'La case 3 de la corde 6 donne {s3}, la même note que la corde 3 à vide. Retiens que la même note existe à plusieurs endroits du manche.',
        'Une case vaut un demi-ton, et trois demi-tons séparent {s6} de {s3}.',
      ),
    ],
  },
]
