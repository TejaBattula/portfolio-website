import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import "./navbar.css"
const Navbar = () => {
  const [istoggleActive, settoggleActive] = useState(false)

  const handleToggle = () => {
    settoggleActive(prev => !prev);
  }
  const closeMenu = () => settoggleActive(false)

  const itemClass = ({ isActive }) => (isActive ? "nav-item active" : "nav-item")

  return (
    <header className='navbar-wrap'>
      <div className='navbar'>
        <NavLink to='/' className="nav-title" onClick={closeMenu}>
          <span className='nav-mark' aria-hidden="true">BT</span>
          <span>Battula Tejaswini</span>
        </NavLink>
        <nav
          id="primary-nav"
          aria-label="Primary"
          className={istoggleActive ? "nav-options toggle-bar" : "nav-options"}
        >
          <NavLink className={itemClass} to='/' end onClick={closeMenu}>Home</NavLink>
          <NavLink className={itemClass} to='/about' onClick={closeMenu}>About</NavLink>
          <NavLink className={itemClass} to='/projects' onClick={closeMenu}>Projects</NavLink>
          <NavLink className={({ isActive }) => (isActive ? "contact-btn active" : "contact-btn")} to='/contact' onClick={closeMenu}>Contact</NavLink>
        </nav>
        <button
          type="button"
          className="toggle-target"
          onClick={handleToggle}
          aria-expanded={istoggleActive}
          aria-controls="primary-nav"
          aria-label={istoggleActive ? "Close menu" : "Open menu"}
        >
          <i className={istoggleActive ? "fa-solid fa-xmark" : "fa-solid fa-bars"} aria-hidden="true"></i>
        </button>
      </div>
    </header>
  )
}

export default Navbar
