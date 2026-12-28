"use client"

import { useReducedMotion } from "framer-motion"
import { useEffect, useState } from "react"

/* Reduced-motion preference, but only after hydration, so the server and the
   first client render always match. */
export function useStill() {
  const pref = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted && !!pref
}
