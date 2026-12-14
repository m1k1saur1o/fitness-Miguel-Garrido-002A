import { screen, within } from '@testing-library/react'
import { getPlans } from '../services/planService'
import { renderApp } from '../test/utils'

async function renderCreatePlan() {
  const { user } = renderApp('/plans/new')
  await screen.findByRole('list', { name: 'Entrenamientos disponibles' })

  return {
    user,
    add: (title) => user.click(screen.getByRole('button', { name: `Agregar: ${title}` })),
    save: () => user.click(screen.getByRole('button', { name: 'Guardar plan' })),
  }
}

function getSelectedTitles() {
  const list = screen.getByRole('list', { name: 'Entrenamientos del plan' })
  return within(list)
    .getAllByRole('listitem')
    .map((item) => item.firstElementChild.textContent)
}

test('ofrece los 10 entrenamientos y agrega los elegidos en orden de selección', async () => {
  const { add } = await renderCreatePlan()
  expect(screen.getAllByRole('button', { name: /^Agregar: / })).toHaveLength(10)

  await add('Squat')
  await add('Burpees')
  await add('Bicycle Crunch')
  await add('Push Up')

  expect(getSelectedTitles()).toEqual(['Squat', 'Burpees', 'Bicycle Crunch', 'Push Up'])
  expect(screen.getByText('4 entrenamientos · 62 min en total')).toBeInTheDocument()
})

test('no permite agregar dos veces el mismo entrenamiento', async () => {
  const { user, add } = await renderCreatePlan()

  await add('Plank')
  const added = screen.getByRole('button', { name: 'Agregado: Plank' })
  expect(added).toBeDisabled()
  await user.click(added)

  expect(getSelectedTitles()).toEqual(['Plank'])
})

test('elimina un entrenamiento y lo agrega al final si se vuelve a elegir', async () => {
  const { user, add } = await renderCreatePlan()
  await add('Squat')
  await add('Plank')
  await add('Lunges')

  await user.click(screen.getByRole('button', { name: 'Eliminar Squat' }))
  expect(getSelectedTitles()).toEqual(['Plank', 'Lunges'])
  expect(screen.getByText('2 entrenamientos · 25 min en total')).toBeInTheDocument()

  await add('Squat')
  expect(getSelectedTitles()).toEqual(['Plank', 'Lunges', 'Squat'])
})

test('no guarda un plan sin nombre ni entrenamientos', async () => {
  const { user, add, save } = await renderCreatePlan()
  const name = screen.getByLabelText('Nombre del plan')

  await user.type(name, '   ')
  await save()
  expect(name).toHaveAccessibleDescription('Ingresa un nombre para el plan.')
  expect(screen.getByRole('alert')).toHaveTextContent('Agrega al menos un entrenamiento.')

  await add('Plank')
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  await save()
  expect(name).toBeInvalid()

  expect(window.location.pathname).toBe('/plans/new')
  expect(getPlans()).toEqual([])
})

test('guarda el plan y confirma el resultado', async () => {
  const { user, add, save } = await renderCreatePlan()

  await user.type(screen.getByLabelText('Nombre del plan'), 'Rutina de lunes')
  await add('Plank')
  await add('Bulgarian Split Squat')
  await save()

  expect(await screen.findByRole('status')).toHaveTextContent(
    'El plan «Rutina de lunes» se guardó correctamente.',
  )
  expect(getPlans()).toEqual([
    expect.objectContaining({
      name: 'Rutina de lunes',
      totalDuration: 30,
      createdAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/),
      workouts: [
        expect.objectContaining({ title: 'Plank' }),
        expect.objectContaining({ title: 'Bulgarian Split Squat' }),
      ],
    }),
  ])
})

test('avisa si el navegador no puede guardar el plan', async () => {
  const { user, add, save } = await renderCreatePlan()
  await user.type(screen.getByLabelText('Nombre del plan'), 'Sin espacio')
  await add('Plank')

  const setItem = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('QuotaExceededError')
  })
  await save()
  setItem.mockRestore()

  expect(screen.getByRole('alert')).toHaveTextContent('No se pudo guardar el plan')
  expect(getSelectedTitles()).toEqual(['Plank'])
})
