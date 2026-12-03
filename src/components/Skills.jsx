import React from 'react'
import { content } from '../data/content'
import SectionTitle from './SectionTitle'
import Education from './Education'

function Skills() {
  return (
    <section id="skills" className="block">
      <SectionTitle number="03">Skills &amp; education</SectionTitle>
      <div className="cards">
        <div className="card">
          <div className="card-label">FOCUS</div>
          <p className="card-text">{content.skills.join(', ')}</p>
        </div>
        <div className="card">
          <div className="card-label">LANGUAGES</div>
          <p className="card-text">{content.programminglanguages.join(', ')}</p>
          <p className="card-text muted">Speaks {content.languages.join(', ')}</p>
        </div>
        <Education />
      </div>
    </section>
  )
}

export default Skills
