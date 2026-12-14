import { Link } from 'react-router-dom'
import WorkoutList from '../components/WorkoutList'
import { getPlans } from '../services/planService'

function Dashboard() {
  const planCount = getPlans().length

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Entrenamientos</h1>
          <p className="muted">Revisa el detalle de cada uno o combínalos en un plan.</p>
        </div>
        <div className="page-actions">
          <Link to="/plans" className="button">
            Ver mis planes ({planCount})
          </Link>
          <Link to="/plans/new" className="button button-primary">
            Crear plan
          </Link>
        </div>
      </div>
      <WorkoutList
        renderAction={(workout) => (
          <Link
            to={`/workouts/${workout.id}`}
            className="button"
            aria-label={`Ver detalles de ${workout.title}`}
            data-cy="workout-details-link"
          >
            Ver detalles
          </Link>
        )}
      />
    </>
  )
}

export default Dashboard
