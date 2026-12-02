import React from 'react'
import SectionHeading from './SectionHeading'

function Skill() {
    const skills = {
  Frontend: [
    "React.js",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Bootstrap",
    "Tailwind CSS"
  ],
  Backend: [
    "Node.js",
    "Express.js",
    "Python",
    "Django",
    "PHP"
  ],
  "API & Data Handling": [
  "REST API",
  "API Integration",
  "JSON",
  "Fetch API",
  "Axios"
],
  Database: [
    "MongoDB",
    "MySQL"
  ],
  "Tools & Platforms": [
    "Git & GitHub",
    "VS Code",
    "Vercel",
    "XAMPP"
  ]
};
  return (
    <div>
      <section className="skills section-wrap" id="skills">
          <SectionHeading eyebrow=" WHAT I WORK WITH" title="Skills & tools" copy="The technologies I use to bring ideas to life." />
          <div className="skill-grid">
            {Object.entries(skills).map(([group, items], i) => (
              <article className="skill-card" key={group}>
                <div className="skill-card-head"><span>0{i+1}</span><h3>{group}</h3></div>
                <div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div>
              </article>
            ))}
          </div>
        </section> 
    </div>
  )
}

export default Skill
