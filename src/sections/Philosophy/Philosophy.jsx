import React from 'react'
import { motion } from 'framer-motion'
import { Brain, Code2, Lightbulb, Sparkles, Zap, Shield, Rocket, Heart } from 'lucide-react'
import Container from '../../components/ui/Container'
import SectionTitle from '../../components/ui/SectionTitle'
import GlowCard from '../../components/ui/GlowCard'
import { philosophyData } from '../../data/philosophyData'

const Philosophy = () => {
  const iconMap = {
    Brain: Brain,
    Code2: Code2,
    Lightbulb: Lightbulb
  }

  const values = [
    { icon: Shield, label: "Clean Code", color: "primary" },
    { icon: Zap, label: "Performance", color: "primary-purple" },
    { icon: Rocket, label: "Scalability", color: "primary-cyan" },
    { icon: Heart, label: "User-Centric", color: "primary" }
  ]

  return (
    <Container id="philosophy" className="relative">
      <SectionTitle 
        title="Engineering Philosophy"
        subtitle="How I think, build, and solve problems — because code is about people, not just computers"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12 sm:mb-16">
        {philosophyData.map((item, index) => {
          const Icon = iconMap[item.icon]
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <GlowCard glowColor={index === 0 ? "primary" : index === 1 ? "purple" : "cyan"} className="h-full group">
                <div className="p-5 sm:p-6">
                  <div className={`inline-flex p-2 sm:p-3 rounded-xl ${
                    index === 0 ? 'bg-primary/10' : 
                    index === 1 ? 'bg-primary-purple/10' : 
                    'bg-primary-cyan/10'
                  } mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={20} className={
                      index === 0 ? 'text-primary' : 
                      index === 1 ? 'text-primary-purple' : 
                      'text-primary-cyan'
                    } />
                  </div>
                  
                  <h3 className="text-lg sm:text-xl font-bold text-text-primary mb-3 sm:mb-4">{item.title}</h3>
                  
                  <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
                    {item.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 sm:gap-2 text-text-secondary text-xs sm:text-sm">
                        <Sparkles size={12} className="text-primary mt-0.5 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <p className="text-text-tertiary text-xs sm:text-sm italic border-t border-border pt-3 sm:pt-4 mt-2">
                    "{item.description}"
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          )
        })}
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center mb-8 sm:mb-12"
      >
        <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8 gradient-text">Core Values</h3>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {values.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="text-center"
            >
              <div className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto rounded-full bg-${value.color}/10 border border-${value.color}/30 flex items-center justify-center mb-2 sm:mb-3`}>
                <value.icon size={20} className={`text-${value.color} sm:w-7 sm:h-7`} />
              </div>
              <p className="text-text-secondary text-xs sm:text-sm font-medium">{value.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="relative max-w-3xl mx-auto"
      >
        <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 text-4xl sm:text-6xl text-primary/20 font-serif">"</div>
        <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 text-4xl sm:text-6xl text-primary/20 font-serif">"</div>
        <div className="p-5 sm:p-6 md:p-8 rounded-2xl bg-gradient-to-r from-primary/5 via-primary-purple/5 to-primary-cyan/5 border border-border text-center">
          <p className="text-text-primary text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed">
            I don't just write code. I build experiences that solve real problems, 
            scale with confidence, and bring value to users — all while maintaining 
            clean architecture and developer empathy.
          </p>
          <div className="mt-4 sm:mt-6 flex items-center justify-center gap-2">
            <div className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
            <span className="text-text-tertiary text-[10px] sm:text-sm">Dhanveer Ahamed S</span>
            <div className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          </div>
        </div>
      </motion.div>
      
      <div className="absolute top-20 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-primary-purple/5 rounded-full blur-3xl pointer-events-none" />
    </Container>
  )
}

export default Philosophy