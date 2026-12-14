import { createPlan } from './planService'

test('asigna identificadores distintos a planes creados en el mismo instante', () => {
  const now = jest.spyOn(Date, 'now').mockReturnValue(1797205836262)
  const workouts = [{ id: 4, title: 'Plank', duration: 10, category: 'core' }]

  const first = createPlan('Primero', workouts)
  const second = createPlan('Segundo', workouts)
  now.mockRestore()

  expect(first.id).not.toBe(second.id)
})
