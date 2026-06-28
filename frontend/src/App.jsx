import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import WelcomePage from './pages/WelcomePage'
import LoginPage from './pages/LoginPage'
import CreateAccountPage from './pages/CreateAccountPage'
import AccountSettingsPage from './pages/AccountSettingsPage'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4">
        <div className="w-97.5 h-211 bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<CreateAccountPage />} />
            <Route path="/account" element={<AccountSettingsPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
