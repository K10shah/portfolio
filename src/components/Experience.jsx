import React from 'react'
import { content } from '../data/content'
import SectionTitle from './SectionTitle'
import SketchIcon from './SketchIcon'

// One row per role, newest first; a company with two roles gets two rows.
const rows = content.experience.flatMap((job) => job.roles.map((role) => ({ company: job.company, ...role })))

function Experience() {
  return (
    <section id="experience" className="block">
      <SectionTitle number="01">Experience</SectionTitle>
      <div className="exp-table">
        <span className="tape tape-top" aria-hidden="true" />
        <span className="tape tape-bottom" aria-hidden="true" />
        {rows.map((row) => (
          <div key={`${row.company}-${row.title}`} className="exp-row">
            <span className="period">{row.period.replace('Present', 'now')}</span>
            <div>
              <div className="role-line">
                <SketchIcon name={row.icon} size={26} />
                <span>{row.company}</span>
                <span className="role-title">
                  <span className="sep">·</span>
                  {row.title}
                </span>
              </div>
              <p className="desc">{row.description}.</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
