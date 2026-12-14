import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import TextField from '../components/TextField'
import { useAuth } from '../context/AuthContext'

function Login() {
  const { user, login } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})

  if (user) return <Navigate to="/dashboard" replace />

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!username.trim()) nextErrors.username = 'Ingresa tu usuario.'
    if (!password) nextErrors.password = 'Ingresa tu contraseña.'

    if (Object.keys(nextErrors).length === 0 && !login(username.trim(), password)) {
      nextErrors.form = 'Usuario o contraseña incorrectos.'
    }

    setErrors(nextErrors)
  }

  return (
    <main className="login">
      <form className="card login-card" onSubmit={handleSubmit} noValidate>
        <div>
          <p className="brand">Fitness App</p>
          <h1>Iniciar sesión</h1>
        </div>
        {errors.form && (
          <p className="notice notice-error" role="alert">
            {errors.form}
          </p>
        )}
        <TextField
          id="username"
          label="Usuario"
          autoComplete="username"
          autoCapitalize="none"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          error={errors.username}
        />
        <TextField
          id="password"
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={errors.password}
        />
        <button type="submit" className="button button-primary" data-cy="login-submit">
          Iniciar sesión
        </button>
      </form>
    </main>
  )
}

export default Login
