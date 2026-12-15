import React from 'react'
import resume from '../data/resume.js'

export default function About() {
  return (
    <section className="content-section section-wrap" id="about" aria-labelledby="about-title">
      <span className="section-watermark" data-parallax="-0.7" aria-hidden="true">GET /about</span>
      <div className="section-heading reveal">
        <p className="eyebrow">01 / About</p>
        <h2 id="about-title">Thoughtful backend work, <span>built to last.</span></h2>
      </div>
      <div className="about-grid">
        <p className="about-copy reveal">{resume.about}</p>
        <aside className="about-note reveal" data-parallax="0.4">
          <span className="note-index">PROFILE</span>
          <div className="about-fact">
            <span>EXPERIENCE</span>
            <strong>{resume.basics.experienceSummary}</strong>
          </div>
          <div className="about-fact">
            <span>LOCATION</span>
            <strong>{resume.basics.location}</strong>
          </div>
          <div className="about-fact">
            <span>LANGUAGES</span>
            <strong>Hindi · English</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}
