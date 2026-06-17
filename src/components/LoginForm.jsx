import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../api/auth'
import { IconMail, IconLock, IconCheck, IconSpinner } from './Icons'

export default function LoginForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await login(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err.details?.[0]?.message || err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1>Iniciar sesion</h1>

        {error && <p className="error-message">{error}</p>}

        <label htmlFor="email">Email</label>
        <div className="input-wrapper">
          <IconMail />
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="tu@email.com" />
        </div>

        <label htmlFor="password">Contrasena</label>
        <div className="input-wrapper">
          <IconLock />
          <input id="password" name="password" type="password" value={form.password} onChange={handleChange} required placeholder="Tu contrasena" />
        </div>

        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? <IconSpinner /> : <IconCheck />}
          {loading ? 'Entrando...' : 'Entrar'}
        </button>

        <p className="auth-link">
          No tienes cuenta? <Link to="/register"> Registrate</Link>
        </p>
      </form>
    </div>
  )
}
