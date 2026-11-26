import FilmSection from "./components/FilmSection"
import Hero from "./components/Hero"
import Footer from "./components/Footer"
import Navbar from "./components/Navbar"
import PhotographySection from "./components/PhotographySection"
import ProjectsGrid from "./components/ProjectsGrid"
import SocialRail from "./components/SocialRail"
import StackSection from "./components/StackSection"

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <SocialRail />

      <main>
        <Hero />
        <ProjectsGrid />
        <FilmSection />
        <PhotographySection />
        <StackSection />
      </main>

      <Footer />
    </div>
  )
}
