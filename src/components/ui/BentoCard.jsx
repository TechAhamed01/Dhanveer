import React from 'react'
import { motion } from 'framer-motion'

const BentoCard = ({ children, icon: Icon, title, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className={`group relative bg-background-surface/50 backdrop-blur-sm rounded-2xl border border-border p-6 hover:border-primary/30 transition-all duration-300 ${className}`}
    >
      {Icon && (
        <div className="mb-4 inline-flex p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
          <Icon size={24} />
        </div>
      )}
      {title && (
        <h3 className="text-card-title font-semibold mb-3">{title}</h3>
      )}
      {children}
    </motion.div>
  )
}

export default BentoCard