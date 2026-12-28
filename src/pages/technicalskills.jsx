import React from "react";
import "./technicalskills.css";

const skills = [
  {
    title: "Frontend",
    icon: "▣",
    items: ["HTML", "CSS", "JavaScript", "React.js"],
  },
  {
    title: "Backend",
    icon: "▣",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    icon: "▤",
    items: ["MongoDB", "MySQL"],
  },
  {
    title: "Programming & Core CS",
    icon: "〈〉",
    items: ["Python", "C", "Data Structures & Algorithms"],
  },
  {
    title: "AI, ML & Automation",
    icon: "✣",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "n8n Automation",
    ],
  },
  {
    title: "Tools",
    icon: "⌕",
    items: ["GitHub", "VS Code", "Google Colab","Vercel","Render","Postman"],
  },
];

function TechnicalSkills() {
  return (
    <section className="skills-section">
      <div className="skills-heading">
        <span className="section-label">TOOLKIT</span>
        <h2 className='techskills-title'>Technical Skills</h2>
        <p>
          Core technologies I use to design, build, and ship full-stack web
          applications.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h3>
              <span>{skill.icon}</span>
              {skill.title}
            </h3>

            <div className="skill-tags">
              {skill.items.map((item, i) => (
                <span className="skill-tag" key={i}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TechnicalSkills;