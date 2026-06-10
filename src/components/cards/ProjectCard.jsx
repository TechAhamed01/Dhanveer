import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import GlowCard from '../ui/GlowCard'

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <GlowCard glowColor="cyan" className="group">
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2">{project.name}</h3>
          <p className="text-text-secondary text-sm mb-4">{project.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
          
          <ul className="space-y-1 mb-4">
            {project.features.slice(0, 3).map((feature, idx) => (
              <li key={idx} className="text-text-tertiary text-xs flex items-center gap-2">
                <span className="text-primary">▹</span>
                {feature}
              </li>
            ))}
          </ul>
          
          <div className="flex gap-4 pt-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1 text-sm"
              >
                <Github size={16} />
                Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1 text-sm"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </GlowCard>
    </motion.div>
  )
}

export default ProjectCard