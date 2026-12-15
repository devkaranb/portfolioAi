import React from 'react'
import resume from '../data/resume.js'

export default function Education() {
  return (
    <section className="content-section section-wrap" id="education" aria-labelledby="education-title">
      <span className="section-watermark" data-parallax="-0.7" aria-hidden="true">GET /education</span>
      <div className="section-heading reveal">
        <p className="eyebrow">05 / Education</p>
        <h2 id="education-title">Learning, <span>always.</span></h2>
      </div>
      <div className="education-list">
        {resume.education.map((item, index) => (
          <article className="education-item reveal" key={item.degree}>
            <span className="education-index">0{index + 1}</span>
            <div>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
              {item.status === 'In progress' && (
                <span className="education-progress" aria-label="Degree in progress">
                  <i />
                </span>
              )}
            </div>
            <span className="education-status">{item.status}</span>
          </article>
        ))}
      </div>
    </section>
  )
}
