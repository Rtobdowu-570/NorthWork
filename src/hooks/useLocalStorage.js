import { useState, useEffect, useCallback, useRef } from 'react'
import { SAVED_JOBS_KEY } from '../utils/constants'

// Lets every component using the same key see a new value straight away.
const SYNC_EVENT = 'local-storage-sync'

function readValue(key, initialValue) {
  try {
    const jobItem = localStorage.getItem(key)
    return jobItem !== null ? JSON.parse(jobItem) : initialValue;
  }
  catch (error) {
    console.error('Error reading localStorage', error)
    return initialValue;
  }
}

export function useLocalStorage(key, initialValue) {
  const initialRef = useRef(initialValue)
  const [savedJob, setSavedJob] = useState(() => readValue(key, initialValue));

  const setValue = useCallback((next) => {
    const resolved = typeof next === 'function' ? next(readValue(key, initialRef.current)) : next
    try {
      localStorage.setItem(key, JSON.stringify(resolved));
    }
    catch (error) {
      console.error('Error writing to localStorage', error)
    }
    setSavedJob(resolved)
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: key }))
  }, [key])

  useEffect(() => {
    const sync = (event) => {
      const changedKey = event.type === 'storage' ? event.key : event.detail
      if (changedKey === key) setSavedJob(readValue(key, initialRef.current))
    }
    window.addEventListener('storage', sync)
    window.addEventListener(SYNC_EVENT, sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener(SYNC_EVENT, sync)
    }
  }, [key])

  return [savedJob, setValue]
}

export function useSavedJobs() {
  const [savedIds, setSavedIds] = useLocalStorage(SAVED_JOBS_KEY, [])
  const isSaved = (id) => savedIds.includes(id)
  const toggleSaved = (id) =>
    setSavedIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]))
  return { savedIds, isSaved, toggleSaved }
}
