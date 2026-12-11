import { createContext, useContext } from 'react'

export const SmoothScrollContext = createContext({ scrollTo: () => {}, stop: () => {}, start: () => {} })

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}
