import { useEffect, useRef, useState } from 'react'
import { gapOf, median, verdictOf } from '../audio/accordeur'
import type { Verdict } from '../audio/accordeur'
import { audio } from '../audio/engine'
import { micAvailable, useMic } from '../audio/micro'
import { openStringName } from '../content/notes'
import { STRINGS } from '../engine/fretboard'
import type { StringNo } from '../engine/fretboard'
import type { Notation } from '../storage/schema'
import { ListenButton, MutedNotice } from './audio/controls'
import { CheckIcon } from './icons'
import { useScreenOn } from './useScreenOn'

/** Nombre de mesures retenues : la médiane efface l'attaque de la note et les ratés isolés. */
const KEEP = 7
/** Mesures justes de suite avant de valider une corde, environ une demi-seconde. */
const HOLD = 8
/** Mesures vides de suite avant d'oublier la note, environ une seconde. */
const FORGET = 16
/** Pendant ce temps, le micro entendrait la note de l'application au lieu de la guitare. */
const REFERENCE_MS = 2500

const nextString = (s: StringNo) => (s > 1 ? ((s - 1) as StringNo) : null)

function advice(v: Verdict, gap: number, s: StringNo): [title: string, text: string] {
  if (v === 'juste') return ['Juste', 'Laisse sonner la note encore un instant.']
  if (v === 'loin')
    return [
      gap < 0 ? 'Beaucoup trop grave' : 'Beaucoup trop aiguë',
      `Vérifie d’abord que tu joues bien la corde ${s}, seule. Si c’est elle, ${gap < 0 ? 'tends-la' : 'détends-la'} peu à peu en la comparant à la note de référence.`,
    ]
  if (v === 'grave') return ['Trop grave', gap < -40 ? 'Tends la corde, doucement.' : 'Tends encore un tout petit peu la corde.']
  return ['Trop aiguë', 'Détends la corde jusqu’à passer un peu sous la note, puis remonte : elle restera juste plus longtemps.']
}

