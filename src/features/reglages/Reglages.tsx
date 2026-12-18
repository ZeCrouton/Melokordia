import { useRef, useState, type ReactNode } from 'react'
import { Segmented } from '../../components/Segmented'
import { dayKey } from '../../engine/stats'
import { useAppState } from '../../state/AppState'
import { GOALS, parseImport, type DailyGoal, type Notation } from '../../storage/schema'

function Row({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <div className="border-b border-line/70 py-6">
      <h3 className="text-lg">{title}</h3>
      {hint && <p className="mt-1 text-mute">{hint}</p>}
      <div className="mt-3">{children}</div>
    </div>
  )
}

const button =
  'inline-flex min-h-12 items-center rounded-xl border border-line bg-deep px-5 font-medium hover:border-mute'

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
    <div>
      <h1 className="text-4xl">Réglages</h1>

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
        <p role="status" className={`mt-3 ${message ? (message.ok ? 'text-finger-3' : 'text-danger') : 'sr-only'}`}>
          {message?.text}
        </p>
      </Row>

      <Row title="Tout effacer" hint="Remet ta progression et tes réglages à zéro. Impossible de revenir en arrière.">
        {confirmReset ? (
          <div className="flex flex-wrap gap-3" role="group" aria-label="Confirmer l’effacement">
            <button
              type="button"
              className="inline-flex min-h-12 items-center rounded-xl bg-danger px-5 font-bold text-night"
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

      <p className="mt-8 text-mute">
        Melokordia est gratuit, sans publicité, sans compte. Rien ne quitte ton appareil.
      </p>
    </div>
  )
}
