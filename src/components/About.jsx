import React from 'react'
import resume from '../data/resume.js'

export default function About() {
  return (
    <section className="content-section section-wrap" id="about" aria-labelledby="about-title">
      <div className="section-heading reveal">
        <p className="eyebrow">01 / About</p>
        <h2 id="about-title">Thoughtful backend work, <span>built to last.</span></h2>
      </div>
      <div className="about-grid">
        <p className="about-copy reveal">{resume.about}</p>
        <aside className="about-note reveal">
          <span className="note-index">PROFILE</span>
          <strong>{resume.basics.experienceSummary}</strong>
          <span>Building and supporting web applications across backend technology stacks.</span>
        </aside>
      </div>
    </section>
  )
}
