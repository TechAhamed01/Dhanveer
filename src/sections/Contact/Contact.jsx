import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, MapPin, Briefcase, Code2, Copy, Check } from 'lucide-react'
import Container from '../../components/ui/Container'
import SectionTitle from '../../components/ui/SectionTitle'
import GlowCard from '../../components/ui/GlowCard'
import MagneticButton from '../../components/ui/MagneticButton'
import { ctaLinks } from '../../data/socialLinks'
import { personalData } from '../../data/personalData'

const Contact = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const quickLinks = [
    { label: 'GitHub', url: ctaLinks.github, icon: Github, bgClass: 'bg-primary/10', borderClass: 'border-primary/30', hoverClass: 'hover:bg-primary/20', textClass: 'text-primary' },
    { label: 'LinkedIn', url: ctaLinks.linkedin, icon: Linkedin, bgClass: 'bg-purple-500/10', borderClass: 'border-purple-500/30', hoverClass: 'hover:bg-purple-500/20', textClass: 'text-purple-500' },
    { label: 'Email', url: ctaLinks.email, icon: Mail, bgClass: 'bg-cyan-500/10', borderClass: 'border-cyan-500/30', hoverClass: 'hover:bg-cyan-500/20', textClass: 'text-cyan-500' },
    { label: 'Resume', url: ctaLinks.resume, icon: Briefcase, bgClass: 'bg-primary/10', borderClass: 'border-primary/30', hoverClass: 'hover:bg-primary/20', textClass: 'text-primary' }
  ]

  return (
    <Container id="contact" className="relative">
      <SectionTitle 
        title="Let's Connect"
        subtitle="Open to internships, collaborations, and technical conversations"
      />
      
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <GlowCard glowColor="primary" className="h-full">
            <div className="p-5 sm:p-6 md:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-text-primary mb-3 sm:mb-4">Contact</h3>
              <p className="text-text-secondary text-sm sm:text-base mb-6 leading-relaxed">
                I’m currently seeking internship roles and technical collaborations. If you have a project, opportunity, or just want to chat, the best way to reach me is by email or through one of my profiles below.
              </p>

              <div className="grid gap-5 lg:grid-cols-[1fr_auto] items-start">
                <div className="space-y-6">
                  <div className="rounded-3xl border border-border bg-background-elevated p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-text-secondary text-xs sm:text-sm uppercase tracking-[0.25em] mb-2">Email</p>
                        <p className="text-text-primary font-mono break-all text-sm sm:text-base">{personalData.email}</p>
                      </div>
                      <button
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-2 rounded-2xl bg-primary/10 px-3 py-2 text-primary text-xs sm:text-sm transition-colors hover:bg-primary/20"
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-border bg-background-elevated p-5 sm:p-6">
                    <div className="flex items-center gap-3 text-text-secondary text-sm sm:text-base">
                      <MapPin size={18} className="shrink-0" />
                      <span>{personalData.location}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-border bg-background-elevated p-5 sm:p-6">
                  <p className="text-text-tertiary text-[10px] sm:text-xs font-medium uppercase tracking-[0.25em] mb-3">Quick Links</p>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {quickLinks.map((link, idx) => {
                      const Icon = link.icon
                      return (
                        <MagneticButton key={idx}>
                          <a
                            href={link.url}
                            target={link.url.startsWith('http') ? '_blank' : '_self'}
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 px-3 py-2 rounded-2xl border ${link.borderClass} ${link.bgClass} ${link.hoverClass} text-xs sm:text-sm transition-all duration-300`}
                          >
                            <Icon size={14} className={`${link.textClass}`} />
                            <span className={link.textClass}>{link.label}</span>
                          </a>
                        </MagneticButton>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border text-text-tertiary text-sm sm:text-base">
                <p>
                  Prefer direct outreach? Send an email or message me on LinkedIn. I respond quickly to internship and collaboration opportunities.
                </p>
              </div>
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