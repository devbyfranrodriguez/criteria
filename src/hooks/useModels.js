import { useEffect, useState } from 'react'

export function useModels() {
  const [models, setModels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const base = import.meta.env.BASE_URL
    fetch(`${import.meta.env.BASE_URL}models.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => setModels(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false))
  }, [])

  return { models, loading, error }
}