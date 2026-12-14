import { formatDate, formatWorkoutCount } from '../utils/workouts'

function PlanCard({ plan }) {
  return (
    <article className="card plan-card" data-cy="plan-card">
      <h2 data-cy="plan-name">{plan.name}</h2>
      <p className="muted">
        {formatWorkoutCount(plan.workouts.length)} · {plan.totalDuration} min en total
      </p>
      <ol className="plan-workouts">
        {plan.workouts.map((workout) => (
          <li key={workout.id} data-cy="plan-workout">
            <span>{workout.title}</span>
            <span className="muted">{workout.duration} min</span>
          </li>
        ))}
      </ol>
      <p className="muted plan-date">
        Creado el <time dateTime={plan.createdAt}>{formatDate(plan.createdAt)}</time>
      </p>
    </article>
  )
}

export default PlanCard
