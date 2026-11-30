import AuthPage from './pages/Auth/AuthPage'
import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/sign-up" element={<AuthPage mode="sign-up" />} />
        <Route path="/auth/sign-in" element={<AuthPage mode="sign-in" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
