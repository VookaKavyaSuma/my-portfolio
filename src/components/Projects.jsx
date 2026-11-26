import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub as Github, FiExternalLink as ExternalLink, FiX as X, FiArrowUpRight as ArrowUpRight } from 'react-icons/fi';
import { Sparkles, Shield, Truck, ShoppingCart, HeartPulse, Briefcase, GraduationCap } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    id: "om-our-mentor",
    title: "OM — Our Mentor",
    badge: "JPMorgan Chase Hackathon 2026",
    badgeType: "featured",
    icon: <Sparkles size={22} />,
    subtitle: "AI-Guided Digital Mentorship Platform",
    gradient: "linear-gradient(135deg, rgba(79, 70, 229, 0.42) 0%, rgba(124, 58, 237, 0.24) 50%, rgba(15, 23, 42, 0.95) 100%)",
    accentColor: "#818cf8",
    description: "An AI-guided digital mentorship platform built for the Barabari Collective NGO during JPMorgan Chase's Code for Good 2026 hackathon, enabling structured mentor-mentee collaboration, automated guidance via Gemini, and smart escalation workflows.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Google Gemini API", "JWT", "Tailwind CSS"],
    note: "Built for the Barabari Collective NGO during JPMorgan Chase Code for Good 2026 Hackathon"
  },
  {
    id: "dosebuddy",
    title: "DoseBuddy",
    badge: "Healthcare & AI System",
    badgeType: "success",
    icon: <HeartPulse size={22} />,
    subtitle: "AI Medication Adherence & Reminders",
    gradient: "linear-gradient(135deg, rgba(2, 132, 199, 0.38) 0%, rgba(56, 189, 248, 0.22) 50%, rgba(15, 23, 42, 0.95) 100%)",
    accentColor: "#38bdf8",
    description: "A full-stack AI medication adherence and prescription reminder application with secure JWT authentication and AI-powered prescription assistance converting prescription photos into schedule reminders.",
    tech: ["Java Spring Boot", "React (Vite)", "TiDB", "JWT", "Google Gemini API"],
    github: "https://github.com/VookaKavyaSuma/DoseBuddy",
    demo: "https://dose-buddy-frontend.vercel.app"
  },
  {
    id: "smart-kirana",
    title: "Smart Kirana — Store Management System",
    badge: "PWA & Full-Stack System",
    badgeType: "primary",
    icon: <ShoppingCart size={22} />,
    subtitle: "Automated Bill OCR & Store Management",
    gradient: "linear-gradient(135deg, rgba(13, 148, 136, 0.38) 0%, rgba(20, 184, 166, 0.22) 50%, rgba(15, 23, 42, 0.95) 100%)",
    accentColor: "#2dd4bf",
    description: "A retail store management Progressive Web App (PWA) featuring automated wholesale bill OCR extraction using the Gemini Vision API and fast inventory lookup with PostgreSQL pg_trgm fuzzy search.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Google Gemini Vision API", "PWA"],
    github: "https://github.com/VookaKavyaSuma/Smart-Kirana-General-Store-Management-"
  },
  {
    id: "criminal-network-analysis",
    title: "AI-Powered Criminal Network Analysis System",
    badge: "Smart India Hackathon 2026",
    badgeType: "featured",
    icon: <Shield size={22} />,
    subtitle: "Neo4j Knowledge Graph & NLP Intelligence",
    gradient: "linear-gradient(135deg, rgba(5, 150, 105, 0.38) 0%, rgba(6, 182, 212, 0.22) 50%, rgba(15, 23, 42, 0.95) 100%)",
    accentColor: "#34d399",
    description: "An AI intelligence platform for law enforcement analysts that ingests multimodal crime data, extracts entities via NLP (spaCy & Llama 3.3 via Groq), constructs a Neo4j knowledge graph with graph analytics (centrality, community detection, link prediction), and delivers an interactive Cytoscape.js dashboard secured with RBAC and a SHA-256 hash-chained audit trail.",
    tech: ["Python", "FastAPI", "Neo4j", "PostgreSQL", "MongoDB", "React", "Cytoscape.js", "spaCy", "Groq API", "SHA-256 Chain"],
    github: "https://github.com/VookaKavyaSuma/AI-Criminal-Network-Analysis-System",
    note: "Developed for Smart India Hackathon 2026 under the Blockchain & Cybersecurity theme"
  },
  {
    id: "transitops",
    title: "TransitOps — Smart Transport Operations Platform",
    badge: "Enterprise Fleet & Operations",
    badgeType: "primary",
    icon: <Truck size={22} />,
    subtitle: "Intelligent Dispatch & Financial Analytics",
    gradient: "linear-gradient(135deg, rgba(37, 99, 235, 0.38) 0%, rgba(30, 64, 175, 0.22) 50%, rgba(15, 23, 42, 0.95) 100%)",
    accentColor: "#60a5fa",
    description: "An enterprise-grade fleet management, conflict-free trip dispatching, maintenance automation, and financial analytics platform with atomic status lifecycles, cargo weight validation, automated shop lockouts, and role-based access control.",
    tech: ["Java 21", "Spring Boot 3", "Spring Security 6", "React 18", "MySQL 8", "Hibernate JPA", "JWT", "RESTful APIs"],
    github: "https://github.com/CodifyWithShravan/TransitOps-Smart-Transport-Operations-Platform",
    note: "Enterprise-grade Spring Boot 3 & React 18 operational platform"
  },
  {
    id: "intern-track",
    title: "Internship Success Portal",
    badge: "MERN Application Tracking",
    badgeType: "primary",
    icon: <Briefcase size={22} />,
    subtitle: "Modular Tracker & Job Analysis",
    gradient: "linear-gradient(135deg, rgba(147, 51, 234, 0.38) 0%, rgba(168, 85, 247, 0.22) 50%, rgba(15, 23, 42, 0.95) 100%)",
    accentColor: "#c084fc",
    description: "A full-stack MERN application for tracking internship applications and analyzing job descriptions, built with a modular architecture, JWT authentication, and AI-ready description analysis.",
    tech: ["MongoDB", "Express.js", "React 18", "Node.js", "Tailwind CSS", "JWT", "RESTful APIs"],
    github: "https://github.com/VookaKavyaSuma/intern-track",
    demo: "https://intern-track-frontend.vercel.app/"
  },
  {
    id: "campus-ai-hub",
    title: "Campus AI Hub",
    badge: "Generative AI Assistant",
    badgeType: "accent",
    icon: <GraduationCap size={22} />,
    subtitle: "Vector Embeddings Campus Assistant",
    gradient: "linear-gradient(135deg, rgba(225, 29, 72, 0.32) 0%, rgba(190, 24, 93, 0.22) 50%, rgba(15, 23, 42, 0.95) 100%)",
    accentColor: "#f43f5e",
    description: "An AI-powered campus assistant leveraging vector embeddings and Generative AI to help students quickly retrieve academic schedules, course materials, and campus information.",
    tech: ["Python", "Vector Embeddings", "Google Gemini API", "React", "FastAPI"],
    github: "https://github.com/VookaKavyaSuma/Campus-AI-Hub"
  }
];

