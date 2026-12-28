import Header from "@/components/header"
import Hero from "@/components/hero"
import Work from "@/components/work"
import Reframe from "@/components/reframe"
import Anchors from "@/components/anchors"
import Compare from "@/components/compare"
import Standards from "@/components/standards"
import Services from "@/components/services"
import Contact from "@/components/contact"

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Reframe />
        <Anchors />
        <Compare />
        <Standards />
        <Services />
        <Contact />
      </main>
    </>
  )
}
