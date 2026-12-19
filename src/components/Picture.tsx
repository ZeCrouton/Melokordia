import type { Illustration, Strum } from '../content/types'
import type { Notation } from '../storage/schema'
import { ChordDiagram } from './ChordDiagram'
import { Fretboard } from './Fretboard'
import { GuitarParts } from './GuitarParts'
import { HandFingers } from './HandFingers'
import { Appui } from './Appui'
import { Mediator } from './Mediator'
import { Posture } from './Posture'
import { Pouce } from './Pouce'
import { useId } from 'react'
import { audio } from '../audio/engine'
import type { ChordId } from '../content/chords'
import { GridPlayer, StrumPlayer } from './audio/Players'
import { ListenButton, MutedNotice } from './audio/controls'
import { StringsDiagram } from './StringsDiagram'

/** Un accord avec le bouton pour l'écouter. Sans bouton quand le schéma sert de question (le nom est caché). */
function ChordWithSound({ id, notation, leftHanded, size, hideName }: { id: ChordId; notation: Notation; leftHanded: boolean; size?: 'small' | 'normal'; hideName?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <ChordDiagram id={id} notation={notation} leftHanded={leftHanded} size={size} hideName={hideName} />
      {!hideName && <ListenButton label="Écouter" playing={false} onPlay={() => audio.listenChord(id)} className="!min-h-11 px-4" />}
    </div>
  )
}

function StrumPicture({ pattern }: { pattern: Strum[] }) {
  return <StrumPlayer id={useId()} pattern={pattern} />
}

function GridPicture({ chords, pattern, notation, leftHanded }: { chords: ChordId[]; pattern: Strum[]; notation: Notation; leftHanded: boolean }) {
  return <GridPlayer id={useId()} chords={chords} pattern={pattern} notation={notation} leftHanded={leftHanded} />
}

/** Affiche n'importe quel schéma de leçon. */
export function Picture({ it, notation, leftHanded }: { it: Illustration; notation: Notation; leftHanded: boolean }) {
  switch (it.kind) {
    case 'parts':
      return <GuitarParts highlight={it.highlight} />
    case 'strings':
      return <StringsDiagram notation={notation} highlight={it.highlight} leftHanded={leftHanded} />
    case 'chord':
      return (
        <div className="flex flex-col gap-2">
          <ChordWithSound id={it.chord} notation={notation} leftHanded={leftHanded} hideName={it.hideName} />
          {!it.hideName && <MutedNotice />}
        </div>
      )
    case 'chords':
      return (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-4">
            {it.chords.map((c) => (
              <ChordWithSound key={c} id={c} notation={notation} leftHanded={leftHanded} size="small" />
            ))}
          </div>
          <MutedNotice />
        </div>
      )
    case 'fretboard':
      return <Fretboard frets={it.frets} notation={notation} leftHanded={leftHanded} marks={it.marks} showNames={it.names} label="Schéma du manche" />
    case 'strum':
      return <StrumPicture pattern={it.pattern} />
    case 'grille':
      return <GridPicture chords={it.chords} pattern={it.pattern} notation={notation} leftHanded={leftHanded} />
    case 'hand':
      return <HandFingers />
    case 'posture':
      return <Posture variant={it.variant} annotated={it.annotated} />
    case 'appui':
      return <Appui variant={it.variant} />
    case 'pouce':
      return <Pouce variant={it.variant} />
    case 'mediator':
      return <Mediator variant={it.variant} />
  }
}
