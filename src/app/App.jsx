import Navbar from "../components/layout/Navbar"
import Hero from "../components/sections/Hero"
import Menu from "../components/sections/Menu"
import LocationTiming from "../components/sections/LocationTiming"
import Contact from "../components/sections/Contact"
import Footer from "../components/layout/Footer"

function App() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Menu />
      <LocationTiming />
      <Contact />
      <Footer />
    </main>
  )
}

export default App
