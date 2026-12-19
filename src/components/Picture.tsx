import type { Illustration } from '../content/types'
import type { Notation } from '../storage/schema'
import { ChordDiagram } from './ChordDiagram'
import { Fretboard } from './Fretboard'
import { GuitarParts } from './GuitarParts'
import { HandFingers } from './HandFingers'
import { Appui } from './Appui'
import { Mediator } from './Mediator'
import { Posture } from './Posture'
import { Pouce } from './Pouce'
import { StrumPattern } from './StrumPattern'
import { StringsDiagram } from './StringsDiagram'

/** Affiche n'importe quel schéma de leçon. */
export function Picture({ it, notation, leftHanded }: { it: Illustration; notation: Notation; leftHanded: boolean }) {
  switch (it.kind) {
    case 'parts':
      return <GuitarParts highlight={it.highlight} />
    case 'strings':
      return <StringsDiagram notation={notation} highlight={it.highlight} leftHanded={leftHanded} />
    case 'chord':
      return <ChordDiagram id={it.chord} notation={notation} leftHanded={leftHanded} hideName={it.hideName} />
    case 'chords':
      return (
        <div className="grid grid-cols-2 gap-4">
          {it.chords.map((c) => (
            <ChordDiagram key={c} id={c} notation={notation} leftHanded={leftHanded} size="small" />
          ))}
        </div>
      )
    case 'fretboard':
      return <Fretboard frets={it.frets} notation={notation} leftHanded={leftHanded} marks={it.marks} showNames={it.names} label="Schéma du manche" />
    case 'strum':
      return <StrumPattern pattern={it.pattern} />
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
