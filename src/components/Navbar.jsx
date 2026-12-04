import { useEffect, useState } from 'react'
import { profile } from '../data.js'

const links = ['about', 'skills', 'projects', 'education', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`nav ${scrolled ? 'nav-solid' : ''}`}>
      <a href="#top" className="brand">{'<'}{profile.name.split(' ')[0]}{' />'}</a>
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav className={open ? 'open' : ''}>
        {links.map((l) => (
          <a key={l} href={`#${l}`} onClick={() => setOpen(false)}>{l}</a>
        ))}
        <a className="btn btn-small" href={profile.resume} download>Resume</a>
      </nav>
    </header>
  )
}
