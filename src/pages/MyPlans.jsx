import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import PlanCard from '../components/PlanCard'
import { getPlans } from '../services/planService'

function MyPlans() {
  const location = useLocation()
  const navigate = useNavigate()
  const [plans] = useState(getPlans)
  const [savedPlan] = useState(location.state?.savedPlan)

  // Se limpia el historial para no repetir la confirmación al recargar.
  useEffect(() => {
    if (location.state?.savedPlan) {
      navigate(location.pathname, { replace: true, state: null })
    }
  }, [location, navigate])

  return (
    <>
      <div className="page-header">
        <h1>Mis planes</h1>
        {plans.length > 0 && (
          <Link to="/plans/new" className="button button-primary">
            Crear plan
          </Link>
        )}
      </div>
      {savedPlan && (
        <p className="notice notice-success" role="status" data-cy="plan-saved">
          El plan «{savedPlan}» se guardó correctamente.
        </p>
      )}
      {plans.length === 0 ? (
        <div className="empty-state">
          <h2>Aún no tienes planes</h2>
          <p className="muted">Elige entrenamientos del catálogo y arma el primero.</p>
          <Link to="/plans/new" className="button button-primary">
            Crear plan
          </Link>
        </div>
      ) : (
        <div className="plan-grid">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
      )}
    </>
  )
}

export default MyPlans
