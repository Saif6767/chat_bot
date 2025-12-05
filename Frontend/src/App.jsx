import React, { useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import Bot from './component/Bot'
import Login from './pages/Login'
import Signup from './pages/Signup'

const App = () => {
  const [token, setToken] = useState(() => localStorage.getItem('authToken'))
  const navigate = useNavigate()

  const handleAuth = (newToken) => {
    if (!newToken) return
    localStorage.setItem('authToken', newToken)
    setToken(newToken)
    navigate('/')
  }

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    setToken(null)
    navigate('/login')
  }

  return (
    <Routes>
      <Route path='/login' element={<Login onAuth={handleAuth} />} />
      <Route path='/signup' element={<Signup onAuth={handleAuth} />} />
      <Route path='/' element={token ? <Bot token={token} onLogout={handleLogout} /> : <Navigate to='/login' replace />} />
      <Route path='*' element={<Navigate to={token ? '/' : '/login'} replace />} />
    </Routes>
  )
}

export default App