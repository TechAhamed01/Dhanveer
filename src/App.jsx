import React, { useEffect } from 'react'
import Layout from './components/layout/Layout'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Experience from './sections/Experience/Experience'
import BloodChain from './sections/BloodChain/BloodChain'
import Projects from './sections/Projects/Projects'
import Skills from './sections/Skills/Skills'
import Philosophy from './sections/Philosophy/Philosophy'
import Contact from './sections/Contact/Contact'

function App() {
  // Smooth scroll for anchor links
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const target = e.target.closest('a')
      if (!target) return
      
      const hash = target.getAttribute('href')
      if (hash && hash.startsWith('#') && hash !== '#') {
        e.preventDefault()
        const element = document.querySelector(hash)
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          })
          // Update URL without jumping
          window.history.pushState(null, null, hash)
        }
      }
    }
    
    document.addEventListener('click', handleAnchorClick)
    return () => document.removeEventListener('click', handleAnchorClick)
  }, [])

  return (
    <Layout>
      <Hero />
      <About />
      <Experience />
      <BloodChain />
      <Projects />
      <Skills />
      <Philosophy />
      <Contact />
    </Layout>
  )
}

export default App