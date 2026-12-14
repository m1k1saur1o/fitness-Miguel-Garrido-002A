import { screen, within } from '@testing-library/react'
import { createPlan } from '../services/planService'
import { renderApp } from '../test/utils'

const plank = { id: 4, title: 'Plank', duration: 10, category: 'core' }
const squat = { id: 3, title: 'Squat', duration: 20, category: 'strength' }
const burpees = { id: 5, title: 'Burpees', duration: 15, category: 'cardio' }

test('muestra un mensaje cuando no hay planes', () => {
  renderApp('/plans')

  expect(screen.getByRole('heading', { name: 'Aún no tienes planes' })).toBeInTheDocument()
  expect(screen.queryByRole('article')).not.toBeInTheDocument()
})

test('muestra los planes creados con sus entrenamientos en orden', () => {
  createPlan('Fuerza y cardio', [squat, plank, burpees])
  createPlan('Solo core', [plank])
  renderApp('/plans')

  const [first, second] = screen.getAllByRole('article')

  expect(within(first).getByRole('heading', { name: 'Fuerza y cardio' })).toBeInTheDocument()
  expect(within(first).getByText('3 entrenamientos · 45 min en total')).toBeInTheDocument()
  expect(
    within(first).getAllByRole('listitem').map((item) => item.firstElementChild.textContent),
  ).toEqual(['Squat', 'Plank', 'Burpees'])

  expect(within(second).getByRole('heading', { name: 'Solo core' })).toBeInTheDocument()
  expect(within(second).getByText('1 entrenamiento · 10 min en total')).toBeInTheDocument()
})

test('ignora datos guardados corruptos', () => {
  localStorage.setItem('fitness-app:plans', '{no es json')
  renderApp('/plans')

  expect(screen.getByRole('heading', { name: 'Aún no tienes planes' })).toBeInTheDocument()
})
