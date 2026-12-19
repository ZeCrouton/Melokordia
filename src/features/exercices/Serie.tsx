import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { transport } from '../../audio/transport'
import { ExerciseView } from '../../components/exercises/ExerciseView'
import { Mascot } from '../../components/Mascot'
import { NewBadges, PlayerBar } from '../../components/player'
import type { ChordId } from '../../content/chords'
import type { Badge } from '../../engine/badges'
import { applyPracticeResult } from '../../engine/progress'
import { buildSeries, familyById, practiceScope } from '../../engine/series'
import type { Family } from '../../engine/series'
import { dayKey } from '../../engine/stats'
import { useAppState } from '../../state/AppState'
import { Changements } from './Changements'

/** Enregistre l'entraînement terminé : minutes arrondies, de 1 à 20, comme pour une leçon. */
function usePracticeEnd() {
  const { data, replaceAll } = useAppState()
  const [startedAt] = useState(() => Date.now())
  return (chordsOk: ChordId[] = []): Badge[] => {
    const out = applyPracticeResult(data, Math.min(20, Math.max(1, Math.round((Date.now() - startedAt) / 60000))), dayKey(), chordsOk)
    replaceAll(out.data)
    return out.badges
  }
}

/** Écran de fin commun aux séries et aux changements d'accords. */
function Finished({ title, text, badges, again, onAgain }: { title: string; text: string; badges: Badge[]; again: string; onAgain: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [])
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <Mascot size={170} mood="cheer" decorative />
      <h1 ref={heading} tabIndex={-1} className="text-4xl outline-none">
        {title}
      </h1>
      <p className="text-xl font-semibold">{text}</p>
      <p className="font-semibold text-mute">Le temps passé compte dans ton objectif du jour.</p>
      <NewBadges badges={badges} />
      <div className="flex w-full flex-col gap-4">
        <button type="button" className="btn-pop w-full" onClick={onAgain}>
          {again}
        </button>
        <Link to="/exercices" className="btn-soft w-full">
          Retour aux exercices
        </Link>
      </div>
    </div>
  )
}

function SeriePlayer({ family, onAgain }: { family: Family; onAgain: () => void }) {
  const { data } = useAppState()
  const end = usePracticeEnd()
  const [first] = useState(() => {
    const { lessons, chords } = practiceScope(data)
    return buildSeries(family, lessons, chords)
  })
  const [queue, setQueue] = useState(first)
  const [idx, setIdx] = useState(0)
  const [right, setRight] = useState(0)
  const [chordsOk, setChordsOk] = useState<ChordId[]>([])
  const [badges, setBadges] = useState<Badge[] | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus(), [idx])

  if (badges) return <Finished title="Série terminée" text={`${right} sur ${first.length} du premier coup.`} badges={badges} again="Faire une autre série" onAgain={onAgain} />

  const exercise = queue[idx]
  const review = idx >= first.length
  const next = (fails: number) => {
    transport.stop()
    // Seul le premier passage compte : à la reprise, la réponse vient d'être vue.
    const success = !review && fails === 0
    const ok = success && exercise.type === 'chord' ? [...chordsOk, exercise.chord] : chordsOk
    const rest = !review && fails > 0 ? [...queue, exercise] : queue
    if (success) setRight(right + 1)
    setChordsOk(ok)
    setQueue(rest)
    if (idx + 1 < rest.length) setIdx(idx + 1)
    else setBadges(end(ok))
  }

  return (
    <div className="flex flex-col gap-6">
      <PlayerBar to="/exercices" quit="Quitter la série" label="Avancement de la série" idx={idx} total={queue.length} />
      <section className="sticker p-5">
        <h1 ref={heading} tabIndex={-1} className="mb-2 text-lg text-mute outline-none">
          {review ? 'À revoir : une question manquée' : family.title}
        </h1>
        <ExerciseView key={idx} exercise={exercise} notation={data.settings.notation} leftHanded={data.settings.leftHanded} step={idx} fromMemory onContinue={next} />
      </section>
    </div>
  )
}

function ChangesPlayer({ onAgain }: { onAgain: () => void }) {
  const end = usePracticeEnd()
  const [result, setResult] = useState<{ best: number | null; badges: Badge[] } | null>(null)
  if (!result) return <Changements onDone={(best) => setResult({ best, badges: end() })} />
  return (
    <Finished
      title="Entraînement terminé"
      text={
        result.best === null
          ? 'Le tempo était encore trop rapide. Reprends ces changements sans métronome : la vitesse vient après la précision.'
          : `Tes changements ont tenu jusqu’à ${result.best} battements par minute.`
      }
      badges={result.badges}
      again="Recommencer"
      onAgain={onAgain}
    />
  )
}

export function Serie() {
  const { famille } = useParams()
  const { data } = useAppState()
  const [round, setRound] = useState(0)
  const family = familyById(famille)
  if (!family || !practiceScope(data).lessons.includes(family.opensWith)) return <Navigate to="/exercices" replace />
  const again = () => setRound((r) => r + 1)
  return (
    <main className="mx-auto min-h-dvh w-full max-w-xl px-5 py-6">
      {family.id === 'changements' ? <ChangesPlayer key={round} onAgain={again} /> : <SeriePlayer key={`${family.id}-${round}`} family={family} onAgain={again} />}
    </main>
  )
}
