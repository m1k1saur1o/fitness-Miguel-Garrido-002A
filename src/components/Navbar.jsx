import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { logout } = useAuth()

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <span className="brand">Fitness App</span>
        <nav className="navbar-links" aria-label="Principal">
          <NavLink to="/dashboard" data-cy="nav-dashboard">Entrenamientos</NavLink>
          <NavLink to="/plans" end data-cy="nav-plans">Mis planes</NavLink>
          <NavLink to="/plans/new" data-cy="nav-create-plan">Crear plan</NavLink>
        </nav>
        <button type="button" className="button button-quiet navbar-logout" onClick={logout}>
          Cerrar sesión
        </button>
      </div>
    </header>
  )
}

export default Navbar
