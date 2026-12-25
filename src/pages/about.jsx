import React from 'react'
import './about.css'

const skillRatings = [
  { label: 'Frontend', value: 85 },
  { label: 'Backend', value: 85 },
  { label: 'Database', value: 80 },
]

const skillGroups = [
  {
    title: 'Frontend',
    items: [
      { img: 'html.png', name: 'HTML' },
      { img: 'css.png', name: 'CSS' },
      { img: 'js.png', name: 'JavaScript' },
      { img: 'react.png', name: 'React js' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { img: 'nodejs.png', name: 'Node js' },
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
]

export const About = () => {
  return (
    <div className='about-page section'>
      <div className="section-header">
        <span className="section-eyebrow">Introduction</span>
        <h2 className="about-title section-title">About <em>Me</em></h2>
      </div>
      <div className='about-card'>
        <div className='about-section'>
          <p className='about-info'>I&apos;m a B.Tech student with a strong interest in web development and software engineering.
            I enjoy turning ideas into interactive and scalable applications. Alongside full-stack development,
            I actively practice Data Structures and Algorithms
            to strengthen my problem-solving skills for software engineering roles.</p>
          <div className='skill-rating'>
            {skillRatings.map((rating) => (
              <div className='rating-row' key={rating.label}>
                <div className='rating-head'>
                  <p>{rating.label}</p>
                  <span>{rating.value}%</span>
                </div>
                <div
                  className='rating-track'
                  role="progressbar"
                  aria-label={`${rating.label} proficiency`}
                  aria-valuenow={rating.value}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div className='rating-fill' style={{ width: `${rating.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="know-technologies">
          <p className='skill-head'>Skills</p>
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <div className="skill-title">{group.title}</div>
              <div className="skill-info">
                {group.items.map((item) => (
                  <div className="skill-img" key={item.name}>
                    <img src={item.img} alt="" />
                    <p>{item.name}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default About
