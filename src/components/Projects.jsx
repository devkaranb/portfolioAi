import React from 'react'
import resume from '../data/resume.js'

export default function Projects() {
  return (
    <section className="content-section section-wrap" id="projects" aria-labelledby="projects-title">
      <span className="section-watermark is-left" data-parallax="-0.7" aria-hidden="true">GET /projects</span>
      <div className="section-heading reveal">
        <p className="eyebrow">04 / Selected work</p>
        <h2 id="projects-title">Projects with <span>purpose.</span></h2>
      </div>
      <div className="projects-grid">
        {resume.projects.map((project, index) => (
          <article className={`project-card reveal${index === 0 ? ' project-featured' : ''}`} key={project.name}>
            <div className="project-media">
              {project.image ? (
                <img className="project-image" src={project.image} alt={`${project.name} project screenshot`} loading="lazy" />
              ) : (
                <div className={`project-visual project-visual-${index === 0 ? 'pulse' : index === 1 ? 'realtime' : 'architecture'}`} aria-hidden="true">
              {index === 0 ? (
                <div className="project-dashboard">
                  <div className="dashboard-top"><i /><i /><i /><span /></div>
                  <div className="dashboard-body">
                    <div className="dashboard-score" />
                    <div className="dashboard-bars"><i /><i /><i /><i /></div>
                  </div>
                  <svg className="dashboard-chart" viewBox="0 0 220 54" preserveAspectRatio="none">
                    <path d="M2 42 C28 38 29 18 53 24 S83 42 108 26 146 12 164 21 193 35 218 6" />
                  </svg>
                  <span className="project-visual-caption">ILLUSTRATIVE VISUAL</span>
                </div>
              ) : index === 1 ? (
                <div className="project-chat-visual">
                  <span className="chat-visual-bubble">Real-time event</span>
                  <span className="chat-visual-bubble is-reply">Message received</span>
                  <span className="chat-visual-bubble">Notification sent</span>
                  <span className="project-visual-caption">ILLUSTRATIVE VISUAL</span>
                </div>
              ) : (
                <div className="project-architecture-visual">
                  <span className="architecture-node">Visitor Chat</span>
                  <span className="architecture-line" />
                  <span className="architecture-node architecture-node-main">Express · Ask API</span>
                  <div className="architecture-branches">
                    <span className="architecture-node">Ollama Embeddings</span>
                    <span className="architecture-node">PostgreSQL + pgvector</span>
                    <span className="architecture-node">Gemini Answers</span>
                  </div>
                  <span className="project-visual-caption">HYBRID RETRIEVAL · GROUNDED ANSWERS</span>
                </div>
              )}
                </div>
              )}
            </div>
            <div className="project-card-body">
            <div className="project-card-top">
              <span className="project-index">0{index + 1}</span>
              {project.status && <span className="status-pill"><span />{project.status}</span>}
            </div>
            <p className="project-subtitle">{project.subtitle}</p>
            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>
            <div className="project-impact">
              <div className="project-impact-item">
                <span>BUILT TO</span>
                <p>{project.problem}</p>
              </div>
              <div className="project-impact-item">
                <span>WHAT I BUILT</span>
                <p>{project.solution}</p>
              </div>
            </div>
            <div className="project-stack">
              <span className="project-stack-label">TECH STACK</span>
              <div className="tag-list project-tags">
                {project.technologies.map((technology, technologyIndex) => (
                  <span className={`tag${technologyIndex < 3 ? ' tag-highlight' : ''}`} key={technology}>{technology}</span>
                ))}
              </div>
            </div>
            {(project.githubUrl || project.dockerHubUrl) && (
              <div className="project-links">
                {project.githubUrl && (
                  <a className="project-link" href={project.githubUrl} target="_blank" rel="noreferrer">
                    View on GitHub <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.dockerHubUrl && (
                  <a className="project-link" href={project.dockerHubUrl} target="_blank" rel="noreferrer">
                    View Docker image <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
