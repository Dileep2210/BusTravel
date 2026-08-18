import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Header.css'

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/routes', label: 'Routes' },
  { to: '/fleet', label: 'Fleet' },
  { to: '/offers', label: 'Offers' },
  { to: '/about', label: 'About' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      <NavLink to="/" className="logo">
        <span className="logo-mark">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="6" width="18" height="11" rx="4" fill="#fff" />
            <circle cx="8" cy="18" r="2" fill="#10162A" />
            <circle cx="16" cy="18" r="2" fill="#10162A" />
          </svg>
        </span>
        Roadly
      </NavLink>

      <nav className="nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <NavLink to="/contact" className="btn btn-primary header-cta">
        Contact
      </NavLink>
    </header>
  )
}
