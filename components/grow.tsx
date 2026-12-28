"use client"

import { useStill } from "./still"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, type ReactNode } from "react"

/*
  A coloured section that arrives as an inset panel and widens to full bleed
  as it scrolls into place: the page changes tone without a hard cut.
*/
export default function Grow({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null)
  const still = useStill()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] })
  const side = useTransform(scrollYProgress, [0, 1], [6, 0])
  const r = useTransform(scrollYProgress, [0, 1], [36, 0])
  const clip = useTransform([side, r], ([s, rr]) => `inset(0 ${s}% round ${rr}px)`)
  return (
    <motion.section ref={ref} id={id} className={`scroll-mt-16 ${className}`} style={still ? undefined : { clipPath: clip }}>
      {children}
    </motion.section>
  )
}
