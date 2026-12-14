export async function getWorkouts(signal) {
  const response = await fetch('/api/workouts', { signal })

  if (!response.ok) {
    throw new Error(`GET /api/workouts respondió ${response.status}`)
  }

  const { workouts } = await response.json()
  return workouts
}
