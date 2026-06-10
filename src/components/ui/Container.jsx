import React from 'react'

const Container = ({ children, className = '', id }) => {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 px-6 ${className}`}
    >
      <div className="max-w-content mx-auto">
        {children}
      </div>
    </section>
  )
}

export default Container