import { services } from "@/content/site"
import Grow from "./grow"
import Reveal, { Words } from "./reveal"

/* The only purple surface on the site: two ways to work together, side by side. */
export default function Services() {
  return (
    <Grow id="services" className="bg-purple py-24 text-white md:py-32">
      <div className="wrap">
        <Words text="Two ways to work together" className="max-w-[16ch] font-display text-big font-extrabold" />
        <div className="mt-14 grid md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.who} delay={i * 0.12} className={`flex flex-col py-8 md:py-2 ${i === 0 ? "border-b border-white/25 md:border-b-0 md:border-r md:pr-12" : "md:pl-12"}`}>
              <p className="text-[15px] font-semibold text-white/75">{s.who}</p>
              <h3 className="mt-3 font-display text-[clamp(1.6rem,3vw,2.4rem)] font-extrabold leading-[1.08] tracking-tight">{s.offer}</h3>
              <ul className="mt-7 space-y-3 text-[17px]">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span className="mt-[11px] h-[3px] w-4 shrink-0 bg-white" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="btn mt-9 self-start bg-white text-purple hover:bg-paper">{s.cta}</a>
            </Reveal>
          ))}
        </div>
      </div>
    </Grow>
  )
}
