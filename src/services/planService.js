import { readStorage, writeStorage } from '../utils/storage'
import { getTotalDuration } from '../utils/workouts'

const PLANS_KEY = 'plans'

export function getPlans() {
  const plans = readStorage(PLANS_KEY, [])
  return Array.isArray(plans) ? plans : []
}

export function createPlan(name, workouts) {
  const trimmedName = name.trim()

  if (!trimmedName || workouts.length === 0) {
    throw new Error('El plan necesita un nombre y al menos un entrenamiento.')
  }

  const plan = {
    id: crypto.randomUUID(),
    name: trimmedName,
    workouts,
    totalDuration: getTotalDuration(workouts),
    createdAt: new Date().toISOString(),
  }

  writeStorage(PLANS_KEY, [...getPlans(), plan])
  return plan
}
