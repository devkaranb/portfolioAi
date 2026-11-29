import React, { useEffect } from 'react'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Education from './components/Education.jsx'
import Experience from './components/Experience.jsx'
import Hero from './components/Hero.jsx'
import Nav from './components/Nav.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import VoiceChat from './components/VoiceChat.jsx'

export default function App() {
  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return
    }

    const revealVisibleItems = () => {
      revealItems.forEach((item) => {
        const bounds = item.getBoundingClientRect()
        if (bounds.top < window.innerHeight - 48 && bounds.bottom > 48) {
          item.classList.add('is-visible')
        }
      })
    }

    document.documentElement.classList.add('motion-ready')
    revealVisibleItems()
    window.addEventListener('scroll', revealVisibleItems, { passive: true })
    window.addEventListener('resize', revealVisibleItems)

    return () => {
      window.removeEventListener('scroll', revealVisibleItems)
      window.removeEventListener('resize', revealVisibleItems)
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Nav />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="site-footer">
        <span>Karan Bastola</span>
        <span>Backend Engineer · Delhi, India</span>
      </footer>
      <VoiceChat />
    </>
  )
}
