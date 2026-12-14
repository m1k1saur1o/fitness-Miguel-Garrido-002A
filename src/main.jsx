import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/global.css'

// MSW es el único backend de la aplicación, así que se inicia en todos los
// entornos. Al conectar una API real, basta con eliminar esta función.
async function enableMocking() {
  const { worker } = await import('./mocks/browser')
  await worker.start({ onUnhandledFrame: 'bypass', quiet: true })
}

enableMocking()
  .catch((error) => console.error('No se pudo iniciar MSW:', error))
  .then(() => {
    createRoot(document.getElementById('root')).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
  })
