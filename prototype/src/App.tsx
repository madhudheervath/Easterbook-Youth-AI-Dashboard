import { Routes, Route, Navigate } from 'react-router-dom'
import ProtoLayout from './components/ProtoLayout'
import Landing from './pages/Landing'
import Student from './pages/Student'
import Educator from './pages/Educator'
import Dashboard from './pages/Dashboard'
import Pipeline from './pages/Pipeline'
import Matrix from './pages/Matrix'

export default function App() {
  return (
    <ProtoLayout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/student" element={<Student />} />
        <Route path="/educator" element={<Educator />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/pipeline" element={<Pipeline />} />
        <Route path="/matrix" element={<Matrix />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ProtoLayout>
  )
}
