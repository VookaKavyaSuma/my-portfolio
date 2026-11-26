import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Sparkles, Wrench, Cpu } from 'lucide-react';
import './Skills.css';

const slowSmoothEase = [0.16, 1, 0.3, 1];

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
    <section id="skills" className="section overflow-x-hidden">
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 1.2, ease: slowSmoothEase }}
        >
          <motion.span
            className="section-badge"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.0, ease: slowSmoothEase }}
          >
            Technical Stack
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.15, delay: 0.1, ease: slowSmoothEase }}
          >
            Skills & Technologies
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.25, delay: 0.2, ease: slowSmoothEase }}
          >
            Core programming languages, frameworks, and tools applied across production software and intelligent systems.
          </motion.p>
        </motion.div>

        {/* Skills Cards Grid */}
        <div className="skills-grid">
          {skillsData.map((group, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={index}
                className="skill-card glass-panel"
                initial={{
                  opacity: 0,
                  x: isLeft ? -50 : 50,
                  y: 25
                }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 1.2,
                  delay: (index % 3) * 0.1,
                  ease: slowSmoothEase
                }}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  transition: { duration: 0.35, ease: slowSmoothEase }
                }}
              >
                <div className="skill-card-header">
                  <div className="skill-icon-wrap">
                    {group.icon}
                  </div>
                  <h3 className="skill-category-title">{group.category}</h3>
                  <span className="skill-count-badge">{group.items.length}</span>
                </div>
                <div className="skill-tags">
                  {group.items.map((item, i) => (
                    <motion.span
                      key={i}
                      className="skill-tag"
                      whileHover={{ scale: 1.06, y: -1, transition: { duration: 0.2, ease: slowSmoothEase } }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
