import React from 'react'
import resume from '../data/resume.js'

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow font-mono"><span className="eyebrow-line" /> Backend engineering · Delhi, India</p>
        <h1 id="hero-title">
          {resume.basics.name.split(' ')[0]}
          <br />
          <span>{resume.basics.name.split(' ').slice(1).join(' ')}</span>
        </h1>
        <p className="hero-role">{resume.basics.title}</p>
        <p className="hero-intro">{resume.hero.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore projects <span aria-hidden="true">↗</span>
          </a>
          <a className="button button-secondary" href="/Karan_Resume.pdf" download>
            Download resume <span aria-hidden="true">↓</span>
          </a>
        </div>
        <div className="hero-stack" aria-label="Primary technologies">
          {resume.hero.stack.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
      <div className="hero-art">
        <div className="hero-aura" aria-hidden="true" />
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-orbit orbit-three" aria-hidden="true" />
        <img
          className="hero-avatar"
          src="/avatar.jpg"
          alt={`${resume.basics.name} portrait`}
          width="200"
          height="200"
          loading="eager"
        />
      </div>
      <div className="hero-bottomline" aria-hidden="true">
        <span>ENGINEERING</span>
        <span>APPLICATIONS</span>
        <span>RELIABILITY</span>
      </div>
      <a className="scroll-cue" href="#about">
        <span /> Scroll to explore
      </a>
    </section>
  )
}
