import { useState, useEffect, useCallback } from 'react'

const API_URL = '/api/jobs'

function useFetch(url) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const requestKey = `${url}#${attempt}`

  useEffect(() => {
    const controller = new AbortController()
    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          const err = new Error(`Request failed with status ${res.status}`)
          err.status = res.status
          throw err
        }
        return res.json()
      })
      .then((data) => setResult({ key: requestKey, data, error: null }))
      .catch((err) => {
        if (err.name === 'AbortError') return
        console.error('Error fetching data', err)
        setResult({ key: requestKey, data: null, error: err })
      })
    return () => controller.abort()
  }, [url, requestKey])

  const reload = useCallback(() => setAttempt((n) => n + 1), [])
  const loading = result.key !== requestKey

  return {
    data: loading ? null : result.data,
    loading,
    error: loading ? null : result.error,
    reload,
  }
}

export function useJobs() {
  const { data, loading, error, reload } = useFetch(API_URL)
  return { jobs: data ?? [], loading, error, reload }
}

export function useJob(id) {
  const { data, loading, error, reload } = useFetch(`${API_URL}/${id}`)
  return { job: data, loading, error, reload }
}
