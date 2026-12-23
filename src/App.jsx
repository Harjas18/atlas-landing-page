
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyAtlas from './components/WhyAtlas'
import AboutAtlas from './components/AboutAtlas'
import Highlights from './components/Highlights'
import Courses from './components/Courses'
import AdmissionProcess from './components/AdmissionProcess'
import Rankings from './components/Rankings'
import Placements from './components/Placements'
import Scholarship from './components/Scholarship'
import CampusLife from './components/CampusLife'
import FAQs from './components/FAQs'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import PrivacyPolicy from './PrivacyPolicy'

// Automatically scroll to the top whenever the route changes
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyAtlas />
      <AboutAtlas />
      <Highlights />
      <Courses />
      <AdmissionProcess />
      <Rankings />
      <Placements />
      <Scholarship />
      <CampusLife />
      <FAQs />
      <FinalCTA />
      <Footer />
      <BackToTop />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
