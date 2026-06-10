import React from 'react'

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-border py-8 mt-20">
      <div className="max-w-content mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-tertiary text-sm">
            © {new Date().getFullYear()} Dhanveer Ahamed S
          </p>
          <p className="text-text-tertiary text-sm">
            Built with React • Tailwind • Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer