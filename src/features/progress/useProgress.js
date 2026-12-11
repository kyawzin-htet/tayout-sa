import { useEffect, useReducer } from 'react'
import { reducer } from './reducer.js'
import { init } from './state.js'
import { saveProgress } from './storage.js'

// Progress state, persisted to localStorage on every change.
export function useProgress() {
  const [state, dispatch] = useReducer(reducer, null, init)
  useEffect(() => saveProgress(state), [state])
  return [state, dispatch]
}
