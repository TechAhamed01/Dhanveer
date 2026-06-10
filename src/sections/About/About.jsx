import React from 'react'
import { motion } from 'framer-motion'
import { User, GraduationCap, Target, Cpu, Rocket, Code2, Database, Server } from 'lucide-react'
import Container from '../../components/ui/Container'
import SectionTitle from '../../components/ui/SectionTitle'
import BentoCard from '../../components/ui/BentoCard'
import { personalData } from '../../data/personalData'

const About = () => {
  const iconMap = {
    User: User,
    GraduationCap: GraduationCap,
    Target: Target,
    Cpu: Cpu,
    Rocket: Rocket,
    Code2: Code2,
    Database: Database,
    Server: Server
  }

  const bentoItems = [
    {
      id: 1,
      title: "About Me",
      icon: "User",
      content: personalData.about.summary,
      span: "col-span-1 sm:col-span-2 lg:col-span-2",
      delay: 0
    },
    {
      id: 2,
      title: "Education",
      icon: "GraduationCap",
      content: (
        <div>
          <p className="font-semibold text-text-primary text-sm sm:text-base">{personalData.about.education.degree}</p>
          <p className="text-primary text-xs sm:text-sm mt-1">{personalData.about.education.field}</p>
          <p className="text-text-secondary text-xs sm:text-sm mt-1">{personalData.about.education.institution}</p>
          <p className="text-text-tertiary text-xs mt-2">{personalData.about.education.period}</p>
        </div>
      ),
      span: "col-span-1",
      delay: 0.1
    },
    {
      id: 3,
      title: "Current Focus",
      icon: "Target",
      content: (
        <ul className="space-y-1.5 sm:space-y-2">
          {personalData.about.currentFocus.map((item, idx) => (
            <li key={idx} className="text-text-secondary text-xs sm:text-sm flex items-start gap-2">
              <span className="text-primary text-xs mt-1">▹</span>
              {item}
            </li>
          ))}
        </ul>
      ),
      span: "col-span-1",
      delay: 0.2
    },
    {
      id: 4,
      title: "Core Technologies",
      icon: "Cpu",
      content: (
        <div className="space-y-2 sm:space-y-3">
          {personalData.about.coreTechnologies.map((tech, idx) => (
            <div key={idx}>
              <p className="text-text-tertiary text-xs mb-1.5 sm:mb-2 font-mono">{tech.category}</p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {tech.items.map((item, itemIdx) => (
                  <span
                    key={itemIdx}
                    className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs rounded-md bg-primary/10 text-primary border border-primary/20"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ),
      span: "col-span-1 sm:col-span-2 lg:col-span-1",
      delay: 0.3
    },
    {
      id: 5,
      title: "Career Vision",
      icon: "Rocket",
      content: personalData.about.careerVision,
      span: "col-span-1 sm:col-span-2 lg:col-span-2",
      delay: 0.4
    }
  ]

  return (
    <Container id="about" className="relative">
      <SectionTitle 
        title="About Me" 
        subtitle="Get to know me, my journey, and what drives me as an engineer"
      />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 auto-rows-min">
        {bentoItems.map((item) => (
          <div key={item.id} className={item.span}>
            <BentoCard 
              icon={iconMap[item.icon]} 
              title={item.title}
              delay={item.delay}
              className="h-full"
            >
              <div className="text-text-secondary text-xs sm:text-sm leading-relaxed">
                {item.content}
              </div>
            </BentoCard>
          </div>
        ))}
      </div>

      <div className="absolute top-20 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-primary-purple/5 rounded-full blur-3xl pointer-events-none -z-10" />
      
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute -right-10 top-1/2 hidden xl:block opacity-20 pointer-events-none"
      >
        <div className="font-mono text-xs text-text-tertiary">
          <pre>{`const developer = {
  name: "Dhanveer",
  passion: "Frontend + AI",
  mantra: "Build with purpose"
}`}</pre>
        </div>
      </motion.div>
    </Container>
  )
}

export default About