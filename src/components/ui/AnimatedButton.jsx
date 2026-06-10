import React from 'react'
import { motion } from 'framer-motion'

const AnimatedButton = ({ children, onClick, variant = 'primary', className = '', icon: Icon, href }) => {
  const baseStyles = "relative overflow-hidden px-6 py-3 rounded-full font-medium transition-all duration-300 inline-flex items-center gap-2"
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary/80",
    secondary: "bg-background-surface border border-border text-text-primary hover:border-primary/50",
    ghost: "text-text-secondary hover:text-text-primary"
  }
  
  const Content = () => (
    <>
      <span className="relative z-10 flex items-center gap-2">
        {Icon && <Icon size={18} />}
        {children}
      </span>
      <motion.div
        className="absolute inset-0 bg-white/10 z-0"
        initial={{ x: '-100%' }}
        whileHover={{ x: 0 }}
        transition={{ duration: 0.3 }}
      />
    </>
  )
  
  if (href) {
    return (
      <motion.a
        href={href}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        target={href.startsWith('http') ? '_blank' : '_self'}
        rel={href.startsWith('http') ? 'noopener noreferrer' : ''}
      >
        <Content />
      </motion.a>
    )
  }
  
  return (
    <motion.button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Content />
    </motion.button>
  )
}

export default AnimatedButton