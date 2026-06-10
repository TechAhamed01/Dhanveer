import React, { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  Database, 
  Brain, 
  Users, 
  Building2,
  Droplet, 
  LineChart, 
  GitBranch, 
  Cpu, 
  Zap, 
  Activity, 
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  LayoutGrid,
  BarChart3,
  Shield
} from 'lucide-react'
import Container from '../../components/ui/Container'
import SectionTitle from '../../components/ui/SectionTitle'
import GlowCard from '../../components/ui/GlowCard'
import { projectsData } from '../../data/projectsData'

const BloodChain = () => {
  const flagship = projectsData.flagship
  const [activeModule, setActiveModule] = useState(null)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0.3, 0.5], [0, 1])
  const scale = useTransform(scrollYProgress, [0.3, 0.5], [0.8, 1])

  const modules = flagship.modules
  const techStack = flagship.techStack

  return (
    <section id="bloodchain" className="relative py-12 sm:py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary-purple/5 to-primary-cyan/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      
      <Container>
        <div className="text-center mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-primary/20 to-primary-purple/20 border border-primary/30 mb-4 sm:mb-6"
          >
            <Cpu size={14} className="text-primary sm:w-4 sm:h-4" />
            <span className="text-primary text-xs sm:text-sm font-medium">Flagship Project</span>
          </motion.div>
          
          <SectionTitle 
            title={flagship.name}
            subtitle={flagship.tagline}
          />
        </div>

        {/* Problem Statement Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-20"
        >
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <AlertCircle size={20} className="text-red-500 sm:w-6 sm:h-6" />
                <h3 className="text-xl sm:text-2xl font-bold">{flagship.problem.title}</h3>
              </div>
              <p className="text-text-secondary text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
                {flagship.problem.description}
              </p>
              <ul className="space-y-2 sm:space-y-3">
                {flagship.problem.painPoints.map((point, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-2 sm:gap-3 text-text-tertiary text-xs sm:text-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <GlowCard glowColor="primary" className="p-4 sm:p-6">
                <div className="text-center">
                  <Droplet size={32} className="text-primary mx-auto mb-3 sm:mb-4 sm:w-12 sm:h-12" />
                  <p className="text-text-secondary text-xs sm:text-sm font-mono">
                    "Every minute counts in blood emergencies"
                  </p>
                  <div className="mt-3 sm:mt-4 h-1 w-full bg-background-elevated rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-red-500 to-primary"
                      initial={{ width: "0%" }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 2, delay: 0.5 }}
                    />
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          </div>
        </motion.div>

        {/* Solution Architecture Visualization */}
        <motion.div
          style={{ opacity, scale }}
          className="mb-12 sm:mb-20"
        >
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-bold gradient-text mb-2">{flagship.solution.title}</h3>
            <p className="text-text-secondary text-sm sm:text-base">{flagship.solution.description}</p>
          </div>
          
          <GlowCard glowColor="cyan" className="p-4 sm:p-6 md:p-8">
            <div className="relative">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
                {[
                  { icon: Users, label: "Users", color: "primary" },
                  { icon: LayoutGrid, label: "React", color: "cyan" },
                  { icon: Database, label: "Django API", color: "purple" },
                  { icon: Brain, label: "AI Engine", color: "primary" }
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.15 }}
                    className="text-center"
                  >
                    <div className="relative">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center mb-2 sm:mb-3">
                        <item.icon size={20} className={`text-${item.color} sm:w-7 sm:h-7`} />
                      </div>
                      {idx < 3 && (
                        <div className="hidden md:block absolute top-6 -right-6 text-text-tertiary">
                          <ArrowRight size={16} className="sm:w-5 sm:h-5" />
                        </div>
                      )}
                      <p className="text-xs sm:text-sm font-medium">{item.label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="relative h-12 sm:h-16 my-3 sm:my-4">
                <motion.div
                  className="absolute left-0 right-0 top-1/2 h-0.5 bg-gradient-to-r from-primary via-primary-purple to-primary-cyan"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 1 }}
                />
                <motion.div
                  className="absolute left-1/2 -top-2 w-3 h-3 border-t-2 border-r-2 border-primary-cyan transform rotate-45"
                  animate={{ x: [-50, 50] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </div>
              
              <p className="text-center text-text-tertiary text-[10px] sm:text-xs font-mono mt-3 sm:mt-4">
                {flagship.architecture.dataFlow}
              </p>
            </div>
          </GlowCard>
        </motion.div>

        {/* AI Workflow Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-20"
        >
          <h3 className="text-lg sm:text-xl font-bold text-center mb-6 sm:mb-8 flex items-center justify-center gap-2">
            <Brain size={20} className="text-primary sm:w-6 sm:h-6" />
            AI Model Workflow
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
            {[
              { step: "1", label: "Historical Data", icon: Database, color: "primary" },
              { step: "2", label: "Feature Engineering", icon: GitBranch, color: "purple" },
              { step: "3", label: "Random Forest", icon: Brain, color: "cyan" },
              { step: "4", label: "Prediction", icon: TrendingUp, color: "primary" },
              { step: "5", label: "Allocation", icon: Activity, color: "primary-purple" }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="relative"
              >
                <div className="text-center p-2 sm:p-3 md:p-4 rounded-xl bg-background-surface border border-border hover:border-primary/30 transition-all">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 flex items-center justify-center mb-1 sm:mb-2 md:mb-3">
                    <item.icon size={16} className={`text-${item.color} sm:w-5 sm:h-5`} />
                  </div>
                  <div className="text-lg sm:text-xl md:text-2xl font-bold gradient-text mb-0.5 sm:mb-1">{item.step}</div>
                  <p className="text-text-tertiary text-[10px] sm:text-xs">{item.label}</p>
                </div>
                {idx < 4 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 text-text-tertiary">
                    <ArrowRight size={14} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
          
          <p className="text-center text-text-tertiary text-[10px] sm:text-xs font-mono mt-4 sm:mt-6">
            {flagship.architecture.aiWorkflow}
          </p>
        </motion.div>

        {/* Module Showcase */}
        <div className="mb-12 sm:mb-20">
          <h3 className="text-lg sm:text-xl font-bold text-center mb-6 sm:mb-8 flex items-center justify-center gap-2">
            <LayoutGrid size={20} className="text-primary sm:w-6 sm:h-6" />
            System Modules
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
            {modules.map((module, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onHoverStart={() => setActiveModule(idx)}
                onHoverEnd={() => setActiveModule(null)}
              >
                <GlowCard glowColor={activeModule === idx ? "primary" : "purple"} className="p-4 sm:p-5 h-full">
                  <div className="flex items-start gap-2 sm:gap-3">
                    <div className="p-1.5 sm:p-2 rounded-lg bg-primary/10">
                      {idx === 0 && <Users size={16} className="text-primary sm:w-5 sm:h-5" />}
                      {idx === 1 && <Building2 size={16} className="text-primary sm:w-5 sm:h-5" />}
                      {idx === 2 && <Building2 size={16} className="text-primary sm:w-5 sm:h-5" />}
                      {idx === 3 && <Database size={16} className="text-primary sm:w-5 sm:h-5" />}
                      {idx === 4 && <BarChart3 size={16} className="text-primary sm:w-5 sm:h-5" />}
                      {idx === 5 && <Users size={16} className="text-primary sm:w-5 sm:h-5" />}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text-primary text-sm sm:text-base mb-1 sm:mb-2">{module.name}</h4>
                      <p className="text-text-tertiary text-xs sm:text-sm">{module.description}</p>
                    </div>
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tech Stack Grid */}
        <div className="mb-12 sm:mb-20">
          <h3 className="text-lg sm:text-xl font-bold text-center mb-6 sm:mb-8">Technology Stack</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-4 sm:p-5 rounded-xl bg-background-surface border border-border"
            >
              <h4 className="font-semibold text-primary mb-2 sm:mb-3 flex items-center gap-2 text-sm sm:text-base">
                <LayoutGrid size={16} className="sm:w-5 sm:h-5" />
                Frontend
              </h4>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {techStack.frontend.map((tech, idx) => (
                  <span key={idx} className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs rounded-md bg-primary/10 text-primary">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-4 sm:p-5 rounded-xl bg-background-surface border border-border"
            >
              <h4 className="font-semibold text-purple-500 mb-2 sm:mb-3 flex items-center gap-2 text-sm sm:text-base">
                <Database size={16} className="sm:w-5 sm:h-5" />
                Backend
              </h4>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {techStack.backend.map((tech, idx) => (
                  <span key={idx} className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs rounded-md bg-purple-500/10 text-purple-500">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-4 sm:p-5 rounded-xl bg-background-surface border border-border"
            >
              <h4 className="font-semibold text-cyan-500 mb-2 sm:mb-3 flex items-center gap-2 text-sm sm:text-base">
                <Database size={16} className="sm:w-5 sm:h-5" />
                Database
              </h4>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {techStack.database.map((tech, idx) => (
                  <span key={idx} className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs rounded-md bg-cyan-500/10 text-cyan-500">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-4 sm:p-5 rounded-xl bg-background-surface border border-border"
            >
              <h4 className="font-semibold text-primary mb-2 sm:mb-3 flex items-center gap-2 text-sm sm:text-base">
                <Brain size={16} className="sm:w-5 sm:h-5" />
                AI/ML
              </h4>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {techStack.ai.map((tech, idx) => (
                  <span key={idx} className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs rounded-md bg-primary/10 text-primary">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Impact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <GlowCard glowColor="primary" className="p-5 sm:p-6 md:p-8">
            <div className="text-center mb-4 sm:mb-6">
              <CheckCircle2 size={28} className="text-primary mx-auto mb-2 sm:mb-3 sm:w-10 sm:h-10" />
              <h3 className="text-xl sm:text-2xl font-bold">Impact & Results</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {flagship.impact.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center p-3 sm:p-4 rounded-xl bg-background-elevated"
                >
                  <Zap size={18} className="text-primary mx-auto mb-1 sm:mb-2 sm:w-6 sm:h-6" />
                  <p className="text-text-secondary text-xs sm:text-sm">{item}</p>
                </motion.div>
              ))}
            </div>
          </GlowCard>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8 sm:mt-12"
        >
          <p className="text-text-tertiary text-xs sm:text-sm">
            Want to see the code? Check out my GitHub for more details.
          </p>
        </motion.div>
      </Container>
    </section>
  )
}

export default BloodChain