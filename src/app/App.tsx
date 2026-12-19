import { HashRouter, Route, Routes } from 'react-router-dom'
import { AppStateProvider } from '../state/AppState'
import { Dashboard } from '../features/dashboard/Dashboard'
import { Explorer } from '../features/explorer/Explorer'
import { Exercices } from '../features/exercices/Exercices'
import { Parcours } from '../features/parcours/Parcours'
import { Progres } from '../features/progres/Progres'
import { Reglages } from '../features/reglages/Reglages'
import { Lecon } from '../features/lecon/Lecon'
import { Layout } from './Layout'

export default function App() {
  return (
    <AppStateProvider>
      <HashRouter>
        <Routes>
          <Route path="lecon/:id" element={<Lecon />} />
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="parcours" element={<Parcours />} />
            <Route path="exercices" element={<Exercices />} />
            <Route path="explorer" element={<Explorer />} />
            <Route path="progres" element={<Progres />} />
            <Route path="reglages" element={<Reglages />} />
            <Route path="*" element={<Dashboard />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppStateProvider>
  )
}
