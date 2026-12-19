import { Logo } from './icons'
import { refreshApp } from './Offline'

/** Le logo et le nom. Toucher le logo actualise l'application : utile si une ancienne version reste affichée. */
export function Brand() {
  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={refreshApp} aria-label="Actualiser l’application" title="Actualiser l’application" className="rounded-xl">
        <Logo />
      </button>
      <span className="font-display text-3xl font-bold">Melokordia</span>
    </div>
  )
}
