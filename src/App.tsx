import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { CockpitPage } from './pages/CockpitPage'
import { ContextPage } from './pages/ContextPage'
import { DiagnosticPage } from './pages/DiagnosticPage'
import { Home } from './pages/Home'
import MapPage from './pages/MapPage'
import { PlanPage } from './pages/PlanPage'
import { ResultsPage } from './pages/ResultsPage'
import { SystemsCheckPage } from './pages/SystemsCheckPage'

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Home />} />
        <Route path="context" element={<ContextPage />} />
        <Route path="diagnostic" element={<DiagnosticPage />} />
        <Route path="results" element={<ResultsPage />} />
        <Route path="plan" element={<PlanPage />} />
        <Route path="cockpit" element={<CockpitPage />} />
        <Route path="map" element={<MapPage />} />
        <Route path="systems-check" element={<SystemsCheckPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
