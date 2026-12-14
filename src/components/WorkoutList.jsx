import { useRequest } from '../hooks/useRequest'
import { getWorkouts } from '../services/workoutService'
import Loading from './Loading'
import RequestError from './RequestError'
import WorkoutCard from './WorkoutCard'

// `renderAction` define qué puede hacer el usuario con cada entrenamiento.
function WorkoutList({ renderAction }) {
  const { data: workouts, loading, error, retry } = useRequest(getWorkouts)

  if (loading) return <Loading>Cargando entrenamientos…</Loading>

  if (error) {
    return (
      <RequestError onRetry={retry}>
        No se pudieron cargar los entrenamientos.
      </RequestError>
    )
  }

  return (
    <ul className="workout-grid" aria-label="Entrenamientos disponibles">
      {workouts.map((workout) => (
        <li key={workout.id}>
          <WorkoutCard workout={workout}>{renderAction(workout)}</WorkoutCard>
        </li>
      ))}
    </ul>
  )
}

export default WorkoutList
