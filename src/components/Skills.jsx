import React from 'react'
import resume from '../data/resume.js'

const itemIcons = {
  PHP: 'php',
  JavaScript: 'javascript',
  Laravel: 'laravel',
  'Node.js': 'nodejs',
  Express: 'api',
  'RESTful APIs': 'api',
  Webhooks: 'webhook',
  'Event-Driven Architecture': 'architecture',
  MVC: 'mvc',
  MySQL: 'mysql',
  PostgreSQL: 'database',
  pgvector: 'database',
  'Full-text search': 'api',
  SQLite: 'sqlite',
  Redis: 'redis',
  'Database operations': 'database',
  'Query optimization': 'database',
  Authentication: 'auth',
  Authorization: 'auth',
  'Session management': 'auth',
  JWT: 'auth',
  'OAuth 2.0': 'auth',
  Nginx: 'nginx',
  'Load-balancing concepts': 'architecture',
  'Server configuration': 'server',
  HTML5: 'html5',
  CSS3: 'css3',
  AngularJS: 'angularjs',
  AJAX: 'ajax',
  Bootstrap: 'bootstrap',
  Git: 'git',
  Docker: 'docker',
  Ollama: 'ai',
  'Gemini API': 'ai',
  'Version control': 'git',
  Debugging: 'engineering',
  'Performance optimization': 'performance',
  'Production support': 'support',
}

export default function Skills() {
  function updateSpotlight(event) {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - bounds.top}px`)
  }

  return (
    <section className="content-section section-wrap" id="skills" aria-labelledby="skills-title">
      <span className="section-watermark is-left" data-parallax="-0.7" aria-hidden="true">GET /skills</span>
      <div className="section-heading reveal">
        <p className="eyebrow">02 / Toolkit</p>
        <h2 id="skills-title">Tools of the <span>trade.</span></h2>
      </div>
      <div className="skills-grid">
        {resume.skills.map(({ group, items }, index) => (
          <article className="skill-card reveal" data-parallax={['0', '0.45', '-0.3'][index % 3]} data-stagger data-group={group} onPointerMove={updateSpotlight} key={group}>
            <div className="skill-card-top">
              <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{group}</h3>
            </div>
            <div className="tag-list">
              {items.map((item) => (
                <span className="tag skill-tag" key={item} title={item}>
                  <span className="skill-icon" aria-hidden="true">
                    <img src={`/skills/${itemIcons[item]}.svg`} alt="" loading="lazy" />
                  </span>
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
