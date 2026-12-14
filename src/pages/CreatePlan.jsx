import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TextField from '../components/TextField'
import WorkoutList from '../components/WorkoutList'
import { createPlan } from '../services/planService'
import { formatWorkoutCount, getTotalDuration } from '../utils/workouts'

function CreatePlan() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  // El orden del arreglo es el orden en que el usuario agrega.
  const [selected, setSelected] = useState([])
  const [errors, setErrors] = useState({})

  const isSelected = (workout) => selected.some(({ id }) => id === workout.id)

  function handleNameChange(event) {
    setName(event.target.value)
    setErrors((current) => ({ ...current, name: undefined }))
  }

  function handleAdd(workout) {
    if (isSelected(workout)) return
    setSelected([...selected, workout])
    setErrors((current) => ({ ...current, workouts: undefined }))
  }

  function handleRemove(workout) {
    setSelected(selected.filter(({ id }) => id !== workout.id))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!name.trim()) nextErrors.name = 'Ingresa un nombre para el plan.'
    if (selected.length === 0) nextErrors.workouts = 'Agrega al menos un entrenamiento.'

    if (Object.keys(nextErrors).length === 0) {
      try {
        const plan = createPlan(name, selected)
        navigate('/plans', { state: { savedPlan: plan.name } })
        return
      } catch {
        nextErrors.form = 'No se pudo guardar el plan en este navegador.'
      }
    }

    setErrors(nextErrors)
  }

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Crear plan</h1>
          <p className="muted">Los entrenamientos se guardan en el orden en que los agregas.</p>
        </div>
      </div>
      <form className="plan-form" onSubmit={handleSubmit} noValidate>
        <div className="plan-name">
          <TextField
            id="plan-name"
            label="Nombre del plan"
            maxLength={60}
            autoComplete="off"
            value={name}
            onChange={handleNameChange}
            error={errors.name}
          />
        </div>
        <section className="plan-catalog" aria-labelledby="catalog-title">
          <h2 id="catalog-title">Entrenamientos disponibles</h2>
          <WorkoutList
            renderAction={(workout) => {
              const added = isSelected(workout)
              return (
                <button
                  type="button"
                  className="button"
                  disabled={added}
                  onClick={() => handleAdd(workout)}
                  aria-label={`${added ? 'Agregado' : 'Agregar'}: ${workout.title}`}
                  data-cy="add-workout"
                >
                  {added ? 'Agregado' : 'Agregar'}
                </button>
              )
            }}
          />
        </section>
        <section className="card plan-summary" aria-labelledby="summary-title">
          <h2 id="summary-title">Tu plan</h2>
          <p className="muted" aria-live="polite" data-cy="plan-total">
            {formatWorkoutCount(selected.length)} · {getTotalDuration(selected)} min en total
          </p>
          {selected.length === 0 ? (
            <p className="empty-selection">Aún no agregas entrenamientos.</p>
          ) : (
            <ol className="plan-workouts" aria-label="Entrenamientos del plan">
              {selected.map((workout) => (
                <li key={workout.id} data-cy="selected-workout">
                  <span>{workout.title}</span>
                  <button
                    type="button"
                    className="button button-quiet"
                    onClick={() => handleRemove(workout)}
                    aria-label={`Eliminar ${workout.title}`}
                  >
                    Eliminar
                  </button>
                </li>
              ))}
            </ol>
          )}
          {(errors.workouts || errors.form) && (
            <p className="field-error" role="alert">
              {errors.workouts || errors.form}
            </p>
          )}
          <button type="submit" className="button button-primary" data-cy="save-plan">
            Guardar plan
          </button>
        </section>
      </form>
    </>
  )
}

export default CreatePlan
