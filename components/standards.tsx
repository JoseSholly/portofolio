"use client"

import { useStill } from "./still"
import { motion } from "framer-motion"
import { standards } from "@/content/site"
import Grow from "./grow"
import { Words } from "./reveal"

/* The production spec, laid out like an export settings sheet on a pale page. */
export default function Standards() {
  return (
    <Grow className="bg-lilac py-24 text-ink md:py-32">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end">
          <Words text="Studio rules on every clip" className="font-display text-big font-extrabold" />
          <p className="max-w-read text-lg leading-relaxed text-[#4A4D5A] md:justify-self-end">The same five settings whether the video is mine or yours.</p>
        </div>

        <dl className="mt-14 border-t border-ink/15">
          {standards.map((s, i) => (
            <motion.div
              key={s.k}
              className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-b border-ink/15 py-7 md:grid-cols-[9rem_1fr_1.1fr_7rem] md:gap-8"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <dt className="col-span-2 text-[15px] font-semibold text-purple md:col-span-1">{s.k}</dt>
              <dd className="m-0 font-display text-mid font-extrabold">{s.v}</dd>
              <dd className="col-span-2 m-0 row-start-3 text-[16px] leading-relaxed text-[#4A4D5A] md:col-span-1 md:row-start-auto">{s.note}</dd>
              <dd className="m-0 row-start-2 col-start-2 justify-self-end md:row-start-auto md:col-start-auto"><Viz kind={s.viz} /></dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </Grow>
  )
}

function Viz({ kind }: { kind: string }) {
  const still = useStill()
  const stroke = "#14161D"
  if (kind === "canvas")
    return (
      <svg width="40" height="64" viewBox="0 0 40 64" aria-hidden>
        <rect x="1" y="1" width="38" height="62" rx="5" fill="none" stroke={stroke} strokeWidth="2" />
        <rect x="1" y="1" width="38" height="9" fill="#7B2CBF" opacity=".25" />
        <rect x="1" y="49" width="38" height="14" fill="#7B2CBF" opacity=".25" />
        <rect x="32" y="10" width="7" height="39" fill="#7B2CBF" opacity=".25" />
      </svg>
    )
  if (kind === "type") return <span className="font-display text-[40px] font-extrabold leading-none" aria-hidden>Aa</span>
  if (kind === "meter")
    return (
      <span className="flex h-12 items-end gap-[3px]" aria-hidden>
        {[0.5, 0.8, 0.65, 0.95, 0.7, 0.85, 0.55, 0.75].map((h, i) => (
          <motion.span
            key={i}
            className="w-[5px] rounded-sm bg-purple"
            style={{ height: `${h * 100}%`, originY: 1 }}
            animate={still ? undefined : { scaleY: [1, 0.55, 0.9, 0.7, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }}
          />
        ))}
      </span>
    )
  if (kind === "curve")
    return (
      <svg width="88" height="48" viewBox="0 0 88 48" aria-hidden>
        <motion.path
          d="M4 42 C30 42 30 6 84 6"
          fill="none"
          stroke={stroke}
          strokeWidth="2.5"
          initial={{ pathLength: still ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        <rect x="0" y="38" width="8" height="8" fill="#7B2CBF" transform="rotate(45 4 42)" />
        <rect x="80" y="2" width="8" height="8" fill="#7B2CBF" transform="rotate(45 84 6)" />
      </svg>
    )
  return <span className="rounded-md border-2 border-ink px-2 py-1 font-display text-sm font-extrabold" aria-hidden>1080p</span>
}
