import { CheckIcon } from '../../components/icons'
import { CHORDS, chordName } from '../../content/chords'
import { useAppState } from '../../state/AppState'
import { MIN_CHORDS } from '../../storage/schema'

/** Les accords sur lesquels portent les exercices, en Perfectionnement et en Libre. */
export function ChoixAccords() {
  const { data, update } = useAppState()
  const { accords, notation } = data.settings
  const toggle = (id: (typeof accords)[number]) =>
    update((d) => {
      const cur = d.settings.accords
      const next = CHORDS.map((c) => c.id).filter((c) => (c === id ? !cur.includes(c) : cur.includes(c)))
      return next.length < MIN_CHORDS ? d : { ...d, settings: { ...d.settings, accords: next } }
    })
  return (
    <section className="sticker flex flex-col gap-4 p-5" aria-labelledby="accords-titre">
      <div>
        <h2 id="accords-titre" className="text-2xl">
          Tes accords à travailler
        </h2>
        <p className="mt-1 font-semibold text-mute">Les exercices portent sur les accords cochés. Garde-en au moins deux, pour pouvoir passer de l’un à l’autre.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" role="group" aria-labelledby="accords-titre">
        {CHORDS.map((c) => {
          const on = accords.includes(c.id)
          return (
            <button key={c.id} type="button" aria-pressed={on} disabled={on && accords.length <= MIN_CHORDS} onClick={() => toggle(c.id)} className={`btn-soft px-2 ${on ? 'bg-sun' : ''}`}>
              {on && <CheckIcon />}
              {chordName(c, notation)}
            </button>
          )
        })}
      </div>
    </section>
  )
}
