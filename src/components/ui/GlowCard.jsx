import React from 'react'
import { motion } from 'framer-motion'

const GlowCard = ({ children, className = '', glowColor = 'primary' }) => {
  const glowColors = {
    primary: 'rgba(59, 130, 246, 0.15)',
    purple: 'rgba(139, 92, 246, 0.15)',
    cyan: 'rgba(6, 182, 212, 0.15)'
  }

  return (
    <motion.div
      className={`relative rounded-2xl bg-background-surface border border-border overflow-hidden ${className}`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <div 
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          boxShadow: `0 0 40px ${glowColors[glowColor]}`,
        }}
      />
      {children}
    </motion.div>
  )
}

export default GlowCard