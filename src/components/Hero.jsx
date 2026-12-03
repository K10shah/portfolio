import React from 'react'
import { content } from '../data/content'
import SystemSketch from './SystemSketch'

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-text">
        <span className="date">{content.location}</span>
        <h1>
          <span className="marker">{content.name}</span>
        </h1>
        <p className="intro">{content.intro}</p>
        <div className="actions">
          <a href={`mailto:${content.email}`} className="btn btn-solid">
            Email me
          </a>
          <a href={content.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            LinkedIn ↗
          </a>
          <a href={content.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            GitHub ↗
          </a>
        </div>
      </div>
      <SystemSketch />
    </section>
  )
}

export default Hero
