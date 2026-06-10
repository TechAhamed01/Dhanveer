import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, TrendingUp } from 'lucide-react'
import Container from '../../components/ui/Container'
import SectionTitle from '../../components/ui/SectionTitle'
import TimelineCard from '../../components/cards/TimelineCard'
import { experienceData } from '../../data/experienceData'

const Experience = () => {
  return (
    <Container id="experience" className="relative">
      <SectionTitle 
        title="Experience" 
        subtitle="Real-world impact through production-grade development"
      />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 sm:mb-8 text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 border border-primary/20">
            <TrendingUp size={14} className="text-primary sm:w-4 sm:h-4" />
            <span className="text-primary text-xs sm:text-sm font-medium">Currently building at QTL Agritech</span>
          </div>
        </motion.div>

        <div className="relative">
          {experienceData.map((exp, index) => (
            <TimelineCard key={exp.id} experience={exp} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 sm:mt-12 p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/5 via-primary-purple/5 to-primary-cyan/5 border border-border"
        >
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <Briefcase size={18} className="text-primary sm:w-5 sm:h-5" />
            <h3 className="font-semibold text-text-primary text-sm sm:text-base">Technologies I've worked with</h3>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {Array.from(new Set(experienceData.flatMap(exp => exp.technologies))).map((tech, idx) => (
              <span
                key={idx}
                className="px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-background-surface border border-border text-text-secondary text-xs sm:text-sm hover:border-primary/50 transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4"
        >
          <div className="text-center p-3 sm:p-4 rounded-xl bg-background-surface border border-border">
            <p className="text-xl sm:text-2xl font-bold gradient-text">2+</p>
            <p className="text-text-tertiary text-xs sm:text-sm mt-1">Years of<br />Development</p>
          </div>
          <div className="text-center p-3 sm:p-4 rounded-xl bg-background-surface border border-border">
            <p className="text-xl sm:text-2xl font-bold gradient-text">6+</p>
            <p className="text-text-tertiary text-xs sm:text-sm mt-1">Production<br />Projects</p>
          </div>
          <div className="text-center p-3 sm:p-4 rounded-xl bg-background-surface border border-border">
            <p className="text-xl sm:text-2xl font-bold gradient-text">100%</p>
            <p className="text-text-tertiary text-xs sm:text-sm mt-1">Test-Driven<br />Approach</p>
          </div>
        </motion.div>
      </div>
    </Container>
  )
}

export default Experience