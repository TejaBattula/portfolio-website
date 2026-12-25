import React from 'react'
import "./projects.css"

const projects = [
  {
    image: 'jnapika.png',
    title: 'Jnapika - E-commerce Gifting Platform',
    description: `A full-stack e-commerce gifting platform. The application
            provides product browsing, user authentication, wishlist, cart
            management, profile updates, and order processing .`,
    tools: 'React.js | JavaScript | Node.js | Express.js | Mongoose | REST API |  Git',
    link: 'https://jnapika.vercel.app',
  },
  {
    image: 'e-commerce.png',
    title: 'E-Commerce website',
    description: `A full-stack e-commerce web application featuring user authentication,
      , shopping cart management, secure checkout, responsive and user-friendly interface.`,
    tools: 'React | Node | Express | MongoDB',
    link: 'https://e-commerce-shopping-app22.vercel.app/',
  },
  {
    image: 'weather.png',
    title: 'Weather App',
    description: ` A responsive weather application that provides real-time weather
      information, including temperature, humidity, wind speed, and weather
      conditions for any city using a weather API.`,
    tools: 'React | JavaScript | HTML | CSS | OpenWeather API | REST API',
    link: 'https://weather-forecast-dashboard-live.vercel.app/',
  },
  {
    image: 'todolist.png',
    title: 'Task Manager',
    description: ` A task management application that allows users to add, edit, delete,
      and mark tasks as completed. It helps users organize their daily work
      with a clean and responsive interface.`,
    tools: 'React | Node | Express | MongoDB | Postman',
    link: 'https://to-do-list-maker59.vercel.app/',
  },
  {
    image: 'technologies.png',
    title: 'Food App',
    description: `A responsive food ordering web application that allows users to browse
      menu items, view product details, add items to the cart, and manage
      their orders through an interactive and user-friendly interface.`,
    tools: 'HTML | CSS | JavaScript | DOM Manipulation | Responsive Design',
    link: 'https://food-app-49d848.netlify.app',
  },
]

const toToolList = (tools) =>
  tools.split('|').map((tool) => tool.trim()).filter(Boolean)

const Projects = () => {
  return (
    <div className='project-page section'>
      <div className="section-header">
        <span className="section-eyebrow">Selected work</span>
        <h2 className="project-title section-title">Projects</h2>
      </div>
      <div className='project-body'>
        {projects.map((project, index) => (
          <article
            className={index === 0 ? "project-card project-card-featured" : "project-card"}
            key={project.title}
          >
            <a
              className="project-card-title"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img src={project.image} alt="" loading={index === 0 ? "eager" : "lazy"} />
            </a>

            <div className="project-card-body">
              <h3>{project.title}</h3>

              <p className="project-desc">{project.description}</p>

              <div className="project-tools">
                <span className="project-tools-label">Tools &amp; Skills</span>
                <ul>
                  {toToolList(project.tools).map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>

              <div className="project-card-body-text">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View Project: ${project.title}`}
                >
                  View Project
                  <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Projects
