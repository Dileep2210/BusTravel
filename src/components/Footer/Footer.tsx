import { NavLink } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top container">
        <div className="footer-brand">
          <div className="logo">
            <span className="logo-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="6" width="18" height="11" rx="4" fill="#fff" />
                <circle cx="8" cy="18" r="2" fill="#10162A" />
                <circle cx="16" cy="18" r="2" fill="#10162A" />
              </svg>
            </span>
            Roadly
          </div>
          <p>Book intercity bus tickets in seconds — live tracking, comfy seats, and the best fares on every route.</p>
        </div>

        <div className="footer-links">
          <div className="footer-col">
            <span className="footer-col-title">Explore</span>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/routes">Routes</NavLink>
            <NavLink to="/fleet">Fleet</NavLink>
            <NavLink to="/offers">Offers</NavLink>
            <NavLink to="/about">About</NavLink>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Company</span>
            <NavLink to="/contact">Contact</NavLink>
            <a href="#top">Careers</a>
            <a href="#top">Press</a>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Follow</span>
            <a href="#top">Instagram</a>
            <a href="#top">TikTok</a>
            <a href="#top">X</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom container">
        <span>&copy; {new Date().getFullYear()} Roadly. All rights reserved.</span>
        <span>Made for travelers who hate waiting.</span>
      </div>
    </footer>
  )
}
