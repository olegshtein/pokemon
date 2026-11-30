import AuthPage from './pages/Auth/AuthPage'
import AuthCardTabs from './components/AuthCardTabs/AuthCardTabs'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<AuthPage />}>
          <Route index element={<Navigate to="sign-in" replace />} />
          <Route path="sign-up" element={<AuthCardTabs mode="sign-up" />} />
          <Route path="sign-in" element={<AuthCardTabs mode="sign-in" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
