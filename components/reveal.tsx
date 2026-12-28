"use client"

import { useStill } from "./still"
import { motion } from "framer-motion"
import type { ReactNode } from "react"

const ease = [0.16, 1, 0.3, 1] as const

/* Default entrance for blocks: short rise and fade, once. */
export default function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const still = useStill()
  return (
    <motion.div
      className={className}
      initial={still ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/* Headings rise in word by word from behind a mask, like a caption landing. */
export function Words({ text, className, as = "h2", delay = 0 }: { text: string; className?: string; as?: "h1" | "h2" | "p"; delay?: number }) {
  const still = useStill()
  const Tag = motion[as]
  return (
    <Tag className={className} initial="hide" whileInView="show" viewport={{ once: true, margin: "0px 0px -8% 0px" }} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hide: still ? { y: 0 } : { y: "105%" }, show: { y: 0 } }}
            transition={{ duration: 0.7, delay: delay + i * 0.055, ease }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
