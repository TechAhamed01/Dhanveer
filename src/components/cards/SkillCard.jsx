import React from 'react'
import { motion } from 'framer-motion'

const SkillCard = ({ skill, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.02, duration: 0.3 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="group cursor-pointer"
    >
      <div className="px-4 py-2 rounded-full bg-background-surface border border-border hover:border-primary/50 transition-all duration-300">
        <span className="text-text-secondary group-hover:text-primary transition-colors text-sm font-medium">
          {skill.name}
        </span>
      </div>
    </motion.div>
  )
}

export default SkillCard