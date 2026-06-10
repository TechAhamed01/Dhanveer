import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Calendar, Star, ArrowRight } from 'lucide-react'
import Container from '../../components/ui/Container'
import SectionTitle from '../../components/ui/SectionTitle'
import GlowCard from '../../components/ui/GlowCard'
import { projectsData } from '../../data/projectsData'

const Projects = () => {
  const secondaryProjects = projectsData.secondary
  const futureProject = projectsData.futureProject

  return (
    <Container id="projects" className="relative">
      <SectionTitle 
        title="Featured Projects"
        subtitle="Beyond the flagship — more work that showcases my engineering approach"
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 md:gap-6 mb-6 sm:mb-8">
        {secondaryProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <GlowCard glowColor="cyan" className="group h-full">
              <div className="p-4 sm:p-5 md:p-6">
                <div className="flex justify-between items-start mb-3 sm:mb-4">
                  <div className="p-1.5 sm:p-2 rounded-lg bg-primary/10">
                    <Star size={16} className="text-primary sm:w-5 sm:h-5" />
                  </div>
                  <div className="flex gap-1.5 sm:gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 sm:p-2 rounded-lg bg-background-elevated hover:bg-primary/10 transition-colors"
                      >
                        <Github size={14} className="text-text-secondary hover:text-primary sm:w-4 sm:h-4" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 sm:p-2 rounded-lg bg-background-elevated hover:bg-primary/10 transition-colors"
                      >
                        <ExternalLink size={14} className="text-text-secondary hover:text-primary sm:w-4 sm:h-4" />
                      </a>
                    )}
                  </div>
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-text-primary mb-1 sm:mb-2">{project.name}</h3>
                <p className="text-text-secondary text-xs sm:text-sm mb-3 sm:mb-4">{project.description}</p>
                
                <div className="mb-3 sm:mb-4">
                  <h4 className="text-[10px] sm:text-xs font-semibold text-text-tertiary mb-1.5 sm:mb-2">KEY FEATURES</h4>
                  <ul className="space-y-1 sm:space-y-1.5">
                    {project.features.slice(0, 3).map((feature, idx) => (
                      <li key={idx} className="text-text-tertiary text-[10px] sm:text-xs flex items-start gap-1.5 sm:gap-2">
                        <span className="text-primary mt-0.5">▹</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-3 sm:pt-4 border-t border-border">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs rounded-md bg-background-elevated text-text-tertiary group-hover:text-primary transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </GlowCard>
          </motion.div>
        ))}
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <GlowCard glowColor="purple" className="group h-full">
            <div className="p-4 sm:p-5 md:p-6 flex flex-col items-center justify-center text-center h-full min-h-[240px] sm:min-h-[280px]">
              <div className="p-2 sm:p-3 md:p-4 rounded-full bg-primary-purple/10 mb-3 sm:mb-4">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-text-primary mb-1 sm:mb-2">{futureProject.name}</h3>
              <p className="text-text-tertiary text-xs sm:text-sm">{futureProject.description}</p>
            </div>
          </GlowCard>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center mt-6 sm:mt-8"
      >
        <a
          href="https://github.com/TechAhamed01"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-background-surface border border-border hover:border-primary/50 transition-all duration-300 group"
        >
          <Github size={16} className="text-text-secondary group-hover:text-primary transition-colors sm:w-5 sm:h-5" />
          <span className="text-text-secondary group-hover:text-primary transition-colors text-sm sm:text-base">View more on GitHub</span>
          <ArrowRight size={14} className="text-text-secondary group-hover:text-primary transition-colors sm:w-4 sm:h-4" />
        </a>
      </motion.div>
      
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-cyan/5 rounded-full blur-3xl pointer-events-none" />
    </Container>
  )
}

export default Projects