import { useCallback, useEffect, useState } from 'react'

const LOADING = { data: null, loading: true, error: null }

// `request` recibe un AbortSignal y debe ser una referencia estable.
export function useRequest(request) {
  const [state, setState] = useState(LOADING)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setState(LOADING)

      try {
        const data = await request(controller.signal)
        if (!controller.signal.aborted) {
          setState({ data, loading: false, error: null })
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setState({ data: null, loading: false, error })
        }
      }
    }

    load()

    return () => controller.abort()
  }, [request, attempt])

  const retry = useCallback(() => setAttempt((current) => current + 1), [])

  return { ...state, retry }
}
