import { useBpm, useTransport } from '../../audio/hooks'
import { transport } from '../../audio/transport'
import { basses, chordById, chordName, chordSymbol } from '../../content/chords'
import type { ChordId } from '../../content/chords'
import { audio } from '../../audio/engine'
import { noteName } from '../../engine/fretboard'
import type { Chant, Stroke } from '../../content/types'
import type { Notation } from '../../storage/schema'
import { ChordDiagram } from '../ChordDiagram'
import { PatternLegend, StrumPattern } from '../StrumPattern'
import { ListenButton, MutedNotice, TempoControl } from './controls'

/** Une rythmique qu'on peut écouter : la case jouée s'allume au rythme du son. */
export function StrumPlayer({ id, pattern, chord = 'Em', label = 'Rythmique', showTempo = true, showPattern = true, follow, legend = true }: { /** Rappelle le sens des flèches et des tirets. */ legend?: boolean; /** Identifiant d'un autre lecteur à suivre des yeux : l'élève joue, sans bouton « Écouter ». */ follow?: string; id: string; pattern: Stroke[]; /** `null` : cordes à vide. */ chord?: ChordId | null; label?: string; showTempo?: boolean; showPattern?: boolean }) {
  const { getBpm } = useBpm()
  const t = useTransport()
  const playing = t.playing === id
  const lit = playing || (t.playing === follow && t.chord >= 0)
  return (
    <div className="flex flex-col gap-3">
      {showPattern && <StrumPattern pattern={pattern} bass={chord ? basses(chordById(chord)).map((b) => b.string) : undefined} label={label} active={lit ? t.slot : undefined} />}
      {showPattern && legend && follow === undefined && <PatternLegend pattern={pattern} />}
      {follow === undefined && <ListenButton
        label="Écouter la rythmique"
        playing={playing}
        onPlay={() => transport.start({ id, bpm: getBpm, metronome: true, pattern, chords: [chord], bars: 4 })}
        onStop={() => transport.stop()}
        className="w-full"
      />}
      {showTempo && <TempoControl />}
      <MutedNotice />
    </div>
  )
}

/** Une grille d'accords : un accord par mesure, surlignés à tour de rôle, avec le métronome. `compact` : sans tempo, et une grille longue ne montre chaque schéma qu'une fois. */
export function GridPlayer({ id, chords, pattern, notation, leftHanded, compact = false, follow, chant, doigts }: { doigts?: boolean; /** Paroles et première note, pour chanter en jouant. */ chant?: Chant; follow?: string; id: string; chords: ChordId[]; pattern: Stroke[]; notation: Notation; leftHanded: boolean; compact?: boolean }) {
  const { getBpm } = useBpm()
  const t = useTransport()
  const playing = t.playing === id
  const lit = playing || (t.playing === follow && t.chord >= 0)
  const arpeggio = pattern.some((p) => /^[1-6]$/.test(p))
  const short = (compact || !!chant) && chords.length > 4
  const shapes = [...new Set(chords)]
  // Les cordes des deux basses : celles de l'accord en cours ; à l'arrêt, seulement si tous les accords les partagent.
  const pairs = shapes.map((c) => basses(chordById(c)).map((b) => b.string))
  const current = lit ? chords[t.chord] : undefined
  const bass = current ? basses(chordById(current)).map((b) => b.string) : new Set(pairs.map(String)).size === 1 ? pairs[0] : undefined
  return (
    <div className="flex flex-col gap-3 tight:gap-2">
      {short && (
        <div className={`grid gap-2 sm:grid-cols-4 ${shapes.length > 2 ? 'grid-cols-3 [&_.text-lg]:text-sm' : 'grid-cols-2'} ${chant ? 'tight:[&_figcaption>span:first-child]:hidden tight:[&_figcaption>span:last-child]:block tight:[&_figcaption]:mt-0 tight:[&_figcaption>span]:leading-none' : ''}`}>
          {shapes.map((c) => (
            <ChordDiagram key={c} id={c} notation={notation} leftHanded={leftHanded} size="small" />
          ))}
        </div>
      )}
      <ol className={`grid ${chant ? 'gap-1' : 'gap-2'} sm:grid-cols-4 ${short ? 'grid-cols-4' : chords.length > 1 ? 'grid-cols-2' : ''}`} aria-label="Grille d’accords, une case par mesure">
        {chords.map((c, i) => (
          <li
            key={i}
            className={`tile flex flex-col items-center p-1 tight:p-0 transition-colors ${chant ? '!rounded-xl !px-0' : ''} ${lit && t.chord === i ? 'bg-sun' : ''}`}
            aria-current={lit && t.chord === i ? 'step' : undefined}
          >
            <span className={short ? 'sr-only' : 'text-sm font-bold text-mute tight:sr-only'}>Mesure {i + 1}</span>
            {chant ? (
              <span className="text-center font-display text-base font-semibold leading-tight">
                <span aria-hidden="true">{chordSymbol(chordById(c), notation)}</span>
                <span className="sr-only">{chordName(chordById(c), notation)}</span>
              </span>
            ) : short ? <span className="text-center font-display text-sm font-semibold leading-tight">{chordName(chordById(c), notation)}</span> : <ChordDiagram id={c} notation={notation} leftHanded={leftHanded} size="small" />}
            {chant && <span lang={chant.lang} className="min-h-4 text-center text-xs font-semibold leading-tight">{chant.paroles[i]}</span>}
            {!chant && pattern.includes('B1') && (
              <span className="pb-1 text-sm font-bold">{pattern.includes('B2') ? `Cordes ${basses(chordById(c)).map((b) => b.string).join(' puis ')}` : `Basse : corde ${basses(chordById(c))[0].string}`}</span>
            )}
          </li>
        ))}
      </ol>
      {chant?.avant && (
        <p className={`font-semibold tight:text-sm tight:leading-tight ${doigts ? 'tight:hidden' : ''}`}>
          Le chant part avant la mesure 1 : <span className="whitespace-nowrap">{'«\u00a0'}<span lang={chant.lang}>{chant.avant.replace('-', '\u2011')}</span>{'\u00a0»'}</span>
        </p>
      )}
      {follow === undefined && chant && arpeggio && pattern.includes('B1') && (
        <p className="text-center font-semibold tight:text-sm tight:leading-tight">
          La basse (case rouge) : {shapes.map((c) => `${chordName(chordById(c), notation)} → corde ${basses(chordById(c)).slice(0, pattern.includes('B2') ? 2 : 1).map((b) => b.string).join(' puis ')}`).join(' · ')}
        </p>
      )}
      <StrumPattern pattern={pattern} bass={bass} doigts={doigts} small={!!chant} label={arpeggio ? 'Arpège' : 'Rythmique de la grille'} active={lit ? t.slot : undefined} />
      {follow === undefined && <PatternLegend pattern={pattern} doigts={doigts} />}
      {follow === undefined && <ListenButton
        label={arpeggio ? 'Écouter l’arpège' : 'Écouter la grille'}
        playing={playing}
        onPlay={() => transport.start({ id, bpm: getBpm, metronome: true, pattern, chords, bars: chords.length > 8 ? chords.length : chords.length * 2 })}
        onStop={() => transport.stop()}
        className="w-full tight:hidden"
      />}
      {chant && follow === undefined && <ListenButton label={`Écouter la note pour chanter : ${noteName(chant.note, notation)}`} playing={false} onPlay={() => audio.pluck(chant.note.string, chant.note.fret)} className="w-full" />}
      {!compact && <TempoControl />}
      <MutedNotice />
    </div>
  )
}
