import { screen } from '@testing-library/react'
import { renderApp } from '../test/utils'

const renderLogin = () => renderApp('/login', { authenticated: false })
const submit = () => screen.getByRole('button', { name: 'Iniciar sesión' })

test('muestra el formulario de inicio de sesión', () => {
  renderLogin()

  expect(screen.getByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument()
  expect(screen.getByLabelText('Usuario')).toBeInTheDocument()
  expect(screen.getByLabelText('Contraseña')).toHaveAttribute('type', 'password')
})

test('exige usuario y contraseña', async () => {
  const { user } = renderLogin()

  await user.click(submit())

  expect(screen.getByLabelText('Usuario')).toHaveAccessibleDescription('Ingresa tu usuario.')
  expect(screen.getByLabelText('Contraseña')).toHaveAccessibleDescription('Ingresa tu contraseña.')
  expect(window.location.pathname).toBe('/login')
})

test('rechaza credenciales incorrectas', async () => {
  const { user } = renderLogin()

  await user.type(screen.getByLabelText('Usuario'), 'admin')
  await user.type(screen.getByLabelText('Contraseña'), 'incorrecta')
  await user.click(submit())

  expect(screen.getByRole('alert')).toHaveTextContent('Usuario o contraseña incorrectos.')
  expect(window.location.pathname).toBe('/login')
})

test('accede al dashboard con credenciales válidas', async () => {
  const { user } = renderLogin()

  await user.type(screen.getByLabelText('Usuario'), 'admin')
  await user.type(screen.getByLabelText('Contraseña'), '123456')
  await user.click(submit())

  expect(await screen.findByRole('heading', { name: 'Entrenamientos' })).toBeInTheDocument()
  expect(window.location.pathname).toBe('/dashboard')
})
