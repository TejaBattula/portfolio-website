import React from 'react'
import './footer.css'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p className="footer-name">
          Tejaswini <em>Battula</em>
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
