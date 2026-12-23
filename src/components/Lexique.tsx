import { motsDe } from '../content/lexique'
import type { Mot } from '../content/lexique'

export const Definitions = ({ mots }: { mots: Mot[] }) => (
  <dl className="flex flex-col gap-3">
    {mots.map((m) => (
      <div key={m.mot}>
        <dt className="font-display text-lg font-semibold">{m.mot}</dt>
        <dd className="font-semibold leading-snug">{m.sens}</dd>
      </div>
    ))}
  </dl>
)

/** Replié sous une consigne : le sens de chaque mot de guitare qu'elle emploie. */
export function MotsDeLaPage({ texts }: { texts: string[] }) {
  const mots = motsDe(texts)
  if (!mots.length) return null
  return (
    <details className="font-semibold">
      <summary className="min-h-11 cursor-pointer py-2 font-bold">Un mot t’échappe ?</summary>
      <Definitions mots={mots} />
    </details>
  )
}
