import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/client'

export default function Register() {
  const [form, setForm] = useState({
    userName: '',
    userFirstName: '',
    userLastName: '',
    userPassword: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')
    try {
      await api.post('/createNewUser', form)
      setSuccess('Account created. You can sign in now.')
      setTimeout(() => navigate('/login'), 800)
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold">Register</h1>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {success && <p className="text-green-600 text-sm">{success}</p>}
        <div>
          <label className="block text-sm">Username</label>
          <input className="border rounded w-full p-2" value={form.userName} onChange={(e) => update('userName', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm">First name</label>
            <input className="border rounded w-full p-2" value={form.userFirstName} onChange={(e) => update('userFirstName', e.target.value)} />
          </div>
          <div>
            <label className="block text-sm">Last name</label>
            <input className="border rounded w-full p-2" value={form.userLastName} onChange={(e) => update('userLastName', e.target.value)} />
          </div>
        </div>
        <div>
          <label className="block text-sm">Password</label>
          <input type="password" className="border rounded w-full p-2" value={form.userPassword} onChange={(e) => update('userPassword', e.target.value)} />
        </div>
        <button type="submit" className="w-full bg-black text-white py-2 rounded">Create account</button>
        <p className="text-sm">
          Have an account? <Link to="/login" className="underline">Login</Link>
        </p>
      </form>
    </div>
  )
}