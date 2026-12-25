import React from 'react'
import './about.css'

const journey = [
  {
    label: 'Now',
    title: 'Expanding into AI & Machine Learning',
    text: 'Studying artificial intelligence, machine learning, data analytics and AI engineering alongside my development work.',
  },
  {
    label: 'Internship',
    title: 'Q-Prakriti Private Limited',
    text: 'Explored web technologies in a professional setting and gained hands-on experience building for the web.',
  },
  {
    label: 'Education',
    title: 'B.Tech, RGUKT Srikakulam',
    text: 'Building a foundation in computer science, programming and problem solving.',
  },
]

const interests = [
  'Full Stack Web Development',
  'Artificial Intelligence',
  'Machine Learning',
  'Data Analytics',
  'Python Programming',
  'Data Structures and Algorithms',
  'Quantum-Safe Technology',
]

const toolkit = [
  {
    title: 'Frontend',
    items: [
      { img: 'html.png', name: 'HTML' },
      { img: 'css.png', name: 'CSS' },
      { img: 'js.png', name: 'JavaScript' },
      { img: 'react.png', name: 'React' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { img: 'nodejs.png', name: 'Node.js' },
      { img: 'express.png', name: 'Express' },
    ],
  },
  {
    title: 'Database',
    items: [
      { img: 'mysql2.png', name: 'MySQL' },
      { img: 'mongoDB.png', name: 'MongoDB' },
    ],
  },
  {
    title: 'Currently learning',
    learning: true,
    items: [
      { name: 'Python' },
      { name: 'Machine Learning' },
      { name: 'Data Analytics' },
    ],
  },
]

export const About = () => {
  return (
    <div className='about-page section'>
      <div className="about-intro">
        <div className="section-header about-header">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title">
            A developer at heart, <em>learning</em> toward intelligent systems.
          </h2>
        </div>

        <div className="about-body">
          <p className="about-lead">
            I am a B.Tech student at RGUKT Srikakulam with an interest in building
            technology-driven solutions.
          </p>
          <p>
            I have a foundation in full stack web development, with knowledge of both frontend
            and backend development, and I explored web technologies further through my
            internship at Q-Prakriti Private Limited.
          </p>
          <p>
            Alongside development, I am actively expanding my knowledge of artificial
            intelligence, machine learning, data analytics and AI engineering. I enjoy exploring
            different areas of technology, solving programming problems and turning ideas into
            practical applications.
          </p>
          <p>
            My goal is to combine my development knowledge with AI/ML skills to build
            intelligent, scalable and impactful applications.
          </p>
        </div>
      </div>

      <div className="about-columns">
        <div className="about-block">
          <h3 className="block-title">Journey</h3>
          <ol className="journey">
            {journey.map((step) => (
              <li key={step.label} className="journey-item">
                <span className="journey-label">{step.label}</span>
                <div>
                  <p className="journey-title">{step.title}</p>
                  <p className="journey-text">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="about-block">
          <h3 className="block-title">Technical interests</h3>
          <ul className="interests">
            {interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="toolkit">
        <h3 className="block-title">Toolkit</h3>
        <div className="toolkit-grid">
          {toolkit.map((group) => (
            <div className={group.learning ? "toolkit-group learning" : "toolkit-group"} key={group.title}>
              <p className="toolkit-title">{group.title}</p>
              <ul className="toolkit-items">
                {group.items.map((item) => (
                  <li key={item.name}>
                    {item.img ? <img src={item.img} alt="" /> : null}
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default About
