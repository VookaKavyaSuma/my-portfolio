import { FiGithub as Github, FiExternalLink as ExternalLink } from 'react-icons/fi';
import './Projects.css';

const projects = [
  {
    title: "OM — Our Mentor",
    description: "An AI-guided digital mentorship platform built for the Barabari Collective NGO during JPMorgan Chase's Code for Good 2026 hackathon, enabling structured mentor-mentee collaboration and AI-assisted guidance.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Google Gemini API", "JWT", "Tailwind CSS"]
  },
  {
    title: "Smart Kirana — Store Management System",
    description: "A retail store management Progressive Web App (PWA) featuring automated wholesale bill OCR extraction using the Gemini Vision API and fast inventory lookup with PostgreSQL pg_trgm fuzzy search.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Google Gemini Vision API"],
    github: "https://github.com/VookaKavyaSuma/Smart-Kirana-General-Store-Management-",
    demo: "https://smart-kirana-general-store-manageme.vercel.app/"
  },
  {
    title: "DoseBuddy",
    description: "A full-stack AI medication adherence and prescription reminder application with secure JWT authentication and AI-powered prescription assistance.",
    tech: ["Java Spring Boot", "React (Vite)", "TiDB", "JWT", "Google Gemini API"],
    github: "https://github.com/VookaKavyaSuma/DoseBuddy",
    demo: "https://dose-buddy.vercel.app/"
  },
  {
    title: "Campus AI Hub",
    description: "An AI-powered campus assistant leveraging vector embeddings and Generative AI to help students quickly retrieve academic and campus information.",
    tech: ["Python", "Vector Embeddings", "Google Gemini API"],
    github: "https://github.com/CodifyWithShravan/Campus-AI-Hub"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title reveal">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className={`project-card glass-panel reveal delay-${(index % 3) + 1}`}>
              <div className="project-content">
                <h3 className="project-title gradient-text">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
              {(project.github || project.demo) && (
                <div className="project-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                      <Github size={18} /> GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                      <ExternalLink size={18} /> Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
