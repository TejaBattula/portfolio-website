import React from 'react'
import './footer.css'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-name">
          Teja <em>Battula</em>
        </p>
        <p className="footer-note">
          {`\u00A9 ${new Date().getFullYear()} \u00B7 Designed and built with care.`}
        </p>
        <div className="footer-links">
          <a className="text-link" href="https://github.com/TejaBattula/" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="text-link" href="mailto:tejaswinibattula9@gmail.com">
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
