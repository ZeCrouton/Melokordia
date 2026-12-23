import type { Chant, Illustration, Stroke } from '../content/types'
import type { Notation } from '../storage/schema'
import { Accordeur } from './Accordeur'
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
import { chordById, fretted } from '../content/chords'
import type { ChordId } from '../content/chords'
import { EcoutePlayer } from './audio/EcoutePlayer'
import { MelodyPlayer } from './audio/MelodyPlayer'
import { GridPlayer, StrumPlayer } from './audio/Players'
import { ListenButton, MutedNotice } from './audio/controls'
import { StringsDiagram } from './StringsDiagram'
import { Tablature } from './Tablature'

/** Un accord avec le bouton pour l'écouter. Sans bouton quand le schéma sert de question (le nom est caché). */
function ChordWithSound({ id, notation, leftHanded, size, hideName }: { id: ChordId; notation: Notation; leftHanded: boolean; size?: 'small' | 'normal'; hideName?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <ChordDiagram id={id} notation={notation} leftHanded={leftHanded} size={size} hideName={hideName} />
      {!hideName && <ListenButton label="Écouter" playing={false} onPlay={() => audio.listenChord(id)} className="!min-h-11 px-4" />}
    </div>
  )
}

function StrumPicture({ leftHanded, pattern, chord, compact, follow }: { leftHanded?: boolean; pattern: Stroke[]; chord?: ChordId; compact?: boolean; follow?: string }) {
  return <StrumPlayer id={useId()} leftHanded={leftHanded} pattern={pattern} chord={chord} showTempo={!compact} follow={follow} />
}

function GridPicture({ chords, pattern, notation, leftHanded, compact, follow, chant, doigts }: { doigts?: boolean; chant?: Chant; follow?: string; chords: ChordId[]; pattern: Stroke[]; notation: Notation; leftHanded: boolean; compact?: boolean }) {
  return <GridPlayer id={useId()} chords={chords} pattern={pattern} notation={notation} leftHanded={leftHanded} compact={compact} follow={follow} chant={chant} doigts={doigts} />
}

/** La même forme d'accord, sans puis avec capodastre. */
function CapoPicture({ chord, fret, notation, leftHanded }: { chord: ChordId; fret: number; notation: Notation; leftHanded: boolean }) {
  const marks = fretted(chordById(chord)).map((p) => ({ ...p, fret: p.fret + fret }))
  return (
    <div className="flex flex-col gap-3">
      <Fretboard frets={fret + 4} notation={notation} leftHanded={leftHanded} marks={marks} capo={fret} label={`Capodastre en case ${fret}, en barre noire, et les doigts de l’accord placés plus loin`} />
      <ListenButton label="Écouter sans capodastre" playing={false} onPlay={() => audio.listenChord(chord)} className="w-full" />
      <ListenButton label={`Écouter avec, en case ${fret}`} playing={false} onPlay={() => audio.listenChord(chord, fret)} className="w-full" />
      <MutedNotice />
    </div>
  )
}

/** Affiche n'importe quel schéma de leçon. `compact` : version resserrée, sans réglage du tempo, quand l'écran autour le propose déjà. `follow` : l'élève joue, le schéma s'allume au rythme de ce lecteur. */
export function Picture({ it, notation, leftHanded, compact, follow }: { follow?: string; it: Illustration; notation: Notation; leftHanded: boolean; compact?: boolean }) {
  switch (it.kind) {
    case 'parts':
      return <GuitarParts highlight={it.highlight} />
    case 'strings':
      return <StringsDiagram notation={notation} highlight={it.highlight} leftHanded={leftHanded} doigts={it.doigts} />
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
          <div className={`grid grid-cols-2 gap-4 ${it.chords.length > 4 ? 'tight:grid-cols-3 tight:gap-2 tight:[&_.text-lg]:text-sm tight:[&_button]:hidden' : ''}`}>
            {it.chords.map((c) => (
              <ChordWithSound key={c} id={c} notation={notation} leftHanded={leftHanded} size="small" />
            ))}
          </div>
          <MutedNotice />
        </div>
      )
    case 'fretboard':
      return <Fretboard first={it.first} frets={it.frets} notation={notation} leftHanded={leftHanded} marks={it.marks} showNames={it.names} label="Schéma du manche" />
    case 'strum':
      return <StrumPicture pattern={it.pattern} leftHanded={leftHanded} chord={it.chord} compact={compact} follow={follow} />
    case 'grille':
      return <GridPicture chords={it.chords} pattern={it.pattern} notation={notation} leftHanded={leftHanded} compact={compact} follow={follow} chant={it.chant} doigts={it.doigts} />
    case 'ecoute':
      return <EcoutePlayer chords={it.chords} />
    case 'tab':
      return <Tablature columns={it.columns} />
    case 'melodie':
      return <MelodyPlayer melody={it.melody} tab={it.tab} frets={it.frets} marks={it.marks} notation={notation} leftHanded={leftHanded} compact={compact} follow={follow} />
    case 'capo':
      return <CapoPicture chord={it.chord} fret={it.fret} notation={notation} leftHanded={leftHanded} />
    case 'accordeur':
      return <Accordeur notation={notation} leftHanded={leftHanded} />
    case 'hand':
      return <HandFingers leftHanded={leftHanded} />
    case 'posture':
      return <Posture variant={it.variant} annotated={it.annotated} />
    case 'appui':
      return <Appui variant={it.variant} />
    case 'pouce':
      return <Pouce />
    case 'mediator':
      return <Mediator />
  }
}
