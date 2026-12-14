import { screen } from '@testing-library/react'
import { renderApp } from './test/utils'

test.each(['/dashboard', '/workouts/1', '/plans', '/plans/new'])(
  'redirige %s al login sin sesión',
  (path) => {
    renderApp(path, { authenticated: false })

    expect(screen.getByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument()
    expect(window.location.pathname).toBe('/login')
  },
)

test('conserva la sesión al volver a cargar la aplicación', () => {
  const { unmount } = renderApp('/plans')
  unmount()

  renderApp('/plans', { authenticated: false })

  expect(screen.getByRole('heading', { name: 'Mis planes' })).toBeInTheDocument()
})

test('cierra la sesión y vuelve a proteger las rutas', async () => {
  const { user, unmount } = renderApp('/plans')

  await user.click(screen.getByRole('button', { name: 'Cerrar sesión' }))
  expect(window.location.pathname).toBe('/login')
  unmount()

  renderApp('/plans', { authenticated: false })
  expect(window.location.pathname).toBe('/login')
})

test('envía las rutas desconocidas al dashboard', async () => {
  renderApp('/no-existe')

  expect(await screen.findByRole('heading', { name: 'Entrenamientos' })).toBeInTheDocument()
  expect(window.location.pathname).toBe('/dashboard')
})
