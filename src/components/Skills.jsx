import React from 'react'
import resume from '../data/resume.js'

export default function Skills() {
  function updateSpotlight(event) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - bounds.top}px`)
  }

  return (
    <section className="content-section section-wrap" id="skills" aria-labelledby="skills-title">
      <div className="section-heading reveal">
        <p className="eyebrow">02 / Toolkit</p>
        <h2 id="skills-title">Tools of the <span>trade.</span></h2>
      </div>
      <div className="skills-grid">
        {resume.skills.map(({ group, items }, index) => (
          <article className="skill-card reveal" data-group={group} onPointerMove={updateSpotlight} key={group}>
            <div className="skill-card-top">
              <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{group}</h3>
            </div>
            <div className="tag-list">
              {items.map((item) => <span className="tag" key={item}>{item}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
