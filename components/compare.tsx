"use client"

import { useState } from "react"
import Scene, { CROP_CENTER_X, CROP_GUEST_X, cropView } from "./scene"
import { Caption, HookCard, Phone } from "./overlays"
import Reveal, { Words } from "./reveal"

/*
  Before and after on one frame. Drag the join (or use the arrow keys) to
  compare a lazy centre crop with the finished edit.
*/
export default function Compare() {
  const [v, setV] = useState(50)
  return (
    <section className="py-24 md:py-36">
      <div className="wrap grid items-center gap-12 md:grid-cols-[1fr_auto] md:gap-20">
        <div>
          <Words text="Same clip, two edits" className="font-display text-big font-extrabold" />
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-read text-lg leading-relaxed text-mute">
              Drag across the frame. On the left, what an automatic crop gives you. On the right, the version that goes out.
            </p>
          </Reveal>
        </div>

        <Reveal className="mx-auto w-[min(78vw,320px)]">
          <div className="relative select-none">
            <Phone>
              <Scene className="absolute inset-0 h-full w-full" view={cropView(CROP_GUEST_X)} />
              <HookCard text="The one mistake" />
              <Caption words={["most", "people", "never", "notice", "this"]} hot={2} />
              <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}>
                <Scene className="h-full w-full" view={cropView(CROP_CENTER_X)} />
              </div>
              <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{ left: `${v}%` }}>
                <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={v}
                onChange={(e) => setV(Number(e.target.value))}
                aria-label="Compare automatic crop with finished edit"
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </Phone>
            <div className="mt-3 flex justify-between text-[13px] text-mute">
              <span>Automatic crop</span>
              <span>Finished</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
