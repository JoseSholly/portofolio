/*
  Every word and link on the page lives here, so the owner can update
  contact details without touching components.
  TODO before launch: whatsapp number, email, and confirm facebook / x URLs.
*/
export const site = {
  name: "Pace Pills",
  person: "Victor",
  url: "https://pacepills.vercel.app",
  title: "Pace Pills · Short-form people finish watching",
  description:
    "Victor runs Pace Pills, a bite-sized tech tips brand, and edits podcast and classroom recordings into vertical clips that hold attention.",
}

export const contact = [
  { label: "WhatsApp", handle: "Message me", href: "https://wa.me/0000000000" }, // TODO: real number, digits only
  { label: "Email", handle: "hello@example.com", href: "mailto:hello@example.com" }, // TODO: real address
  { label: "YouTube", handle: "@pacepills", href: "https://www.youtube.com/@pacepills" },
  { label: "Facebook", handle: "Pace Pills", href: "https://www.facebook.com/pacepills" }, // TODO: confirm URL
  { label: "X", handle: "@pacepills", href: "https://x.com/pacepills" }, // TODO: confirm handle
]

/* Placeholder cover designs: swap for real thumbnails in public/assets/covers. */
export const covers = [
  { src: "/assets/covers/cover-01.svg", title: "Laptop dying fast?" },
  { src: "/assets/covers/cover-02.svg", title: "Hidden Mac shortcut" },
  { src: "/assets/covers/cover-03.svg", title: "Windows speed fix" },
  { src: "/assets/covers/cover-04.svg", title: "Android storage full?" },
  { src: "/assets/covers/cover-05.svg", title: "Chrome eating your RAM" },
]

export const anchors = [
  {
    at: 0,
    name: "Hook",
    line: "Your laptop battery is lying to you.",
    why: "The problem or the payoff, said in the first line, before anyone decides to swipe.",
  },
  {
    at: 9,
    name: "Re-hook",
    line: "But the setting that fixes it isn't in Battery.",
    why: "A twist around nine seconds, right where attention usually starts to slip.",
  },
  {
    at: 20,
    name: "Open loop",
    line: "The last one is the one nobody turns off.",
    why: "Promise something still to come, so the viewer stays for the end.",
  },
]

export const standards = [
  { k: "Canvas", v: "1080 × 1920", note: "Safe-zone layout: nothing important under the app's buttons or captions.", viz: "canvas" },
  { k: "Type", v: "Montserrat ExtraBold", note: "One typeface and a clear order of sizes, readable in a glance.", viz: "type" },
  { k: "Loudness", v: "−14 LUFS", note: "Studio-level audio, matched to what the platforms expect.", viz: "meter" },
  { k: "Motion", v: "CapCut Desktop keyframes", note: "Zooms, captions and callouts placed by hand, frame by frame.", viz: "curve" },
  { k: "Master", v: "Lossless 1080p", note: "Full quality from import to export, compressed only once.", viz: "master" },
] as const

export const services = [
  {
    who: "Podcasters and educators",
    offer: "Two custom Shorts from every episode",
    items: ["Hook found in your full episode", "Vertical framing that respects safe zones", "Captions timed word by word", "Fast turnaround"],
    cta: "Send me an episode",
  },
  {
    who: "Tech brands and apps",
    offer: "Native 25-second faceless tutorials",
    items: ["Screen-led walkthrough of your product", "For Mac, Windows and Android users", "In the Pace Pills style, not an ad", "Ready for YouTube, Facebook and X"],
    cta: "Pitch a tutorial",
  },
]
