import React from 'react'
import { content } from '../data/content'

function Education() {
  return (
    <div className="card">
      <div className="card-label">EDUCATION</div>
      <div className="edu-list">
        {content.education.map((edu) => (
          <div key={edu.school} className="edu">
            <p className="edu-degree">{edu.degree}</p>
            <p className="edu-school">{edu.school}</p>
            <p className="edu-years">{edu.year.replace('-', ' – ')}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Education
