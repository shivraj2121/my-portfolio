import { useState, useEffect } from 'react'

function Navbar() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'certifications', 'contact']
      let current = 'home'

      sections.forEach((section) => {
        const el = document.getElementById(section)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= window.innerHeight / 2) {
            current = section
          }
        }
      })
      setActive(current)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="navbar">
      <div className="navbar-logo">Shivraj</div>
      <ul className="navbar-links">
        <li><a href="#home" className={active === 'home' ? 'active-link' : ''}>Home</a></li>
        <li><a href="#about" className={active === 'about' ? 'active-link' : ''}>About</a></li>
        <li><a href="#projects" className={active === 'projects' ? 'active-link' : ''}>Projects</a></li>
        <li><a href="#certifications" className={active === 'certifications' ? 'active-link' : ''}>Certifications</a></li>
        <li><a href="#contact" className={active === 'contact' ? 'active-link' : ''}>Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar