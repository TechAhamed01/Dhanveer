import React from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, FileText, MapPin, Code2, Sparkles } from 'lucide-react'
import MagneticButton from '../../components/ui/MagneticButton'
import AnimatedButton from '../../components/ui/AnimatedButton'
import { personalData } from '../../data/personalData'
import { ctaLinks } from '../../data/socialLinks'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, delay: 0.3, type: 'spring', stiffness: 200 }
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="max-w-content mx-auto px-4 sm:px-6 py-12 sm:py-20 md:py-32">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 lg:gap-20">
          
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex-1 text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4 sm:mb-6">
              <Sparkles size={14} className="text-primary" />
              <span className="text-primary text-xs sm:text-sm font-medium">Available for Internships</span>
            </motion.div>

            {/* Name */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl lg:text-hero font-bold mb-3 sm:mb-4 tracking-tight">
              <span className="gradient-text">{personalData.name.split(' ')[0]}</span>
              <br />
              <span>{personalData.name.split(' ')[1]} {personalData.name.split(' ')[2]}</span>
            </motion.h1>

            {/* Role */}
            <motion.p variants={itemVariants} className="text-lg sm:text-xl md:text-2xl text-text-secondary mb-3 sm:mb-4">
              {personalData.role}
            </motion.p>

            {/* Brand Statement */}
            <motion.p variants={itemVariants} className="text-text-tertiary text-sm sm:text-body max-w-xl mx-auto lg:mx-0 mb-4 sm:mb-6">
              {personalData.brandStatement}
            </motion.p>

            {/* Location */}
            <motion.div variants={itemVariants} className="flex items-center justify-center lg:justify-start gap-2 text-text-tertiary mb-6 sm:mb-8">
              <MapPin size={16} />
              <span className="text-xs sm:text-sm">{personalData.location}</span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <AnimatedButton href={ctaLinks.github} icon={Github}>
                GitHub
              </AnimatedButton>
              <AnimatedButton href={ctaLinks.linkedin} icon={Linkedin} variant="secondary">
                LinkedIn
              </AnimatedButton>
              <MagneticButton>
                <AnimatedButton href={ctaLinks.resume} icon={FileText} variant="ghost">
                  Resume
                </AnimatedButton>
              </MagneticButton>
            </motion.div>

            {/* Tech Stack Hint */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-border"
            >
              <div className="flex items-center gap-2 text-text-tertiary text-xs sm:text-sm">
                <Code2 size={14} />
                <span>Tech Stack:</span>
              </div>
              <div className="flex flex-wrap justify-center lg:justify-start gap-1.5 sm:gap-2">
                {['React', 'Django', 'PostgreSQL', 'Tailwind'].map((tech, idx) => (
                  <span key={idx} className="px-2 py-1 text-xs rounded-md bg-background-surface border border-border text-text-tertiary">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="flex-1 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-primary-purple to-primary-cyan opacity-20 blur-2xl animate-pulse" />
              <div className="absolute -inset-4 rounded-full bg-primary/20 blur-3xl animate-glow-pulse" />
              
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-2 border-primary/30 shadow-2xl flex items-center justify-center bg-background-surface">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-primary-purple to-primary-cyan opacity-75 animate-spin-slow pointer-events-none" style={{ padding: '2px', mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor' }} />
                
                <img 
                  src={personalData.profileImage}
                  alt={personalData.name}
                  className="w-full h-full object-contain object-center hover:scale-105 transition-transform duration-500 p-1"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x400/111111/3B82F6?text=DA'
                  }}
                />
              </div>

              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 md:-bottom-4 md:-right-4 bg-background-surface border border-primary rounded-xl p-1.5 sm:p-2 md:p-3 shadow-lg"
              >
                <Code2 size={16} className="text-primary sm:w-5 sm:h-5 md:w-6 md:h-6" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -top-1 -left-1 sm:-top-2 sm:-left-2 md:-top-4 md:-left-4 bg-background-surface border border-primary-purple rounded-xl p-1.5 sm:p-2 md:p-3 shadow-lg"
              >
                <MapPin size={16} className="text-primary-purple sm:w-5 sm:h-5 md:w-6 md:h-6" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-text-tertiary text-xs">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[2px] h-8 bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>
    </section>
  )
}

export default Hero