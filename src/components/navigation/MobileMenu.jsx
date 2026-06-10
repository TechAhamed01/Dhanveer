import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navigation = [
  { name: 'Work', href: '#bloodchain' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
]

const MobileMenu = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          />
          
          {/* Menu */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-64 bg-background-surface border-l border-border z-50 md:hidden p-6"
          >
            <div className="flex flex-col gap-6 mt-16">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={onClose}
                  className="text-text-secondary hover:text-text-primary transition-colors text-lg font-medium"
                >
                  {item.name}
                </a>
              ))}
              <a
                href="/resume.pdf"
                className="px-5 py-2 rounded-full bg-primary text-white text-center text-sm font-medium hover:bg-primary/80 transition-all"
              >
                Resume
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu