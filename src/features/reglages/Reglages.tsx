import { useRef, useState, type ReactNode } from 'react'
import { audio } from '../../audio/engine'
import type { Cordes } from '../../audio/samples'
import { Link } from 'react-router-dom'
import { ListenButton } from '../../components/audio/controls'
import { PageHead } from '../../components/PageHead'
import { Segmented } from '../../components/Segmented'
import { modeInfo } from '../../content/modes'
import { dayKey } from '../../engine/stats'
import { useAppState } from '../../state/AppState'
import { GOALS, parseImport, type DailyGoal, type Notation } from '../../storage/schema'

function Row({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="sticker p-4">
      <h2 className="text-xl">{title}</h2>
      {hint && <p className="mt-1 font-semibold text-mute">{hint}</p>}
      <div className="mt-4">{children}</div>
    </section>
  )
}

const button = 'btn-soft'

export function Reglages() {
  const { data, update, replaceAll, reset } = useAppState()
  const { settings } = data
  const fileInput = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  const set = <K extends keyof typeof settings>(key: K, value: (typeof settings)[K]) =>
    update((d) => ({ ...d, settings: { ...d.settings, [key]: value } }))

  function exportData() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `melokordia-sauvegarde-${dayKey()}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMessage({ ok: true, text: 'Sauvegarde exportée dans tes téléchargements.' })
  }

  async function importData(file: File) {
    try {
      replaceAll(parseImport(await file.text()))
      setMessage({ ok: true, text: 'Sauvegarde restaurée.' })
    } catch (e) {
      setMessage({ ok: false, text: e instanceof Error ? e.message : 'Import impossible.' })
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <PageHead title="Réglages" say="Adapte l’application à ta pratique. Tout est enregistré automatiquement." />

      <Row title={`Mode ${modeInfo(settings.mode).title}`} hint="Il décide du parcours et des exercices ouverts. En changer n’efface rien.">
        <Link to="/mode" className={button}>
          Changer de mode
        </Link>
      </Row>

      <Row title="Noms des notes" hint="Do, Ré, Mi ou C, D, E : à toi de choisir.">
        <Segmented<Notation>
          label="Noms des notes"
          value={settings.notation}
          onChange={(v) => set('notation', v)}
          options={[
            { value: 'fr', label: 'Do Ré Mi' },
            { value: 'en', label: 'C D E' },
          ]}
        />
      </Row>

      <Row title="Main qui gratte" hint="Le manche et les schémas s’inversent pour les gauchers.">
        <Segmented<boolean>
          label="Main qui gratte"
          value={settings.leftHanded}
          onChange={(v) => set('leftHanded', v)}
          options={[
            { value: false, label: 'Droitier' },
            { value: true, label: 'Gaucher' },
          ]}
        />
      </Row>

      <Row title="Objectif quotidien" hint="Quelques minutes par jour suffisent.">
        <Segmented<DailyGoal>
          label="Objectif quotidien"
          value={settings.dailyGoalMin}
          onChange={(v) => set('dailyGoalMin', v)}
          options={GOALS.map((g) => ({ value: g, label: `${g} min` }))}
        />
      </Row>

      <Row
        title="Cordes de ta guitare"
        hint="Regarde les trois cordes les plus fines. En acier, elles ressemblent à du fil de métal. En nylon, elles ressemblent à du fil de pêche. Les sons de l’application s’adaptent."
      >
        <Segmented<Cordes>
          label="Cordes de ta guitare"
          value={settings.cordes}
          onChange={(v) => set('cordes', v)}
          options={[
            { value: 'acier', label: 'Acier (folk)' },
            { value: 'nylon', label: 'Nylon (classique)' },
          ]}
        />
      </Row>

      <Row title="Son" hint="Volume des notes, des accords et du métronome. Le son ne démarre que lorsque tu le demandes.">
        <div className="flex flex-col gap-4">
          <Segmented<boolean>
            label="Son"
            value={settings.soundMuted}
            onChange={(v) => set('soundMuted', v)}
            options={[
              { value: false, label: 'Activé' },
              { value: true, label: 'Coupé' },
            ]}
          />
          <label className="flex flex-col gap-2 font-semibold">
            Volume : {Math.round(settings.soundVolume * 100)} %
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(settings.soundVolume * 100)}
              onChange={(e) => set('soundVolume', Number(e.target.value) / 100)}
              disabled={settings.soundMuted}
              className="h-8 w-full accent-[var(--color-ink)]"
            />
          </label>
          <ListenButton label="Tester le son" playing={false} onPlay={() => audio.listenChord('Em')} className="w-full" />
        </div>
      </Row>

      <Row title="Animations" hint="Désactive les mouvements décoratifs. Ton système peut aussi le demander seul.">
        <Segmented<boolean>
          label="Animations"
          value={settings.reduceMotion}
          onChange={(v) => set('reduceMotion', v)}
          options={[
            { value: false, label: 'Normales' },
            { value: true, label: 'Réduites' },
          ]}
        />
      </Row>

      <Row
        title="Sauvegarde"
        hint="Ta progression reste sur cet appareil. Exporte-la pour la garder en sécurité ou la changer d’appareil."
      >
        <div className="flex flex-wrap gap-3">
          <button type="button" className={button} onClick={exportData}>
            Exporter ma sauvegarde
          </button>
          <button type="button" className={button} onClick={() => fileInput.current?.click()}>
            Importer une sauvegarde
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            className="hidden"
            aria-label="Choisir un fichier de sauvegarde"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) void importData(f)
              e.target.value = ''
            }}
          />
        </div>
        <p
          role="status"
          className={
            message
              ? `mt-4 inline-block rounded-xl border-[3px] border-ink px-3 py-1 font-bold ${message.ok ? 'bg-mint' : 'bg-danger'}`
              : 'sr-only'
          }
        >
          {message?.text}
        </p>
      </Row>

      <Row title="Tout effacer" hint="Remet ta progression et tes réglages à zéro. Impossible de revenir en arrière.">
        {confirmReset ? (
          <div className="flex flex-wrap gap-3" role="group" aria-label="Confirmer l’effacement">
            <button
              type="button"
              className="btn-soft bg-danger"
              onClick={() => {
                void reset().then(() => {
                  setConfirmReset(false)
                  setMessage({ ok: true, text: 'Progression effacée.' })
                })
              }}
            >
              Oui, tout effacer
            </button>
            <button type="button" className={button} onClick={() => setConfirmReset(false)}>
              Annuler
            </button>
          </div>
        ) : (
          <button type="button" className={button} onClick={() => setConfirmReset(true)}>
            Réinitialiser ma progression
          </button>
        )}
      </Row>

      <p className="text-center font-semibold text-mute">
        Melokordia est gratuit, sans publicité, sans compte. Rien ne quitte ton appareil.
      </p>
      <p className="text-center text-sm text-mute">
        Sons de guitare : acier par{' '}
        <a className="underline" href="https://freepats.zenvoid.org/Guitar/steel-acoustic-guitar.html">
          Gary Campion et FreePats
        </a>{' '}
        (<a className="underline" href="./sons/acier/LICENCE.txt">GPL 3</a>), nylon par{' '}
        <a className="underline" href="https://freesound.org/people/quartertone/packs/11573/">
          quartertone
        </a>{' '}
        et Nicholaus Brosowsky (<a className="underline" href="./sons/nylon/LICENCE.txt">CC BY</a>), notes retouchées.
      </p>
    </div>
  )
}
