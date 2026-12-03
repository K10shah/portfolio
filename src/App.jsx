import React from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import BackToTop from './components/BackToTop'

function App() {
  return (
    <div className="page">
      <div className="sheet">
        <Nav />
        <main className="sections">
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
      </div>
      <BackToTop />
    </div>
  )
}

export default App