const slowSmoothEase = [0.16, 1, 0.3, 1];

const ProjectCard = ({ project, direction = "left", onClick }) => {
  const isLeft = direction === "left";
  return (
    <motion.div
      className={`project-compact-card glass-panel ${isLeft ? 'card-outer-left' : 'card-outer-right'}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View details for ${project.title}`}
      initial={{ opacity: 0, x: isLeft ? -70 : 70 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{
        duration: 1.15,
        ease: slowSmoothEase
      }}
      whileHover={{
        y: -6,
        scale: 1.02,
        transition: { duration: 0.35, ease: slowSmoothEase }
      }}
    >
      {/* 1. Card Image / Stylized Visual Banner */}
      <div className="card-banner-compact" style={{ background: project.gradient }}>
        <div className="banner-mesh-overlay"></div>
        <div className="banner-watermark-icon" style={{ color: project.accentColor }}>
          {project.icon}
        </div>
        <div className="banner-content">
          <span className={`banner-badge ${project.badgeType}`}>
            {project.badgeType === 'featured' && <Sparkles size={11} />}
            {project.badge}
          </span>
          <div className="banner-title-preview">{project.title}</div>
          <p className="banner-subtitle-preview">{project.subtitle}</p>
        </div>
      </div>

      {/* 2. Project Name & Minimal Open Prompt */}
      <div className="card-name-row">
        <h3 className="card-project-title">{project.title}</h3>
        <span className="card-open-pill">
          Explore <ArrowUpRight size={14} />
        </span>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  // Esc key and body scroll lock
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };

    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  // Split into left and right columns for staggered zig-zag layout
  const leftColumnProjects = projects.filter((_, idx) => idx % 2 === 0);
  const rightColumnProjects = projects.filter((_, idx) => idx % 2 !== 0);

  return (
    <section id="projects" className="section projects-section overflow-x-hidden">
      <div className="container">
        {/* Section Header with Smooth & Slow Slide Animations */}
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
            Selected Work
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.15, delay: 0.1, ease: slowSmoothEase }}
          >
            Featured Projects
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.25, delay: 0.2, ease: slowSmoothEase }}
          >
            Enterprise hackathon builds, production web applications, and generative AI platforms. Click any card to view architecture, full stack, and repository links.
          </motion.p>
        </motion.div>

        {/* 1. Staggered Two-Column Zig-Zag Grid (Desktop) */}
        <div className="staggered-desktop-grid">
          <div className="staggered-col left-col">
            {leftColumnProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                direction="left"
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>

          <div className="staggered-col right-col">
            {rightColumnProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                direction="right"
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </div>

        {/* Mobile Viewport: Cleanly Stacked Single Column */}
        <div className="staggered-mobile-stack">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              direction={idx % 2 === 0 ? "left" : "right"}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* 4. Bottom Call-to-Action (More Projects) */}
        <motion.div
          className="more-projects-cta"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 1.2, ease: slowSmoothEase }}
        >
          <motion.a
            href="https://github.com/VookaKavyaSuma?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="more-projects-btn"
            whileHover={{
              scale: 1.03,
              y: -3,
              transition: { duration: 0.35, ease: slowSmoothEase }
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Click here for more projects</span>
            <motion.span
              className="animated-arrow"
              animate={{ x: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>

      {/* 3. Smooth Click-to-Expand Detail Modal (Pop-Up with AnimatePresence) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedProject(null);
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: slowSmoothEase }}
          >
            <motion.div
              className="modal-dialog glass-panel"
              initial={{ opacity: 0, scale: 0.92, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.4, ease: slowSmoothEase }}
            >
              {/* Modal Header Bar */}
              <div className="modal-header-bar">
                <div className="modal-badge-row">
                  <span className={`project-badge ${selectedProject.badgeType}`}>
                    {selectedProject.badgeType === 'featured' && <Sparkles size={12} />}
                    {selectedProject.badge}
                  </span>
                </div>
                <button
                  className="modal-close-btn"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project modal"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Banner Preview */}
              <div
                className="modal-banner-graphic"
                style={{ background: selectedProject.gradient }}
              >
                <div className="banner-mesh-overlay"></div>
                <div
                  className="modal-banner-watermark"
                  style={{ color: selectedProject.accentColor }}
                >
                  {selectedProject.icon}
                </div>
                <div className="modal-banner-text">
                  <h3 id="modal-title" className="modal-project-title gradient-text">
                    {selectedProject.title}
                  </h3>
                  <p className="modal-project-subtitle">{selectedProject.subtitle}</p>
                </div>
              </div>

              {/* Modal Body */}
              <div className="modal-body-content">
                {selectedProject.note && (
                  <div className="modal-note-box">
                    <span className="modal-note-tag">Context</span>
                    <p>{selectedProject.note}</p>
                  </div>
                )}

                <div className="modal-section-group">
                  <h4 className="modal-section-title">Overview & Architecture</h4>
                  <p className="modal-description">{selectedProject.description}</p>
                </div>

                <div className="modal-section-group">
                  <h4 className="modal-section-title">Tech Stack & Tools</h4>
                  <div className="modal-tech-pills">
                    {selectedProject.tech.map((item, idx) => (
                      <span key={idx} className="modal-tech-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer Links */}
              <div className="modal-footer-bar">
                <div className="modal-action-links">
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm modal-link-btn"
                    >
                      <Github size={16} /> View on GitHub
                    </a>
                  )}
                  {selectedProject.demo && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm modal-link-btn"
                    >
                      <ExternalLink size={16} /> Open Live Demo
                    </a>
                  )}
                  {!selectedProject.github && !selectedProject.demo && (
                    <span className="modal-internal-tag">
                      JPMorgan Chase Code for Good 2026 Project
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
