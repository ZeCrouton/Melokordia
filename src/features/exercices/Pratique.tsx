import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { PracticeStep } from '../../components/exercises/PracticeStep'
import { CheckIcon, PlayIcon } from '../../components/icons'
import { Mascot } from '../../components/Mascot'
import { Gains, NewBadges } from '../../components/player'
import { chordById, chordName } from '../../content/chords'
import { withNotes } from '../../content/notes'
import { isSong } from '../../content/travail'
import type { Drill } from '../../content/travail'
import { UNIVERSES } from '../../content/universes'
import type { Badge } from '../../engine/badges'
import { applyDrillResult, MIN_PLAYED } from '../../engine/progress'
import { lastAndBest, scoresOf } from '../../engine/scores'
import { dayKey, duration } from '../../engine/stats'
import { backIn, reasonOf, themeDrills } from '../../engine/travail'
import { useAppState } from '../../state/AppState'

/** Les exercices à jouer d'un thème, au choix. */
export function Theme() {
  const { univers } = useParams()
  const { data } = useAppState()
  const { notation } = data.settings
  const u = UNIVERSES.find((x) => x.id === univers)
  const all = u ? themeDrills(data, u) : []
  const songs = all.filter(isSong)
  const drills = all.filter((d) => !d.count && !isSong(d))
  const minutes = all.filter((d) => d.count)
  if (!u || !all.length) return <Navigate to="/exercices" replace />
  const Title = songs.length ? 'h3' : 'h2'
  const list = (items: Drill[]) => (
    <ul className="flex flex-col gap-4">
      {items.map((d) => {
        const state = data.profile.travail[d.id]
        return (
          <li key={d.id}>
            <Link to={`/pratique/${u.id}/${d.id}`} className="card-link">
              <div className="sticker flex items-center gap-4 p-4">
                <div className="min-w-0 flex-1">
                  <Title className="text-xl">{withNotes(d.title, notation)}</Title>
                  {(isSong(d) || d.id.startsWith('grille-')) && d.illustration?.kind === 'grille' && (
                    <p className="mt-1 font-semibold">{(isSong(d) ? d.chords : d.illustration.chords).map((c) => chordName(chordById(c), notation)).join(', ')}</p>
                  )}
                  <p className="mt-1 font-semibold text-mute">
                    {duration(d.seconds)} · {reasonOf(state, dayKey())}
                  </p>
                </div>
                {state && state.level > 0 ? <CheckIcon /> : <PlayIcon />}
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
  return (
    <div className="flex flex-col gap-6">
      <Link to="/exercices" className="btn-soft self-start !min-h-11 px-4 text-base">
        Tous les thèmes
      </Link>
      <header>
        <h1 className="text-4xl">{u.title}</h1>
        <p className="mt-2 text-lg font-semibold leading-snug">Prends ta guitare et choisis un exercice. Deux ou trois bien répétés valent mieux que toute la liste en une fois.</p>
      </header>
      {songs.length > 0 && (
        <section aria-labelledby="morceaux-titre" className="flex flex-col gap-4">
          <div>
            <h2 id="morceaux-titre" className="text-3xl">
              Morceaux
            </h2>
            <p className="mt-1 font-semibold text-mute">Des chansons à accompagner, avec les paroles sous les accords et la note pour commencer à chanter.</p>
          </div>
          {list(songs)}
          <h2 className="mt-2 text-3xl">Exercices</h2>
        </section>
      )}
      {list(drills)}
      {minutes.length > 0 && (
        <section aria-labelledby="minute-titre" className="flex flex-col gap-4">
          <div>
            <h2 id="minute-titre" className="text-3xl">
              Une minute de changements
            </h2>
            <p className="mt-1 font-semibold text-mute">Compte tes changements nets entre deux accords. Ton score est gardé : tu vois ton progrès d’une séance à l’autre.</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {minutes.map((d) => (
              <li key={d.id}>
                <Link to={`/pratique/${u.id}/${d.id}`} className="card-link">
                  <div className="tile flex min-h-16 flex-col justify-center px-4 py-2">
                    <h3 className="text-lg">{d.chords.map((c) => chordName(chordById(c), notation)).join(' et ')}</h3>
                    <p className="text-sm font-semibold text-mute">{lastAndBest(scoresOf(data, d.count!)) || 'Pas encore compté'}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

/** Un seul exercice, hors séance : le verdict compte de la même façon pour les révisions. */
export function Pratique() {
  const { univers, exercice } = useParams()
  // Une autre adresse repart de zéro : ni minuteur ni résultat de l'exercice précédent.
  return <DrillPlayer key={`${univers}/${exercice}`} univers={univers} exercice={exercice} />
}

function DrillPlayer({ univers, exercice }: { univers?: string; exercice?: string }) {
  const { data, replaceAll } = useAppState()
  const { notation, leftHanded } = data.settings
  const [result, setResult] = useState<{ back: string | null; badges: Badge[]; xp: number; level: number | null } | null>(null)
  const heading = useRef<HTMLElement | null>(null)
  useEffect(() => heading.current?.focus(), [result])
  const setHeading = (el: HTMLElement | null) => {
    heading.current = el
  }
  const u = UNIVERSES.find((x) => x.id === univers)
  const drill = u && themeDrills(data, u).find((d) => d.id === exercice)
  if (!drill) return <Navigate to="/exercices" replace />

  const judge = (ok: boolean, seconds: number, score?: number) => {
    const out = applyDrillResult(data, data.sessions, drill, { ok, seconds, minutes: Math.max(1, Math.round(seconds / 60)), score }, dayKey())
    replaceAll(out.data)
    setResult({ back: seconds < MIN_PLAYED ? null : backIn(out.data.profile.travail[drill.id].level), badges: out.badges, xp: out.xpGained, level: out.levelUp })
  }
  const list = `/exercices/${u.id}`
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col gap-6 px-5 py-6">
      {result ? (
        <div className="flex flex-col items-center gap-6 text-center">
          <Mascot size={170} mood="cheer" decorative />
          <h1 ref={setHeading} tabIndex={-1} className="text-4xl outline-none">
            Exercice terminé
          </h1>
          <p className="text-xl font-semibold">{result.back ? `Ta séance de travail pourra te le reproposer ${result.back}. Le temps joué compte dans ton objectif du jour.` : `Joué moins de ${MIN_PLAYED} secondes : cet essai n’est pas compté. C’est la répétition qui installe le geste.`}</p>
          <Gains xp={result.xp} level={result.level} />
          <NewBadges badges={result.badges} />
          <div className="flex w-full flex-col gap-4">
            <Link to={list} className="btn-pop w-full">
              Choisir un autre exercice
            </Link>
            <button type="button" className="btn-soft w-full" onClick={() => setResult(null)}>
              Refaire celui-ci
            </button>
          </div>
        </div>
      ) : (
        <>
          <Link to={list} className="btn-soft self-start !min-h-11 px-4 text-base">
            Retour aux exercices
          </Link>
          <PracticeStep
            tag={u.title}
            title={drill.title}
            body={drill.body}
            goal={drill.goal}
            illustration={drill.illustration}
            stages={drill.stages}
            why={drill.why}
            seconds={drill.seconds}
            click={drill.click}
            count={drill.count && scoresOf(data, drill.count)}
            notation={notation}
            leftHanded={leftHanded}
            headingRef={setHeading}
            onJudge={judge}
          />
        </>
      )}
    </main>
  )
}
