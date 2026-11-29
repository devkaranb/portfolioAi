import React from 'react'
import resume from '../data/resume.js'

export default function Projects() {
  return (
    <section className="content-section section-wrap" id="projects" aria-labelledby="projects-title">
      <div className="section-heading reveal">
        <p className="eyebrow">04 / Selected work</p>
        <h2 id="projects-title">Projects with <span>purpose.</span></h2>
      </div>
      <div className="projects-grid">
        {resume.projects.map((project, index) => (
          <article className={`project-card reveal${index === 0 ? ' project-featured' : ''}`} key={project.name}>
            <div className="project-card-top">
              <span className="project-index">0{index + 1}</span>
              {project.status && <span className="status-pill"><span />{project.status}</span>}
            </div>
            <p className="project-subtitle">{project.subtitle}</p>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>
            <ul className="project-details">
              {project.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
            <div className="tag-list project-tags">
              {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
