import AuthPage from './pages/Auth/AuthPage'
import AuthCardTabs from './components/AuthCardTabs/AuthCardTabs'
import { ConfigProvider } from 'antd'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import './App.css'

function App() {
  return (
    <ConfigProvider theme={{
      components: {
        Card: {
          borderRadiusLG: 16,
        },
        Input: {
          borderRadius: 2,
        },
        Button: {
          defaultBg: '#365FAC',
          defaultColor: '#FFFFFF',
          borderRadius: 2,
        },
      }
    }}>
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<AuthPage />}>
            <Route index element={<Navigate to="sign-in" replace />} />
            <Route path="sign-up" element={<AuthCardTabs mode="sign-up" />} />
            <Route path="sign-in" element={<AuthCardTabs mode="sign-in" />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  )
}

export default App
