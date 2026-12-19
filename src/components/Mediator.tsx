import { CREASE, Flesh, INK } from './flesh'

function Hand() {
  return (
    <>
      <Flesh parts={[{ d: 'M196 120 L300 100', w: 96 }]} />
      <Flesh parts={[{ d: 'M190 160 L150 168', w: 30 }]} />
      <Flesh parts={[{ d: 'M196 136 L130 146', w: 30 }]} />
      <Flesh parts={[{ d: 'M200 84 L96 76 L72 112 L118 124', w: 32 }]} />
    </>
  )
}

function Pick() {
  return <path d="M70 92 Q96 82 122 92 Q128 96 125 104 L104 162 Q96 174 88 162 L67 104 Q64 96 70 92 Z" fill="#ff7ab8" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
}

const STEPS = [
  { title: '1. Pose-le', text: 'à plat sur le côté de l’index replié, pointe vers les cordes' },
  { title: '2. Recouvre-le', text: 'avec le pouce : seule la pointe dépasse' },
]

/** Tenir le médiator, en deux temps. */
export function Mediator() {
  return (
    <div className="mx-auto grid w-full max-w-lg grid-cols-2 gap-3">
      {STEPS.map((s, i) => (
        <figure key={s.title} className="text-center">
          <svg viewBox="30 30 230 190" className="block w-full" role="img" aria-label={`${s.title} ${s.text}`}>
            <Hand />
            <Pick />
            {i === 1 && (
              <>
                <Flesh parts={[{ d: 'M250 150 L180 122 L98 118', w: 38 }]} />
                <path d="M92 108 q-12 10 0 20 h18 q8 -10 0 -20 Z" fill="#fff1e0" stroke={CREASE} strokeWidth="2.5" />
              </>
            )}
          </svg>
          <figcaption className="mt-1 text-sm leading-tight">
            <strong className="block font-display">{s.title}</strong>
            {s.text}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
