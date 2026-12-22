import { Accordeur } from '../../components/Accordeur'
import { PageHead } from '../../components/PageHead'
import { useAppState } from '../../state/AppState'

export function AccordeurPage() {
  const { notation, leftHanded } = useAppState().data.settings
  return (
    <div className="flex flex-col gap-6">
      <PageHead title="Accordeur" say="Deux minutes avant de jouer : sur une guitare fausse, même un bon accord sonne faux." />
      <section className="sticker p-5" aria-label="Accorder corde par corde">
        <Accordeur notation={notation} leftHanded={leftHanded} />
      </section>
    </div>
  )
}
