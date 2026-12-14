import { screen, within } from '@testing-library/react'
import { HttpResponse } from 'msw'
import { graphql } from 'msw/graphql'
import { server } from '../mocks/server'
import { renderApp } from '../test/utils'

const api = graphql.link('/graphql')

function getDatum(container, term) {
  return within(container).getByText(term).nextElementSibling
}

test('muestra los detalles del entrenamiento elegido en el catálogo', async () => {
  const { user } = renderApp('/dashboard')

  await user.click(await screen.findByRole('link', { name: 'Ver detalles de Plank' }))

  expect(await screen.findByRole('heading', { name: 'Plank', level: 1 })).toBeInTheDocument()
  expect(window.location.pathname).toBe('/workouts/4')
  expect(screen.getByText(/Ejercicios isométricos para la zona media/)).toBeInTheDocument()

  const details = screen.getByRole('article')
  expect(getDatum(details, 'Categoría')).toHaveTextContent('Core')
  expect(getDatum(details, 'Duración estimada')).toHaveTextContent('10 min')
  expect(getDatum(details, 'Calorías estimadas')).toHaveTextContent('48 kcal')

  const exercises = screen.getAllByRole('listitem')
  expect(exercises).toHaveLength(3)
  expect(within(exercises[0]).getByRole('heading')).toHaveTextContent('Plank frontal')
  expect(getDatum(exercises[0], 'Series')).toHaveTextContent('3')
  expect(getDatum(exercises[0], 'Repeticiones por serie')).toHaveTextContent('45 s')
  expect(getDatum(exercises[0], 'Descanso')).toHaveTextContent('30 s')
  expect(getDatum(exercises[0], 'Calorías')).toHaveTextContent('18 kcal')
})

test('avisa cuando el entrenamiento no existe', async () => {
  renderApp('/workouts/999')

  expect(
    await screen.findByRole('heading', { name: 'Entrenamiento no encontrado' }),
  ).toBeInTheDocument()
})

test.each([
  ['un error de GraphQL', () => HttpResponse.json({ errors: [{ message: 'Fallo' }] })],
  ['un error HTTP', () => new HttpResponse(null, { status: 500 })],
])('informa %s y permite reintentar', async (_, resolver) => {
  server.use(api.query('GetWorkoutDetails', resolver, { once: true }))
  const { user } = renderApp('/workouts/1')

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'No se pudieron cargar los detalles del entrenamiento.',
  )

  await user.click(screen.getByRole('button', { name: 'Reintentar' }))

  expect(
    await screen.findByRole('heading', { name: 'Bulgarian Split Squat', level: 1 }),
  ).toBeInTheDocument()
})
