import { Link } from 'react-router-dom'
import { PageHead } from '../../components/PageHead'

const FAMILIES: [string, string, string][] = [
  ['Reconnaissance visuelle', 'Retrouver une corde, une frette, un accord ou un doigt.', 'var(--color-u1)'],
  ['Placement des doigts', 'Poser un doigt au bon endroit sur le manche virtuel.', 'var(--color-u2)'],
  ['Mémorisation des accords', 'Reconstituer un diagramme à partir du nom, et l’inverse.', 'var(--color-u3)'],
  ['Rythmes', 'Reproduire une suite de flèches vers le bas et vers le haut.', 'var(--color-u4)'],
  ['Changements d’accords', 'Passer d’un accord à l’autre dans un temps qui diminue.', 'var(--color-u5)'],
  ['Jeux de mémoire', 'Notes des cordes, séquences rythmiques, erreurs à repérer.', 'var(--color-u6)'],
]

export function Exercices() {
  return (
    <div className="flex flex-col gap-8">
      <PageHead title="Exercices" say="Pour l’instant, les exercices se font dans les leçons. Les séries d’entraînement libres arrivent bientôt. Voici les six familles prévues !" />
      <Link to="/explorer" className="btn-pop w-full">
        Explorer le manche et les accords
      </Link>
      <ul className="flex flex-col gap-4">
        {FAMILIES.map(([title, text, color]) => (
          <li key={title} className="sticker flex items-stretch gap-4 p-4">
            <span className="w-3 shrink-0 rounded-full border-[3px] border-ink" style={{ background: color }} aria-hidden="true" />
            <div>
              <h2 className="text-xl">{title}</h2>
              <p className="mt-1 font-semibold text-mute">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
