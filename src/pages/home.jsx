import React from 'react'
import './home.css'
import { useNavigate } from 'react-router-dom'
import About from './about'
import Projects from './projects'
import Contact from './contact'

const roles = ['Aspiring AI/ML Engineer', 'Mern Stack Developer', 'B.Tech Student']

export const Home = ({ setmailsent, ismailsent }) => {
  const navigate = useNavigate()

  return (
    <main>
      <div className={ismailsent === "true" ? 'home-page blur' : 'home-page'}>
        <div className="home-left">
          <p className="hero-kicker">
            <span className="hero-dot" aria-hidden="true"></span>
            RGUKT Srikakulam &middot; Open to internships
          </p>

          <h1 className="hero-title">
            Tejaswini <em>Battula</em>
          </h1>

          <ul className="hero-roles" aria-label="Roles">
            {roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>

          <p className="hero-desc">
            I build practical web applications across the stack, and I&apos;m growing into
            artificial intelligence and machine learning &mdash; learning to turn ideas into
            intelligent, scalable products.
          </p>

          <div className="navigate-btns">
            <button onClick={() => navigate('/projects')} className='btn btn-primary'>
              View my work <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </button>
            <button onClick={() => navigate('/about')} className='btn btn-outline'>
              About me
            </button>
          </div>

          <div className="hero-links">
            <a
              className="text-link"
              href="https://github.com/TejaBattula/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-github" aria-hidden="true"></i>
              GitHub
            </a>
            <a className="text-link" href="mailto:tejaswinibattula9@gmail.com">
              <i className="fa-regular fa-envelope" aria-hidden="true"></i>
              Email
            </a>
          </div>
        </div>

        <figure className="home-right">
          {/* <div className="hero-arch"> */}
            <img className="profile-img" src="main-image.png" alt="Illustrated portrait of Teja Battula" width="380"/>
          {/* </div> */}
          <figcaption className="hero-caption">
            <span>Currently exploring</span>
            AI &middot; Machine Learning &middot; and Automations
          </figcaption>
        </figure>
      </div>

      <section id="about">
        <About />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="contact">
        <Contact setmailsent={setmailsent} ismailsent={ismailsent} />
      </section>
    </main>
  )
}
export default Home
