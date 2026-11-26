import { FiGithub as Github, FiExternalLink as ExternalLink } from 'react-icons/fi';
import { Sparkles } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    title: "OM — Our Mentor",
    badge: "JPMorgan Chase Hackathon 2026",
    badgeType: "featured",
    description: "An AI-guided digital mentorship platform built for the Barabari Collective NGO during JPMorgan Chase's Code for Good 2026 hackathon, enabling structured mentor-mentee collaboration and AI-assisted guidance.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Google Gemini API", "JWT", "Tailwind CSS"],
    note: "Built for Barabari Collective NGO"
  },
  {
    title: "AI-Powered Criminal Network Analysis System",
    badge: "Smart India Hackathon 2026",
    badgeType: "featured",
    description: "An intelligence platform for law enforcement analysts that extracts entities via NLP (spaCy & Llama 3.3), constructs a Neo4j knowledge graph with graph analytics (centrality, community detection, link prediction), and renders an interactive Cytoscape.js dashboard secured with SHA-256 audit trails.",
    tech: ["Python", "FastAPI", "Neo4j", "PostgreSQL", "MongoDB", "React", "Cytoscape.js", "spaCy", "Groq API"],
    github: "https://github.com/VookaKavyaSuma/AI-Criminal-Network-Analysis-System"
  },
  {
    title: "TransitOps — Smart Transport Operations Platform",
    badge: "Enterprise Fleet & Operations",
    badgeType: "primary",
    description: "An enterprise fleet management, intelligent trip dispatching, maintenance automation, and financial analytics platform with atomic status lifecycles and role-based access control.",
    tech: ["Java 21", "Spring Boot 3", "Spring Security 6", "React 18", "MySQL 8", "JWT", "RESTful APIs"],
    github: "https://github.com/CodifyWithShravan/TransitOps-Smart-Transport-Operations-Platform"
  },
  {
    title: "Smart Kirana — Store Management System",
    badge: "PWA & Full-Stack System",
    badgeType: "primary",
    description: "A retail store management Progressive Web App (PWA) featuring automated wholesale bill OCR extraction using the Gemini Vision API and fast inventory lookup with PostgreSQL pg_trgm fuzzy search.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Google Gemini Vision API"],
    github: "https://github.com/VookaKavyaSuma/Smart-Kirana-General-Store-Management-"
  },
  {
    title: "DoseBuddy",
    badge: "Healthcare & AI System",
    badgeType: "success",
    description: "A full-stack AI medication adherence and prescription reminder application with secure JWT authentication and AI-powered prescription assistance.",
    tech: ["Java Spring Boot", "React (Vite)", "TiDB", "JWT", "Google Gemini API"],
    github: "https://github.com/VookaKavyaSuma/DoseBuddy",
    demo: "https://dose-buddy-frontend.vercel.app"
  },
  {
    title: "Internship Success Portal",
    badge: "MERN Application Tracking",
    badgeType: "primary",
    description: "A full-stack MERN application for tracking internship applications and analyzing job descriptions, built with a modular architecture, JWT authentication, and AI-ready description analysis.",
    tech: ["MongoDB", "Express.js", "React 18", "Node.js", "Tailwind CSS", "JWT", "RESTful APIs"],
    github: "https://github.com/VookaKavyaSuma/intern-track",
    demo: "https://intern-track-frontend.vercel.app/"
  },
  {
    title: "Campus AI Hub",
    badge: "Generative AI Assistant",
    badgeType: "accent",
    description: "An AI-powered campus assistant leveraging vector embeddings and Generative AI to help students quickly retrieve academic and campus information.",
    tech: ["Python", "Vector Embeddings", "Google Gemini API"],
    github: "https://github.com/VookaKavyaSuma/Campus-AI-Hub"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Selected Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Enterprise hackathon builds, production web applications, and generative AI platforms.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass-panel">
              <div className="project-header">
                <span className={`project-badge ${project.badgeType}`}>
                  {project.badgeType === 'featured' && <Sparkles size={12} />}
                  {project.badge}
                </span>
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>

              <div className="project-footer">
                <div className="project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <Github size={15} /> GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                  {!project.github && !project.demo && (
                    <span className="project-note-badge">
                      JPMC Code for Good 2026 Project
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
