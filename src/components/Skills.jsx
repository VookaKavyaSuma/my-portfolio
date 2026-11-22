import './Skills.css';

const skills = [
  { category: "Languages", items: ["Java", "Python", "C", "JavaScript"] },
  { category: "Frontend", items: ["React.js", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3"] },
  { category: "Backend", items: ["Node.js", "Express.js", "Java Spring Boot", "RESTful APIs"] },
  { category: "Databases & ORM", items: ["PostgreSQL", "MongoDB", "MySQL", "TiDB", "Prisma ORM"] },
  { category: "AI & ML", items: ["Google Gemini API (Text & Vision)", "Generative AI", "LLMs", "Prompt Engineering", "Agentic AI"] },
  { category: "Tools & DevOps", items: ["Docker", "Git", "GitHub", "Postman", "Vercel", "Render"] },
  { category: "Core CS", items: ["Data Structures & Algorithms", "OOP", "Operating Systems"] }
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title reveal">Technical Skills</h2>
        <div className="skills-grid">
          {skills.map((skillGroup, index) => (
            <div key={index} className={`skill-card glass-panel reveal delay-${(index % 3) + 1}`}>
              <h3 className="skill-category">{skillGroup.category}</h3>
              <div className="skill-tags">
                {skillGroup.items.map((item, i) => (
                  <span key={i} className="skill-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
