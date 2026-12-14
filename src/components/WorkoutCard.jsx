import { getCategoryLabel } from '../utils/workouts'

function WorkoutCard({ workout, children }) {
  return (
    <article className="card workout-card" data-cy="workout-card">
      <div>
        <h3 data-cy="workout-title">{workout.title}</h3>
        <p className="muted">
          {getCategoryLabel(workout.category)} · {workout.duration} min
        </p>
      </div>
      {children}
    </article>
  )
}

export default WorkoutCard
