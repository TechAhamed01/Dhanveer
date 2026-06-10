import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, Server, Database, Wrench, Brain, Cpu, Layers, Terminal } from 'lucide-react'
import Container from '../../components/ui/Container'
import SectionTitle from '../../components/ui/SectionTitle'
import GlowCard from '../../components/ui/GlowCard'
import { skillsData, flattenedSkills } from '../../data/skillsData'

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  
  const categories = [
    { id: 'all', label: 'All', icon: Layers },
    { id: 'frontend', label: 'Frontend', icon: Code2 },
    { id: 'backend', label: 'Backend', icon: Server },
    { id: 'database', label: 'Database', icon: Database },
    { id: 'tools', label: 'Tools', icon: Wrench },
    { id: 'ai', label: 'AI/ML', icon: Brain }
  ]
  
  const filteredSkills = activeCategory === 'all' 
    ? flattenedSkills 
    : flattenedSkills.filter(skill => skill.category.toLowerCase() === activeCategory)
  
  const getCategorySkills = (categoryId) => {
    switch(categoryId) {
      case 'frontend': return skillsData.frontend.skills
      case 'backend': return skillsData.backend.skills
      case 'database': return skillsData.database.skills
      case 'tools': return skillsData.tools.skills
      case 'ai': return skillsData.ai.skills
      default: return []
    }
  }
  
  return (
    <Container id="skills" className="relative">
      <SectionTitle 
        title="Technical Arsenal"
        subtitle="Tools and technologies I leverage to build production-grade applications"
      />
      
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
        {categories.map((category) => {
          const Icon = category.icon
          const isActive = activeCategory === category.id
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full flex items-center gap-1 sm:gap-2 transition-all duration-300 text-xs sm:text-sm ${
                isActive 
                  ? 'bg-primary text-white shadow-lg shadow-primary/25' 
                  : 'bg-background-surface border border-border text-text-secondary hover:border-primary/50 hover:text-primary'
              }`}
            >
              <Icon size={14} className="sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-medium">{category.label}</span>
            </button>
          )
        })}
      </div>
      
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 mb-8 sm:mb-12"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.02 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="group cursor-pointer"
            >
              <div className="px-2 sm:px-3 py-2 sm:py-3 rounded-xl bg-background-surface border border-border hover:border-primary/50 transition-all duration-300 text-center">
                <span className="text-text-secondary group-hover:text-primary transition-colors text-xs sm:text-sm font-medium">
                  {skill.name}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 mt-6 sm:mt-8">
        {categories.slice(1).map((category, idx) => {
          const Icon = category.icon
          const skills = getCategorySkills(category.id)
          
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <GlowCard glowColor={
                category.id === 'frontend' ? 'primary' : 
                category.id === 'backend' ? 'purple' : 
                category.id === 'ai' ? 'cyan' : 'primary'
              } className="h-full">
                <div className="p-4 sm:p-5">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div className={`p-1.5 sm:p-2 rounded-lg ${
                      category.id === 'frontend' ? 'bg-primary/10' :
                      category.id === 'backend' ? 'bg-primary-purple/10' :
                      category.id === 'ai' ? 'bg-primary-cyan/10' :
                      'bg-primary/10'
                    }`}>
                      <Icon size={16} className={
                        category.id === 'frontend' ? 'text-primary' :
                        category.id === 'backend' ? 'text-primary-purple' :
                        category.id === 'ai' ? 'text-primary-cyan' :
                        'text-primary'
                      } />
                    </div>
                    <h3 className="font-bold text-text-primary text-sm sm:text-base">{category.label}</h3>
                  </div>
                  
                  <div className="space-y-2 sm:space-y-3">
                    {skills.map((skill, skillIdx) => (
                      <div key={skillIdx}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-text-secondary text-xs sm:text-sm">{skill.name}</span>
                          <span className="text-text-tertiary text-[10px] sm:text-xs">
                            {skill.level === 'advanced' ? '★★★★★' : 
                             skill.level === 'intermediate' ? '★★★☆☆' : '★★☆☆☆'}
                          </span>
                        </div>
                        <div className="h-1 sm:h-1.5 bg-background-elevated rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level === 'advanced' ? 90 : skill.level === 'intermediate' ? 70 : 50}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className={`h-full rounded-full ${
                              category.id === 'frontend' ? 'bg-gradient-to-r from-primary to-primary-cyan' :
                              category.id === 'backend' ? 'bg-gradient-to-r from-primary-purple to-primary' :
                              category.id === 'ai' ? 'bg-gradient-to-r from-primary-cyan to-primary-purple' :
                              'bg-gradient-to-r from-primary to-primary-purple'
                            }`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-border">
                    <p className="text-text-tertiary text-[10px] sm:text-xs">
                      {skills[0]?.years}+ years of experience
                    </p>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          )
        })}
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-8 sm:mt-12 text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 border border-primary/20">
          <Cpu size={12} className="text-primary sm:w-4 sm:h-4" />
          <span className="text-text-secondary text-[10px] sm:text-sm">Always learning • Currently exploring advanced React patterns & AI integration</span>
        </div>
      </motion.div>
    </Container>
  )
}

export default Skills