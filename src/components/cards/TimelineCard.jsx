import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase } from 'lucide-react'

const TimelineCard = ({ experience, index }) => {
  const isCurrent = experience.type === 'current'
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.5 }}
      className="relative pl-8 pb-12 last:pb-0 group"
    >
      {/* Timeline Line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary-purple to-transparent">
        <div className={`absolute w-3 h-3 rounded-full -left-[5.5px] top-1 ${isCurrent ? 'bg-primary shadow-lg shadow-primary/50 animate-pulse' : 'bg-primary-purple'}`}>
          <div className={`absolute inset-0 rounded-full ${isCurrent ? 'bg-primary animate-ping opacity-75' : ''}`} />
        </div>
      </div>
      
      {/* Card */}
      <div className="bg-background-surface rounded-xl border border-border p-6 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group-hover:translate-x-1 transition-transform">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-start mb-4 gap-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Briefcase size={16} className="text-primary" />
              <h3 className="text-xl font-bold text-text-primary">{experience.role}</h3>
            </div>
            <p className="text-primary font-medium mt-1">{experience.company}</p>
          </div>
          
          <div className="flex flex-col items-end gap-1">
            <span className="flex items-center gap-1 text-text-tertiary text-sm">
              <Calendar size={14} />
              {experience.period}
            </span>
            {experience.location && (
              <span className="flex items-center gap-1 text-text-tertiary text-xs">
                <MapPin size={12} />
                {experience.location}
              </span>
            )}
          </div>
        </div>
        
        {/* Responsibilities */}
        <ul className="space-y-2 mt-4">
          {experience.responsibilities.map((resp, idx) => (
            <li key={idx} className="text-text-secondary text-sm flex items-start gap-2">
              <span className="text-primary mt-1 text-xs">▹</span>
              <span className="flex-1">{resp}</span>
            </li>
          ))}
        </ul>
        
        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
          {experience.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-2 py-1 text-xs rounded-full bg-background-elevated border border-border text-text-tertiature hover:text-primary hover:border-primary/50 transition-all duration-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default TimelineCard