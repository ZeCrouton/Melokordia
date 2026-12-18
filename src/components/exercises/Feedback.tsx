import type { ReactNode } from 'react'
import { Mascot } from '../Mascot'

const PRAISE = ['Bravo !', 'Bien joué !', 'Exact !', 'Parfait !']
const TRY_AGAIN = ['Pas tout à fait.', 'Presque !', 'Oups, pas cette fois.']

export const praise = (n: number) => PRAISE[n % PRAISE.length]
export const tryAgain = (n: number) => TRY_AGAIN[n % TRY_AGAIN.length]

/** Retour après une réponse : jamais un simple « faux », toujours une explication. */
export function Feedback({
  ok,
  title,
  children,
  actionLabel,
  onAction,
}: {
  ok: boolean
  title: string
  children: ReactNode
  actionLabel: string
  onAction: () => void
}) {
  return (
    <div className="mt-6">
      <div role="status" aria-live="polite" className={`sticker flex items-start gap-3 p-4 ${ok ? 'bg-mint' : 'bg-bubble'}`}>
        <Mascot size={64} mood={ok ? 'cheer' : 'happy'} decorative />
        <div className="min-w-0 flex-1 pt-1">
          <p className="font-display text-2xl font-semibold leading-tight">{title}</p>
          <div className="mt-1 flex flex-col gap-1 font-semibold">{children}</div>
        </div>
      </div>
      <button type="button" className="btn-pop mt-5 w-full" onClick={onAction} autoFocus>
        {actionLabel}
      </button>
    </div>
  )
}
