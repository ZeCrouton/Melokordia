const FAMILIES = [
  ['Reconnaissance visuelle', 'Retrouver une corde, une frette, un accord ou un doigt.'],
  ['Placement des doigts', 'Poser un doigt au bon endroit sur le manche virtuel.'],
  ['Mémorisation des accords', 'Reconstituer un diagramme à partir du nom, et l’inverse.'],
  ['Rythmes', 'Reproduire une suite de flèches vers le bas et vers le haut.'],
  ['Changements d’accords', 'Passer d’un accord à l’autre dans un temps qui diminue.'],
  ['Jeux de mémoire', 'Notes des cordes, séquences rythmiques, erreurs à repérer.'],
]

export function Exercices() {
  return (
    <div>
      <h1 className="text-4xl">Exercices</h1>
      <p className="mt-2 text-lg text-mute">
        Les exercices s’ouvrent avec les premières leçons. Voici les six familles qui t’attendent.
      </p>
      <ul className="mt-8 flex flex-col gap-6">
        {FAMILIES.map(([title, text]) => (
          <li key={title}>
            <h2 className="text-xl">{title}</h2>
            <p className="mt-1 text-mute">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
