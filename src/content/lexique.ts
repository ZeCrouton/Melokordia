/** Les mots de la guitare, expliqués sans supposer que l'on connaît les autres. `find` : les formes sous lesquelles le mot apparaît dans les textes. */
export interface Mot {
  mot: string
  find: string
  sens: string
}

export const LEXIQUE: Mot[] = [
  { mot: 'Accord', find: 'accords?', sens: 'Plusieurs notes jouées ensemble. C’est ce qui sert à accompagner une chanson.' },
  { mot: 'Accord majeur, accord mineur', find: 'accords? (?:majeurs?|mineurs?)|mineurs?', sens: 'Les deux grandes familles d’accords. Le majeur sonne plutôt clair, le mineur plutôt sombre. Une seule note les sépare.' },
  { mot: 'Aigu, grave', find: 'aiguë?s?|graves?', sens: 'Une note aiguë est haute, comme un sifflement. Une note grave est basse, comme le tonnerre. La corde 1 est la plus aiguë, la corde 6 la plus grave.' },
  { mot: 'Arpège', find: 'arpèges?', sens: 'Les notes d’un accord jouées une par une, au lieu de toutes ensemble.' },
  { mot: 'Barré', find: 'barrée?s?', sens: 'L’index couché en travers de plusieurs cordes, pour appuyer sur toutes à la fois dans la même case.' },
  { mot: 'Basse', find: 'basses?', sens: 'La note la plus grave de l’accord, jouée sur une corde épaisse. C’est le plus souvent celle qui donne son nom à l’accord.' },
  { mot: 'Capodastre', find: 'capodastre|capo', sens: 'Une pince qui appuie sur toutes les cordes dans une même case. Tout ce que tu joues devient plus aigu, sans changer la position de tes doigts.' },
  { mot: 'Case', find: 'cases?', sens: 'L’espace entre deux frettes, où l’on pose le doigt. La case 1 est la plus proche de la tête de la guitare.' },
  { mot: 'Chevalet', find: 'chevalet', sens: 'La pièce collée en bas de la caisse, qui retient les cordes.' },
  { mot: 'Contretemps', find: 'contretemps', sens: 'Le moment entre deux temps, celui que l’on compte « et » : 1 et 2 et 3 et 4 et.' },
  { mot: 'Corde à vide', find: 'à vide', sens: 'Une corde que l’on gratte sans appuyer dessus. Attention : « la main passe à vide » veut dire qu’elle passe sans toucher les cordes.' },
  { mot: 'Demi-ton', find: 'demi-tons?', sens: 'Le plus petit écart entre deux notes sur la guitare : d’une case à la suivante.' },
  { mot: 'Dièse (♯)', find: 'dièses?|♯', sens: 'Un signe qui veut dire « un demi-ton plus aigu ». Fa♯ (F♯) se joue une case après Fa (F), vers la caisse.' },
  { mot: 'Frette', find: 'frettes?', sens: 'Une barre de métal en travers du manche. Quand tu appuies, la corde se pose sur elle, et c’est ce qui fixe la note.' },
  { mot: 'Gamme', find: 'gammes?|pentatonique', sens: 'Un groupe de notes qui vont bien ensemble, dans lequel on choisit pour jouer une mélodie. La gamme pentatonique en a cinq.' },
  { mot: 'Grille', find: 'grilles?', sens: 'La liste des accords d’une chanson, dans l’ordre. Une case de la grille dure une mesure.' },
  { mot: 'Mécanique', find: 'mécaniques?', sens: 'La petite clé sur la tête de la guitare. Il y en a une par corde : la tourner tend ou détend la corde.' },
  { mot: 'Médiator', find: 'médiator', sens: 'Une petite pièce de plastique en forme de triangle, tenue entre le pouce et l’index, pour gratter les cordes.' },
  { mot: 'Mesure', find: 'mesures?', sens: 'Un groupe de temps qui se répète, le plus souvent quatre : 1, 2, 3, 4, puis on recommence.' },
  { mot: 'Métronome', find: 'métronome', sens: 'Un outil qui fait un clic régulier, à la vitesse que tu choisis, pour t’aider à ne pas accélérer ni ralentir.' },
  { mot: 'Motif, rythmique', find: 'motifs?|rythmiques?', sens: 'Une suite de coups vers le bas et vers le haut, que l’on répète à chaque mesure.' },
  { mot: 'Motif pop-folk', find: 'pop-folk', sens: 'Bas sur le 1, bas puis haut autour du 2, rien sur le 3, haut juste après, puis bas et haut autour du 4. On l’entend dans beaucoup de chansons.' },
  { mot: 'Rosace', find: 'rosace', sens: 'Le grand trou rond au milieu de la caisse. C’est au-dessus que l’on gratte.' },
  { mot: 'Septième', find: 'septièmes?', sens: 'Une note ajoutée à l’accord, qui donne envie d’entendre l’accord suivant. On l’écrit avec un 7, comme dans La7 (A7).' },
  { mot: 'Sillet', find: 'sillet|grosse barre', sens: 'La grosse barre en haut du manche, juste avant la tête. Les cordes à vide vibrent à partir d’elle.' },
  { mot: 'Syncope', find: 'syncop\\p{L}*', sens: 'Un coup joué entre deux temps, juste après ou avant un temps laissé vide. Cette surprise donne de l’élan.' },
  { mot: 'Tablature', find: 'tablatures?', sens: 'Une façon d’écrire la musique pour la guitare : six lignes pour les six cordes, et des chiffres pour les cases.' },
  { mot: 'Tempo', find: 'tempo|battements par minute|BPM', sens: 'La vitesse de la musique, en battements par minute (BPM). À 60, il y a un battement par seconde.' },
  { mot: 'Temps, battement', find: 'temps|battements?', sens: 'Le pouls régulier de la musique, celui que tu marques avec le pied. On les compte 1, 2, 3, 4.' },
  { mot: 'Tierce', find: 'tierces?', sens: 'La note qui décide si un accord est majeur ou mineur.' },
  { mot: 'Tonalité', find: 'tonalités?', sens: 'La famille de notes et d’accords d’un morceau. Elle porte le nom de l’accord où la musique semble arrivée.' },
]

const FORMS = LEXIQUE.map((m) => ({ m, re: new RegExp(`(?<![\\p{L}-])(?:${m.find})(?![\\p{L}-])`, 'iu') }))

/** Les mots du lexique présents dans ces textes, dans l'ordre où on les lit. */
export function motsDe(texts: string[]): Mot[] {
  // {c:Em} et {n:5} deviennent des noms de notes : ils n'annoncent aucun mot à expliquer.
  const text = texts.join('\n').replace(/\{[^}]*\}/g, '')
  return FORMS.map(({ m, re }) => ({ m, at: text.search(re) })).filter((x) => x.at >= 0).sort((a, b) => a.at - b.at).map((x) => x.m)
}
