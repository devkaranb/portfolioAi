import React, { useEffect, useState } from 'react'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('')
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const sections = links
      .map(([, href]) => document.querySelector(href))
      .filter(Boolean)

    const observer = new IntersectionObserver((entries) => {
      const active = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (active) setActiveLink(`#${active.target.id}`)
    }, { rootMargin: '-25% 0px -65% 0px', threshold: [0, 0.1, 0.5] })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className={`nav-shell${menuOpen ? ' menu-is-open' : ''}`}>
      <nav className="nav" aria-label="Main navigation">
        <a className="logo" href="#home" onClick={closeMenu} aria-label="Karan Bastola, home">
          <b>~/</b>Karan Bastola
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span className="menu-toggle-label">Menu</span>
        </button>
        <div className={`nav-links${menuOpen ? ' is-open' : ''}`} id="primary-links">
          {links.map(([label, href]) => (
            <a className={activeLink === href ? 'is-active' : ''} key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </div>
        <button
          className="nav-agent-button"
          type="button"
          onClick={() => {
            closeMenu()
            window.dispatchEvent(new CustomEvent('portfolio:open-agent'))
          }}
        >
          Ask AI <span aria-hidden="true">↗</span>
        </button>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
        >
          ◐
        </button>
      </nav>
    </header>
  )
}
