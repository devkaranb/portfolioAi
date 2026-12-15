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

    document.documentElement.classList.add('motion-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { rootMargin: '0px 0px -80px 0px' })
    revealItems.forEach((item) => observer.observe(item))

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  useEffect(() => {
    const progress = document.querySelector('.progress')
    const root = document.documentElement
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let pointerFrame = 0

    // Parallax: cached document centers avoid reading transformed rects each frame.
    const parallaxItems = reduceMotion
      ? []
      : [...document.querySelectorAll('[data-parallax]')].map((el) => ({
          el,
          speed: Number(el.dataset.parallax) || 0,
          stagger: el.hasAttribute('data-stagger'),
          center: 0,
          offset: 0,
        }))

    function measureParallax() {
      parallaxItems.forEach((item) => {
        const rect = item.el.getBoundingClientRect()
        item.center = rect.top + window.scrollY + rect.height / 2 - item.offset
      })
    }

    function updateProgress() {
      const scrollable = root.scrollHeight - window.innerHeight
      if (progress) {
        progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`
      }
      root.classList.toggle('has-scrolled', window.scrollY > 24)
      root.style.setProperty('--sy', `${window.scrollY}px`)

      if (!parallaxItems.length) return
      const viewportCenter = window.scrollY + window.innerHeight / 2
      const mobileScale = window.innerWidth < 821 ? 0.45 : 1
      parallaxItems.forEach((item) => {
        if (item.stagger && window.innerWidth < 821) {
          item.offset = 0
          item.el.style.setProperty('--py', '0px')
          return
        }
        const raw = (viewportCenter - item.center) / window.innerHeight
        const progressClamped = Math.max(-1, Math.min(1, raw))
        item.offset = progressClamped * item.speed * 72 * mobileScale
        item.el.style.setProperty('--py', `${item.offset.toFixed(1)}px`)
      })
    }

    function handleResize() {
      measureParallax()
      updateProgress()
    }

    function handlePointerMove(event) {
      if (!finePointer || reduceMotion || pointerFrame) return
      pointerFrame = window.requestAnimationFrame(() => {
        root.style.setProperty('--mx', `${event.clientX / window.innerWidth - 0.5}`)
        root.style.setProperty('--my', `${event.clientY / window.innerHeight - 0.5}`)
        pointerFrame = 0
      })
    }

    measureParallax()
    updateProgress()
    window.addEventListener('load', measureParallax)
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', handleResize)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => {
      window.removeEventListener('load', measureParallax)
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="progress" aria-hidden="true" />
      <div className="bg" aria-hidden="true">
        <div className="bg-grid" />
        <div className="bg-lanes">
          <span className="lane lane-one"><i /></span>
          <span className="lane lane-two"><i /></span>
          <span className="lane lane-three"><i /></span>
        </div>
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>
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
        <a href="#home" className="back-to-top">Back to top ↑</a>
      </footer>
      <VoiceChat />
    </>
  )
}
