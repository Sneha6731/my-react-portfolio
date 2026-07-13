import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans scroll-smooth">
      {/* Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Projects Grid Section */}
      <Projects />

      {/* Skills Grid Section */}
      <Skills />

      {/* Contact & Footer Section */}
      <Contact />
    </div>
  )
}

export default App