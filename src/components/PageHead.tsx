import type { ReactNode } from 'react'
import { MascotSays } from './Mascot'

/** Titre de page, puis Mélo qui présente l'écran. */
export function PageHead({ title, say }: { title: string; say: ReactNode }) {
  return (
    <header>
      <h1 className="text-4xl md:text-5xl">{title}</h1>
      <div className="mt-4">
        <MascotSays size={96}>
          <p className="text-lg font-semibold leading-snug">{say}</p>
        </MascotSays>
      </div>
    </header>
  )
}
