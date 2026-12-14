const GET_WORKOUT_DETAILS = `
  query GetWorkoutDetails($id: ID!) {
    workout(id: $id) {
      id
      title
      description
      category
      duration
      exercises {
        name
        sets
        repetitions
        restTime
        calories
      }
    }
  }
`

async function request(query, variables, signal) {
  const response = await fetch('/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
    signal,
  })

  if (!response.ok) {
    throw new Error(`POST /graphql respondió ${response.status}`)
  }

  const { data, errors } = await response.json()

  if (errors?.length) {
    throw new Error(errors[0].message)
  }

  return data
}

// Devuelve null cuando el entrenamiento no existe.
export async function getWorkoutDetails(id, signal) {
  const { workout } = await request(GET_WORKOUT_DETAILS, { id }, signal)
  return workout
}
