// App.jsx
import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Process from './components/Process.jsx'
import CaseStudy from './components/CaseStudy.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header toggleMobileMenu={toggleMobileMenu} mobileMenuOpen={mobileMenuOpen}  setMobileMenuOpen={setMobileMenuOpen}/>

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About/>

      {/* Process Section */}
     <Process />

      {/* Case Study Section */}
      <CaseStudy />

      {/* Skills Section */}
   <Skills />

      {/* Contact Section */}
     <Contact />

      {/* Footer */}
      <Footer/>
    </div>
  )
}

export default App