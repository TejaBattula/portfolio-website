import React from 'react'
import "./projects.css"

const projects = [
  {
    image: 'jnapika.png',
    title: 'Jnapika',
    kind: 'E-commerce gifting platform',
    description:
      'A full-stack gifting platform with product browsing, user authentication, wishlist, cart management, profile updates and order processing.',
    tools: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'Mongoose', 'REST API', 'Git'],
    link: 'https://jnapika.vercel.app',
  },
  {
    image: 'e-commerce.png',
    title: 'Shopping App',
    kind: 'E-commerce web application',
    description:
      'A full-stack store featuring user authentication, shopping cart management, checkout and a responsive, user-friendly interface.',
    tools: ['React', 'Node', 'Express', 'MongoDB'],
    link: 'https://e-commerce-shopping-app22.vercel.app/',
  },
  {
    image: 'weather.png',
    title: 'Weather Dashboard',
    kind: 'Live forecast application',
    description:
      'A responsive weather app that shows real-time temperature, humidity, wind speed and conditions for any city using a weather API.',
    tools: ['React', 'JavaScript', 'HTML', 'CSS', 'OpenWeather API', 'REST API'],
    link: 'https://weather-forecast-dashboard-live.vercel.app/',
  },
  {
    image: 'todolist.png',
    title: 'Task Manager',
    kind: 'Productivity tool',
    description:
      'A task management app to add, edit, delete and complete tasks, helping organize daily work through a clean, responsive interface.',
    tools: ['React', 'Node', 'Express', 'MongoDB', 'Postman'],
    link: 'https://to-do-list-maker59.vercel.app/',
  },
 
{
  image: 'cecportal.png',
  title: 'CEC Portal',
  kind: 'Online Examination Platform',
  description:
    'An online examination platform designed for RGUKT students to attend examinations digitally, providing a convenient and accessible exam experience.',
  tools: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Responsive Design'],
  link: 'https://cec-portal.vercel.app'
}

]

const Projects = () => {
  return (
    <div className='project-page section'>
      <div className="section-header">
        <span className="section-eyebrow">Selected work</span>
        <h2 className="section-title">
          Things I&apos;ve <em>built</em> while learning.
        </h2>
        <p className="section-lead">
          A collection of full stack and frontend projects, each one a step in learning how to
          design, build and ship complete applications.
        </p>
      </div>

      <div className='project-list'>
        {projects.map((project, index) => (
          <article className="project-row" key={project.title}>
            <a
              className="project-media"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img src={project.image} alt="" loading={index === 0 ? "eager" : "lazy"} />
            </a>

            <div className="project-info">
              <p className="project-kind">{project.kind}</p>
              <h3 className="project-name">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <ul className="project-tools" aria-label={`Tools used in ${project.title}`}>
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>

              <a
                className="text-link project-link"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View project: ${project.title}`}
              >
                View project
                <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
                <i className="fa-solid fa-arrow-up-right" aria-hidden="true"></i>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Projects
