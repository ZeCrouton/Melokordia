import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Offline } from '../components/Offline'
import { useAudioSettings } from '../audio/hooks'
import { transport } from '../audio/transport'
import { AppStateProvider, useAppState } from '../state/AppState'
import { AccordeurPage } from '../features/accordeur/AccordeurPage'
import { Dashboard } from '../features/dashboard/Dashboard'
import { Explorer } from '../features/explorer/Explorer'
import { Exercices } from '../features/exercices/Exercices'
import { Pratique, Theme } from '../features/exercices/Pratique'
import { Serie } from '../features/exercices/Serie'
import { Parcours } from '../features/parcours/Parcours'
import { Progres } from '../features/progres/Progres'
import { Reglages } from '../features/reglages/Reglages'
import { Lecon } from '../features/lecon/Lecon'
import { Seance } from '../features/seance/Seance'
import { ChoixMode } from '../features/mode/ChoixMode'
import { Layout } from './Layout'

/** Applique le volume choisi, et coupe tout son quand on change de page. */
function AudioSync() {
  useAudioSettings()
  const { pathname } = useLocation()
  useEffect(() => () => transport.stop(), [pathname])
  return null
}

/** Tant que le mode n'est pas choisi, chaque adresse mène à la question. */
function Screens() {
  const { mode } = useAppState().data.settings
  if (!mode) return <ChoixMode />
  return (
    <Routes>
      <Route path="mode" element={<ChoixMode />} />
      <Route path="lecon/:id" element={<Lecon />} />
      <Route path="serie/:famille" element={<Serie />} />
      <Route path="pratique/:univers/:exercice" element={<Pratique />} />
      <Route path="seance/:univers?" element={<Seance />} />
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="parcours" element={<Parcours />} />
        <Route path="exercices" element={<Exercices />} />
        <Route path="exercices/:univers" element={<Theme />} />
        <Route path="accordeur" element={<AccordeurPage />} />
        <Route path="explorer" element={<Explorer />} />
        <Route path="progres" element={<Progres />} />
        <Route path="reglages" element={<Reglages />} />
        <Route path="*" element={<Dashboard />} />
      </Route>
    </Routes>
  )
}

/** Chaque écran s'ouvre en haut : sans cela, il hérite de la position de défilement de la liste d'où l'on vient. */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <AppStateProvider>
      <HashRouter>
        <AudioSync />
        <Offline />
        <ScrollToTop />
        <Screens />
      </HashRouter>
    </AppStateProvider>
  )
}
