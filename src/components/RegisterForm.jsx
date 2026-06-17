import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api/auth'
import { IconUser, IconMail, IconLock, IconCheck, IconSpinner } from './Icons'

export default function RegisterForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '' })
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
      await register(form)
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
        <h1>Crear cuenta</h1>

        {error && <p className="error-message">{error}</p>}

        <label htmlFor="username">Usuario</label>
        <div className="input-wrapper">
          <IconUser />
          <input id="username" name="username" type="text" value={form.username} onChange={handleChange} required placeholder="Tu nombre de usuario" />
        </div>

        <label htmlFor="email">Email</label>
        <div className="input-wrapper">
          <IconMail />
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required placeholder="tu@email.com" />
        </div>

        <label htmlFor="password">Contrasena</label>
        <div className="input-wrapper">
          <IconLock />
          <input id="password" name="password" type="password" value={form.password} onChange={handleChange} required placeholder="Minimo 6 caracteres" />
        </div>

        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? <IconSpinner /> : <IconCheck />}
          {loading ? 'Creando cuenta...' : 'Crear cuenta'}
        </button>

        <p className="auth-link">
          Ya tienes cuenta? <Link to="/login"> Inicia sesion</Link>
        </p>
      </form>
    </div>
  )
}
