import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CheckIcon, Logo } from '../../components/icons'
import { MascotSays } from '../../components/Mascot'
import { MODES } from '../../content/modes'
import { withNotes } from '../../content/notes'
import { useAppState } from '../../state/AppState'

/** Choix du mode : affiché à la première ouverture, puis accessible depuis l'accueil et les Réglages. */
export function ChoixMode() {
  const { data, update } = useAppState()
  const navigate = useNavigate()
  const { mode: current, notation } = data.settings
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [])

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col gap-6 px-5 py-6">
      <div className="flex items-center gap-2">
        <Logo />
        <span className="font-display text-3xl font-bold">Melokordia</span>
      </div>
      <MascotSays size={96}>
        <h1 ref={heading} tabIndex={-1} className="text-2xl outline-none">
          Où en es-tu avec la guitare ?
        </h1>
        <p className="mt-1 font-semibold leading-snug">Tu pourras changer de mode à tout moment, sans perdre ta progression.</p>
      </MascotSays>
      <ul className="flex flex-col gap-5">
        {MODES.map((m) => (
          <li key={m.id}>
            <button
              type="button"
              className={`btn-soft w-full !justify-start px-5 py-4 text-left ${m.id === current ? 'bg-sun' : ''}`}
              aria-current={m.id === current ? 'true' : undefined}
              onClick={() => {
                update((d) => ({ ...d, settings: { ...d.settings, mode: m.id } }))
                navigate('/', { replace: true })
              }}
            >
              <span className="min-w-0 flex-1">
                <span className="block text-2xl leading-tight">{m.answer}</span>
                <span className="mt-1 block font-body text-base font-semibold leading-snug">{withNotes(m.text, notation)}</span>
                <span className="mt-2 block text-base">Mode {m.title}</span>
              </span>
              {m.id === current && <CheckIcon />}
            </button>
          </li>
        ))}
      </ul>
      {current && (
        <Link to="/" className="text-center font-bold underline">
          Garder le mode actuel
        </Link>
      )}
    </main>
  )
}
