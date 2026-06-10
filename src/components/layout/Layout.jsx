import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import AnimatedBackground from '../animations/AnimatedBackground'
import CursorGlow from '../animations/CursorGlow'
import ScrollProgress from '../animations/ScrollProgress'

const Layout = ({ children }) => {
  return (
    <div className="relative min-h-screen">
      <AnimatedBackground />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout