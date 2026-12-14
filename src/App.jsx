import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import PrivateLayout from './components/PrivateLayout'
import { AuthProvider } from './context/AuthContext'
import CreatePlan from './pages/CreatePlan'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import MyPlans from './pages/MyPlans'
import WorkoutDetails from './pages/WorkoutDetails'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<PrivateLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/workouts/:id" element={<WorkoutDetails />} />
            <Route path="/plans" element={<MyPlans />} />
            <Route path="/plans/new" element={<CreatePlan />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
