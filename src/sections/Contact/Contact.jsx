import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Send, MapPin, Briefcase, Code2, Copy, Check } from 'lucide-react'
import Container from '../../components/ui/Container'
import SectionTitle from '../../components/ui/SectionTitle'
import GlowCard from '../../components/ui/GlowCard'
import MagneticButton from '../../components/ui/MagneticButton'
import { ctaLinks } from '../../data/socialLinks'
import { personalData } from '../../data/personalData'

const Contact = () => {
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    window.location.href = `mailto:${personalData.email}?subject=Interview Opportunity - ${formData.name}&body=${formData.message}%0A%0AFrom: ${formData.name} (${formData.email})`
  }

  const quickLinks = [
    { label: "GitHub", url: ctaLinks.github, icon: Github, color: "primary", bgClass: "bg-primary/10", borderClass: "border-primary/30", hoverClass: "hover:bg-primary/20", textClass: "text-primary" },
    { label: "LinkedIn", url: ctaLinks.linkedin, icon: Linkedin, color: "purple", bgClass: "bg-purple-500/10", borderClass: "border-purple-500/30", hoverClass: "hover:bg-purple-500/20", textClass: "text-purple-500" },
    { label: "Email", url: ctaLinks.email, icon: Mail, color: "cyan", bgClass: "bg-cyan-500/10", borderClass: "border-cyan-500/30", hoverClass: "hover:bg-cyan-500/20", textClass: "text-cyan-500" },
    { label: "Resume", url: ctaLinks.resume, icon: Briefcase, color: "primary", bgClass: "bg-primary/10", borderClass: "border-primary/30", hoverClass: "hover:bg-primary/20", textClass: "text-primary" }
  ]

  return (
    <Container id="contact" className="relative">
      <SectionTitle 
        title="Let's Connect"
        subtitle="Open to internships, collaborations, and technical conversations"
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
        {/* Left Side - Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <GlowCard glowColor="primary" className="h-full">
            <div className="p-5 sm:p-6 md:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-text-primary mb-3 sm:mb-4">Get in Touch</h3>
              <p className="text-text-secondary text-sm sm:text-base mb-4 sm:mb-6">
                I'm currently looking for internship opportunities where I can contribute, learn, and grow.
                Let's build something amazing together.
              </p>
              
              {/* Email with Copy */}
              <div className="mb-6 sm:mb-8 p-3 sm:p-4 rounded-xl bg-background-elevated border border-border">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Mail size={16} className="text-primary sm:w-5 sm:h-5" />
                    <span className="text-text-primary font-mono text-xs sm:text-sm break-all">{personalData.email}</span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors text-primary text-xs sm:text-sm"
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
              
              {/* Location */}
              <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8 text-text-secondary text-sm sm:text-base">
                <MapPin size={16} className="sm:w-5 sm:h-5" />
                <span>{personalData.location}</span>
              </div>
              
              {/* Quick Links */}
              <div className="space-y-2 sm:space-y-3">
                <p className="text-text-tertiary text-[10px] sm:text-xs font-medium">QUICK LINKS</p>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {quickLinks.map((link, idx) => {
                    const Icon = link.icon
                    return (
                      <MagneticButton key={idx}>
                        <a
                          href={link.url}
                          target={link.url.startsWith('http') ? '_blank' : '_self'}
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg ${link.bgClass} border ${link.borderClass} ${link.hoverClass} transition-all duration-300 text-xs sm:text-sm`}
                        >
                          <Icon size={12} className={`${link.textClass} sm:w-4 sm:h-4`} />
                          <span className={link.textClass}>{link.label}</span>
                        </a>
                      </MagneticButton>
                    )
                  })}
                </div>
              </div>
              
              {/* Availability Badge */}
              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-border">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-text-tertiary text-[10px] sm:text-sm">Available for internships starting immediately</span>
                </div>
              </div>
            </div>
          </GlowCard>
        </motion.div>
        
        {/* Right Side - Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <GlowCard glowColor="cyan" className="h-full">
            <div className="p-5 sm:p-6 md:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-text-primary mb-3 sm:mb-4">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-text-secondary text-xs sm:text-sm mb-1.5 sm:mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-background-elevated border border-border focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all text-text-primary text-sm sm:text-base"
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label className="block text-text-secondary text-xs sm:text-sm mb-1.5 sm:mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-background-elevated border border-border focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all text-text-primary text-sm sm:text-base"
                    placeholder="your@email.com"
                  />
                </div>
                
                <div>
                  <label className="block text-text-secondary text-xs sm:text-sm mb-1.5 sm:mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-background-elevated border border-border focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all text-text-primary text-sm sm:text-base resize-none"
                    placeholder="Tell me about the opportunity..."
                  />
                </div>
                
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-primary to-primary-purple text-white font-medium flex items-center justify-center gap-2 group text-sm sm:text-base"
                >
                  <span>Send Message</span>
                  <Send size={16} className="group-hover:translate-x-1 transition-transform sm:w-5 sm:h-5" />
                </motion.button>
              </form>
              
              <p className="text-text-tertiary text-[10px] sm:text-xs text-center mt-3 sm:mt-4">
                Or reach out directly via {personalData.email}
              </p>
            </div>
          </GlowCard>
        </motion.div>
      </div>
      
      {/* Footer Note */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-center mt-8 sm:mt-12"
      >
        <div className="inline-flex items-center gap-1.5 sm:gap-2 text-text-tertiary text-[10px] sm:text-sm">
          <Code2 size={12} className="sm:w-4 sm:h-4" />
          <span>Built with React, Tailwind CSS & Framer Motion</span>
        </div>
      </motion.div>
    </Container>
  )
}

export default Contact