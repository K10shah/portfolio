import React from 'react'
import { content } from '../data/content'
import SectionTitle from './SectionTitle'
import SketchIcon from './SketchIcon'

function Projects() {
  return (
    <section id="projects" className="block">
      <SectionTitle number="02">Academic projects</SectionTitle>
      <div className="proj-grid">
        {content.projects.map((proj) => (
          <a key={proj.name} href={proj.link} target="_blank" rel="noopener noreferrer" className="proj">
            <span className="check" aria-hidden="true">✓</span>
            <SketchIcon name={proj.icon} size={30} />
            <span className="proj-name">{proj.name}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Projects
