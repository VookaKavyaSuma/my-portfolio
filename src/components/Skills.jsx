import { Code2, Layout, Server, Database, Sparkles, Wrench, Cpu } from 'lucide-react';
import './Skills.css';

const skillsData = [
  {
    category: "Languages",
    icon: <Code2 size={18} />,
    items: ["Java", "Python", "C", "JavaScript"]
  },
  {
    category: "Frontend",
    icon: <Layout size={18} />,
    items: ["React.js", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3"]
  },
  {
    category: "Backend",
    icon: <Server size={18} />,
    items: ["Node.js", "Express.js", "Java Spring Boot", "RESTful APIs"]
  },
  {
    category: "Databases & ORM",
    icon: <Database size={18} />,
    items: ["PostgreSQL", "MongoDB", "MySQL", "TiDB", "Neo4j", "Prisma ORM"]
  },
  {
    category: "AI & ML",
    icon: <Sparkles size={18} />,
    items: ["Google Gemini API (Text & Vision)", "Generative AI", "LLMs", "Prompt Engineering", "Agentic AI"]
  },
  {
    category: "Tools & DevOps",
    icon: <Wrench size={18} />,
    items: ["Docker", "Git", "GitHub", "Postman", "Vercel", "Render"]
  },
  {
    category: "Core CS",
    icon: <Cpu size={18} />,
    items: ["Data Structures & Algorithms", "OOP", "Operating Systems"]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Technical Stack</span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            Core programming languages, frameworks, and tools applied across production software and intelligent systems.
          </p>
        </div>

        <div className="skills-grid">
          {skillsData.map((group, index) => (
            <div key={index} className="skill-card glass-panel">
              <div className="skill-card-header">
                <div className="skill-icon-wrap">
                  {group.icon}
                </div>
                <h3 className="skill-category-title">{group.category}</h3>
                <span className="skill-count-badge">{group.items.length}</span>
              </div>
              <div className="skill-tags">
                {group.items.map((item, i) => (
                  <span key={i} className="skill-tag">
                    {item}
                  </span>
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
