import Nav from "./components/Nav"
import Hero from "./components/Hero"
import Features from "./components/Features"
import HowItWorks from "./components/HowItWorks"
import Pipeline from "./components/Pipeline"
import ForDevelopers from "./components/ForDevelopers"
import ScoreTable from "./components/ScoreTable"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Features />
      <HowItWorks />
      <Pipeline />
      <ForDevelopers />
      <ScoreTable />
      <Footer />
    </main>
  )
}
