import React from 'react'
import resume from '../data/resume.js'

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <span className="hero-chip chip-php" data-parallax="-0.9" aria-hidden="true">PHP</span>
      <span className="hero-chip chip-laravel" data-parallax="0.55" aria-hidden="true">Laravel</span>
      <span className="hero-chip chip-mysql" data-parallax="-0.5" aria-hidden="true">MySQL</span>
      <span className="hero-chip chip-redis" data-parallax="0.85" aria-hidden="true">Redis</span>
      <div className="hero-main" data-parallax="-0.35">
      <span className="pill"><span className="live" /> Open to new opportunities</span>
      <div className="hero-profile">
        <img
          src="/avatar.jpg"
          alt="Karan Bastola"
          width="64"
          height="64"
          loading="eager"
        />
        <span>
          <strong>Karan Bastola</strong>
          <small>{resume.basics.title}</small>
        </span>
      </div>
      <h1 id="hero-title">
        <span className="word"><span style={{ '--d': 0 }}>I build</span></span>
        <span className="word"><span style={{ '--d': 1 }} className="grad-text">reliable</span></span>
        <br />
        <span className="word"><span style={{ '--d': 2 }}>software.</span></span>
      </h1>
      <p className="lead">{resume.hero.intro}</p>
      <div className="cta">
        <button
          className="btn primary"
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('portfolio:open-agent'))}
        >
          Talk to my AI <span aria-hidden="true">→</span>
        </button>
        <a className="btn" href="/Karan_Resume.pdf" download>
          Download resume <span aria-hidden="true">↓</span>
        </a>
      </div>
      <div className="type" id="type">PHP · Laravel · Node.js · MySQL</div>
      <div className="stats">
        <div><b>2+</b><span>Years experience</span></div>
        <div><b>PHP</b><span>Primary language</span></div>
        <div><b>AI</b><span>WebPulse project</span></div>
      </div>
      <div className="hero-terminal" data-parallax="0.5" aria-hidden="true">
        <div className="term-bar"><i /><i /><i /><span>terminal</span></div>
        <p><span className="term-prompt">$</span> php artisan serve</p>
        <p>GET /projects <span className="term-ok">200 OK</span></p>
        <p className="term-dim">{'// Laravel · REST APIs · MySQL'}</p>
      </div>
      </div>
    </section>
  )
}
