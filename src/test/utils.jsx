import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'
import { login } from '../services/authService'

// Renderiza la aplicación completa en la ruta indicada.
export function renderApp(path, { authenticated = true } = {}) {
  if (authenticated) login('admin', '123456')
  window.history.replaceState(null, '', path)

  return { user: userEvent.setup(), ...render(<App />) }
}
