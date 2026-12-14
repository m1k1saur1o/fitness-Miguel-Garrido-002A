const CATEGORY_LABELS = {
  strength: 'Fuerza',
  core: 'Core',
  cardio: 'Cardio',
}

export function getCategoryLabel(category) {
  return CATEGORY_LABELS[category] ?? category
}

export function getTotalDuration(workouts) {
  return workouts.reduce((total, workout) => total + workout.duration, 0)
}

export function formatWorkoutCount(count) {
  return `${count} ${count === 1 ? 'entrenamiento' : 'entrenamientos'}`
}

export function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('es-CL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
