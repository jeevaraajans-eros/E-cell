import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Eligibility from './components/Eligibility'
import HowItWorks from './components/HowItWorks'
import PitchFormat from './components/PitchFormat'
import Timeline from './components/Timeline'
import RegistrationRequirement from './components/RegistrationRequirement'
import Benefits from './components/Benefits'
import Judges from './components/Judges'
import Preparation from './components/Preparation'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import SkipLink from './components/SkipLink'
import ErrorBoundary from './components/ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <div className="App">
        <SkipLink />
        <Navbar />
        <main id="main-content" tabIndex="-1">
          <Hero />
          <About />
          <Eligibility />
          <HowItWorks />
          <PitchFormat />
          <Timeline />
          <RegistrationRequirement />
          <Benefits />
          <Judges />
          <Preparation />
          <FAQ />
          <FinalCTA />
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  )
}

export default App

export default App