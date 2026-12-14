import { screen, within } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { server } from '../mocks/server'
import { renderApp } from '../test/utils'

const CATALOG = [
  ['Bulgarian Split Squat', 'Fuerza · 20 min'],
  ['Push Up', 'Fuerza · 15 min'],
  ['Squat', 'Fuerza · 20 min'],
  ['Plank', 'Core · 10 min'],
  ['Burpees', 'Cardio · 15 min'],
  ['Jumping Jacks', 'Cardio · 10 min'],
  ['Lunges', 'Fuerza · 15 min'],
  ['Mountain Climbers', 'Cardio · 12 min'],
  ['Glute Bridge', 'Fuerza · 15 min'],
  ['Bicycle Crunch', 'Core · 12 min'],
]

test('muestra la carga y luego los 10 entrenamientos con sus datos', async () => {
  renderApp('/dashboard')

  expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos…')

  const cards = await screen.findAllByRole('article')
  expect(cards).toHaveLength(CATALOG.length)

  CATALOG.forEach(([title, summary], index) => {
    const card = within(cards[index])
    expect(card.getByRole('heading', { name: title })).toBeInTheDocument()
    expect(card.getByText(summary)).toBeInTheDocument()
    expect(card.getByRole('link', { name: `Ver detalles de ${title}` })).toBeInTheDocument()
  })
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
})

test('informa un fallo del catálogo y permite reintentar', async () => {
  server.use(
    http.get('/api/workouts', () => new HttpResponse(null, { status: 500 }), { once: true }),
  )
  const { user } = renderApp('/dashboard')

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'No se pudieron cargar los entrenamientos.',
  )

  await user.click(screen.getByRole('button', { name: 'Reintentar' }))

  expect(await screen.findAllByRole('article')).toHaveLength(10)
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})
