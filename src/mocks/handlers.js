import { delay, http, HttpResponse } from 'msw'
import { graphql } from 'msw/graphql'
import { workouts } from './data'

const api = graphql.link('/graphql')

export const handlers = [
  http.get('/api/workouts', async () => {
    await delay()

    return HttpResponse.json({
      workouts: workouts.map(({ id, title, duration, category }) => ({
        id,
        title,
        duration,
        category,
      })),
    })
  }),

  api.query('GetWorkoutDetails', async ({ variables }) => {
    await delay()

    // El tipo ID de GraphQL se serializa como string.
    const workout = workouts.find(({ id }) => String(id) === String(variables.id))

    return HttpResponse.json({
      data: { workout: workout ? { ...workout, id: String(workout.id) } : null },
    })
  }),
]
