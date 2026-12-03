import React from 'react'
import { content } from '../data/content'

function Contact() {
  return (
    <section id="contact" className="contact">
      <div>
        <h2>Let's connect.</h2>
        <p>{content.status}</p>
      </div>
      <div className="contact-links">
        <a href={`mailto:${content.email}`} className="email">
          {content.email}
        </a>
        <div className="small-links">
          <a href={content.linkedin} target="_blank" rel="noopener noreferrer">
            linkedin ↗
          </a>
          <a href={content.github} target="_blank" rel="noopener noreferrer">
            github ↗
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
