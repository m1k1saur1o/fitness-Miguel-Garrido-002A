import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import Loading from '../components/Loading'
import RequestError from '../components/RequestError'
import { useRequest } from '../hooks/useRequest'
import { getWorkoutDetails } from '../services/graphqlService'
import { getCategoryLabel } from '../utils/workouts'

function WorkoutDetails() {
  const { id } = useParams()
  const request = useCallback((signal) => getWorkoutDetails(id, signal), [id])
  const { data: workout, loading, error, retry } = useRequest(request)

  return (
    <>
      <Link to="/dashboard" className="back-link">
        ← Volver a entrenamientos
      </Link>
      {loading ? (
        <Loading>Cargando detalles…</Loading>
      ) : error ? (
        <RequestError onRetry={retry}>
          No se pudieron cargar los detalles del entrenamiento.
        </RequestError>
      ) : workout ? (
        <Details workout={workout} />
      ) : (
        <h1>Entrenamiento no encontrado</h1>
      )}
    </>
  )
}

function Details({ workout }) {
  const totalCalories = workout.exercises.reduce(
    (total, exercise) => total + exercise.calories,
    0,
  )

  return (
    <article>
      <h1 data-cy="details-title">{workout.title}</h1>
      <p className="details-description">{workout.description}</p>
      <dl className="stats">
        <div>
          <dt>Categoría</dt>
          <dd>{getCategoryLabel(workout.category)}</dd>
        </div>
        <div>
          <dt>Duración estimada</dt>
          <dd>{workout.duration} min</dd>
        </div>
        <div>
          <dt>Calorías estimadas</dt>
          <dd>{totalCalories} kcal</dd>
        </div>
      </dl>
      <h2>Ejercicios</h2>
      <ol className="exercise-list">
        {workout.exercises.map((exercise) => (
          <li key={exercise.name} className="card" data-cy="exercise">
            <h3>{exercise.name}</h3>
            <dl className="exercise-data">
              <div>
                <dt>Series</dt>
                <dd>{exercise.sets}</dd>
              </div>
              <div>
                <dt>Repeticiones por serie</dt>
                <dd>{exercise.repetitions}</dd>
              </div>
              <div>
                <dt>Descanso</dt>
                <dd>{exercise.restTime} s</dd>
              </div>
              <div>
                <dt>Calorías</dt>
                <dd>{exercise.calories} kcal</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </article>
  )
}

export default WorkoutDetails
