import React from 'react'
import resume from '../data/resume.js'

export default function Contact() {
  return (
    <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel reveal">
        <div className="contact-copy">
          <p className="eyebrow">06 / Contact</p>
          <h2 id="contact-title">Let’s build something <span>reliable.</span></h2>
          <p className="contact-intro">For conversations about backend engineering and web applications, get in touch.</p>
        </div>
        <div className="contact-links">
          <a href={`mailto:${resume.basics.email}`}>
            <span>Email</span><strong>{resume.basics.email}</strong><span aria-hidden="true">↗</span>
          </a>
          <a href={resume.basics.linkedIn} target="_blank" rel="noopener noreferrer">
            <span>LinkedIn</span><strong>{resume.basics.linkedInLabel}</strong><span aria-hidden="true">↗</span>
          </a>
          <div className="contact-location">
            <span>Location</span><strong>{resume.basics.location}</strong><span aria-hidden="true">⌖</span>
          </div>
        </div>
      </div>
    </section>
  )
}
