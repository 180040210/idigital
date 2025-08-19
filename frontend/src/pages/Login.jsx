import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import api from '../api/client'
import { useAuthStore } from '../store/auth'

export default function Login() {
  const [userName, setUserName] = useState('')
  const [userPassword, setUserPassword] = useState('')
  const [error, setError] = useState('')
  const login = useAuthStore((s) => s.login)
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const { data } = await api.post('/authenticate', { userName, userPassword })
      login(data.user, data.jwtToken)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold">Sign in</h1>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <div>
          <label className="block text-sm">Username</label>
          <input className="border rounded w-full p-2" value={userName} onChange={(e) => setUserName(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm">Password</label>
          <input type="password" className="border rounded w-full p-2" value={userPassword} onChange={(e) => setUserPassword(e.target.value)} />
        </div>
        <button type="submit" className="w-full bg-black text-white py-2 rounded">Login</button>
        <p className="text-sm">
          No account? <Link to="/register" className="underline">Register</Link>
        </p>
      </form>
    </div>
  )
}