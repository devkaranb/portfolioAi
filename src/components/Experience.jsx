import React, { useState } from 'react'
import resume from '../data/resume.js'

export default function Experience() {
  const experience = resume.experience
  const [expanded, setExpanded] = useState(false)

  return (
    <section className="content-section section-wrap" id="experience" aria-labelledby="experience-title">
      <span className="section-watermark" data-parallax="-0.7" aria-hidden="true">GET /experience</span>
      <div className="section-heading reveal">
        <p className="eyebrow">03 / Experience</p>
        <h2 id="experience-title">Work in <span>practice.</span></h2>
      </div>
      <article className="experience-card reveal" data-parallax="0.25">
        <div className="experience-head">
          <div>
            <p className="eyebrow">{experience.period}</p>
            <h3>{experience.role}</h3>
            <p className="experience-company">{experience.company} <span>·</span> {experience.location}</p>
          </div>
          <span className="experience-marker" aria-hidden="true">↗</span>
        </div>
        <ul className={`experience-list${expanded ? ' is-expanded' : ''}`}>
          {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <button
          className="experience-more"
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          {expanded ? 'Show less' : 'Show all experience'}
        </button>
      </article>
    </section>
  )
}