/** Accorder corde par corde. L'élève choisit la corde : une corde très détendue ne risque pas d'être prise pour sa voisine. */
export function Accordeur({ notation, leftHanded }: { notation: Notation; leftHanded: boolean }) {
  const [string, setString] = useState<StringNo>(6)
  const [gap, setGap] = useState<number | null>(null)
  const [done, setDone] = useState<StringNo[]>([])
  const heard = useRef({ gaps: [] as number[], held: 0, empty: 0, deafUntil: 0 })

  const choose = (s: StringNo) => {
    heard.current = { ...heard.current, gaps: [], held: 0, empty: 0 }
    setGap(null)
    setString(s)
  }
  const mic = useMic((freq) => {
    const h = heard.current
    if (performance.now() < h.deafUntil) return
    if (freq === null) {
      if (++h.empty === FORGET) {
        h.gaps = []
        h.held = 0
        setGap(null)
      }
      return
    }
    h.empty = 0
    h.gaps = [...h.gaps, gapOf(freq, string)].slice(-KEEP)
    if (h.gaps.length < 4) return
    const now = median(h.gaps)
    // La corde est faite et l'élève en joue une autre : c'est la suivante, même très détendue. La juger comme la corde déjà faite donnerait le sens inverse.
    const next = nextString(string)
    if (done.includes(string) && next && Math.abs(now) > 60) return choose(next)
    setGap(now)
    h.held = verdictOf(now) === 'juste' ? h.held + 1 : 0
    if (h.held === HOLD) setDone((d) => (d.includes(string) ? d : [...d, string]))
    // Une corde validée qui a nettement bougé n'est plus juste ; la petite montée de l'attaque ne compte pas.
    else if (Math.abs(now) > 12 && done.includes(string)) setDone((d) => d.filter((s) => s !== string))
  })
  const listening = mic.state === 'ecoute'
  useScreenOn(listening)
  const top = useRef<HTMLDivElement>(null)
  // Les mains sont sur la guitare : le conseil doit être visible sans faire défiler.
  useEffect(() => {
    if (listening) top.current?.scrollIntoView({ block: 'start' })
  }, [listening])

  const hush = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(hush.current), [])
  const listen = (s: StringNo) => {
    audio.silence()
    audio.pluck(s, 0)
    if (!listening) return
    heard.current.deafUntil = performance.now() + REFERENCE_MS
    window.clearTimeout(hush.current)
    hush.current = window.setTimeout(() => audio.silence(), REFERENCE_MS - 200)
  }
  const pick = (s: StringNo) => {
    choose(s)
    if (!listening) listen(s)
  }

  const verdict = gap === null ? null : verdictOf(gap)
  const isDone = done.includes(string)
  const all = done.length === STRINGS.length
  const next = nextString(string)
  const [title, text] =
    isDone && (verdict === null || verdict === 'juste')
      ? ['Juste', all ? 'Les six cordes sont justes. Rejoue la corde 6 : en tendant les autres, elle a pu bouger un peu.' : next && !done.includes(next) ? `Joue maintenant la corde ${next}.` : 'Choisis une autre corde à accorder.']
      : gap === null || verdict === null
        ? [`Joue la corde ${string} à vide`, 'Une seule corde à la fois, puis laisse sonner.']
        : advice(verdict, gap, string)
  const order = leftHanded ? [...STRINGS].reverse() : STRINGS

  return (
    <div ref={top} className="flex scroll-mt-4 flex-col gap-4">
      <ul className="grid grid-cols-6 gap-1.5" aria-label="Choisir la corde à accorder">
        {order.map((s) => (
          <li key={s}>
            <button
              type="button"
              aria-pressed={s === string}
              aria-label={`Corde ${s}, ${openStringName(s, notation)}${done.includes(s) ? ', juste' : ''}`}
              onClick={() => pick(s)}
              className={`flex min-h-16 w-full flex-col items-center justify-center rounded-xl border-[3px] border-ink font-display leading-tight ${s === string ? 'bg-sun' : done.includes(s) ? 'bg-mint' : 'bg-paper'}`}
            >
              <span className="text-xl font-bold">{s}</span>
              {done.includes(s) ? <CheckIcon /> : <span className="text-sm font-semibold">{openStringName(s, notation)}</span>}
            </button>
          </li>
        ))}
      </ul>

      {listening && (
        <div className="tile flex flex-col gap-3 p-4">
          <div className="relative h-9 overflow-hidden rounded-full border-[3px] border-ink bg-lilac" aria-hidden="true">
            <span className="absolute inset-y-0 left-[44%] w-[12%] border-x-[3px] border-ink bg-mint" />
            {gap !== null && (
              <span className="absolute inset-y-0 w-2.5 -translate-x-1/2 rounded-full bg-ink" style={{ left: `${50 + Math.max(-46, Math.min(46, gap * 0.92))}%` }} />
            )}
          </div>
          <div className="flex justify-between text-sm font-bold" aria-hidden="true">
            <span>Trop grave</span>
            <span>Juste</span>
            <span>Trop aiguë</span>
          </div>
          {/* Hauteur fixe : le conseil change souvent, le reste de l'écran ne doit pas bouger. */}
          <div className="min-h-32" role="status">
            <p className="font-display text-2xl font-semibold">{title}</p>
            <p className="text-lg font-semibold leading-snug">{text}</p>
          </div>
        </div>
      )}

      <ListenButton label={`Écouter la corde ${string}`} playing={false} onPlay={() => listen(string)} className="w-full" />
      <MutedNotice />
      {micAvailable() && (
        <button type="button" className={`${listening ? 'btn-soft' : 'btn-pop'} w-full`} disabled={mic.state === 'demande'} onClick={listening ? mic.stop : mic.start}>
          {listening ? 'Arrêter le micro' : mic.state === 'demande' ? 'Autorise le micro…' : 'Accorder avec le micro'}
        </button>
      )}
      {!listening && (
        <p className="font-semibold leading-snug text-mute" role="status">
          {mic.state === 'refuse'
            ? 'Le micro est bloqué. Autorise-le pour ce site dans les réglages du navigateur, ou accorde à l’oreille avec les notes de référence.'
            : mic.state === 'panne' || !micAvailable()
              ? 'Le micro ne fonctionne pas ici. Accorde à l’oreille : écoute la note de référence, joue ta corde, et tourne la mécanique jusqu’à ce que les deux soient identiques.'
              : 'Le micro sert seulement à mesurer la note. Le son est analysé sur ton appareil : rien n’est enregistré ni envoyé.'}
        </p>
      )}
    </div>
  )
}
