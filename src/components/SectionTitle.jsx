import React from 'react'

function SectionTitle({ number, children }) {
  return (
    <h2 className="section-title">
      <span className="num">{number}</span>
      {children}
    </h2>
  )
}

export default SectionTitle
