import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useStore } from './store'
import Layout from './components/Layout'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import FoodTracker from './pages/FoodTracker'
import ExerciseTracker from './pages/ExerciseTracker'
import WaterTracker from './pages/WaterTracker'
import WeightLog from './pages/WeightLog'
import Progress from './pages/Progress'
import Settings from './pages/Settings'

export default function App() {
  const setupComplete = useStore(s => s.profile.setupComplete)

  return (
    <BrowserRouter>
      <Routes>
        {!setupComplete ? (
          <Route path="*" element={<Onboarding />} />
        ) : (
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/food" element={<FoodTracker />} />
            <Route path="/exercise" element={<ExerciseTracker />} />
            <Route path="/water" element={<WaterTracker />} />
            <Route path="/weight" element={<WeightLog />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        )}
      </Routes>
    </BrowserRouter>
  )
}
