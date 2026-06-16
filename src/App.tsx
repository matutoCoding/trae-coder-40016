import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Dashboard from '@/pages/Dashboard'
import Receiving from '@/pages/Receiving'
import MoldPreparation from '@/pages/MoldPreparation'
import PressVulcanization from '@/pages/PressVulcanization'
import AutoclaveVulcanization from '@/pages/AutoclaveVulcanization'
import Demolding from '@/pages/Demolding'
import VisualInspection from '@/pages/VisualInspection'
import PhysicalTesting from '@/pages/PhysicalTesting'
import EnergyStats from '@/pages/EnergyStats'

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/receiving" element={<Receiving />} />
          <Route path="/mold-preparation" element={<MoldPreparation />} />
          <Route path="/press-vulcanization" element={<PressVulcanization />} />
          <Route path="/autoclave-vulcanization" element={<AutoclaveVulcanization />} />
          <Route path="/demolding" element={<Demolding />} />
          <Route path="/visual-inspection" element={<VisualInspection />} />
          <Route path="/physical-testing" element={<PhysicalTesting />} />
          <Route path="/energy-stats" element={<EnergyStats />} />
        </Route>
      </Routes>
    </Router>
  )
}
