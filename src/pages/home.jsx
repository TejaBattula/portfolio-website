import React from 'react'
import './home.css'
import { useNavigate } from 'react-router-dom'
import About from './about'
import Projects from './projects'
import Contact from './contact'
export const Home= ({setmailsent,ismailsent}) => {
  const navigate = useNavigate()

  function handleAbout(){
    navigate('/about')
  }
  function handleProjects(){
    navigate('/projects')
  }
  return (
    <main>
      <div className={ismailsent=="true"?'home-page blur':'home-page'}>
        <div className="home-left">
          <div className="about-me">
            <p className="hero-greeting">
              <span className="hero-hi">Hi!</span> I&apos;m Tejaswini
            </p>
            <h1>MERN Stack <em>Developer</em></h1>
            <p className="hero-desc">I build responsive, modern, and user-friendly web applications using HTML,
               CSS, JavaScript, React, Node.js,SQL and MongoDB.
                I&apos;m passionate about solving real-world problems through technology and continuously
                 improving my skills in full-stack development and data structures.</p>
          </div>
          <div className="navigate-btns">
            <button onClick={handleAbout} className='btn btn-primary about-btn'>
              About me <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </button>
            <button onClick={handleProjects} className='btn btn-outline project-btn'>Projects</button>
          </div>
          <div className="social-media">
            <a href="http://github.com/TejaBattula/" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile of Tejaswini">
              <i className="fa-brands fa-github" aria-hidden="true"></i>
              <span>github.com/TejaBattula</span>
            </a>
          </div>
        </div>
        <div className="home-right">
          <div className="hero-frame">
            <img src="main-image.png" alt="Illustrated portrait of Tejaswini" />
          </div>
        </div>
      </div>

      <section id="about">
        <About />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="contact">
        <Contact setmailsent={setmailsent} ismailsent={ismailsent}/>
      </section>
    </main>
  )
}
export default Home
