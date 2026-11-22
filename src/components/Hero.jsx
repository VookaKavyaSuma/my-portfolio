import { ArrowRight, Download, Mail, Award, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content animate-fade-in">
          <div className="hero-badge">
            <span className="pulse-dot"></span>
            <span>Incoming SEP Intern @ JPMorgan Chase & Co.</span>
          </div>

          <h1 className="hero-name">Vooka Kavya Suma</h1>

          <h2 className="hero-title">
            <span className="gradient-text">Full-Stack & AI Developer</span>
            <span className="hero-title-sub"> · CSE Undergrad @ Anurag University</span>
          </h2>

          <p className="hero-description">
            Third-year B.Tech CSE student (CGPA: 9.58) focused on engineering scalable full-stack applications and practical AI systems using Java Spring Boot, MERN stack, and Generative AI workflows. Selected among the top 150 of 35,000+ applicants nationwide for JPMorgan Chase Code for Good 2026.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Explore Projects <ArrowRight size={17} />
            </a>
            <a href="/vooka-kavya-suma-resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <Download size={17} /> Download Resume
            </a>
            <a href="#contact" className="btn btn-outline">
              <Mail size={17} /> Contact Me
            </a>
          </div>
        </div>

        <div className="hero-card-wrapper animate-fade-in">
          <div className="hero-summary-card glass-panel">
            <div className="card-top-bar">
              <span className="terminal-dot red"></span>
              <span className="terminal-dot yellow"></span>
              <span className="terminal-dot green"></span>
              <span className="card-top-title">developer_profile.json</span>
            </div>

            <div className="profile-highlights">
              <div className="profile-item">
                <div className="profile-icon-box">
                  <Briefcase size={16} />
                </div>
                <div>
                  <span className="profile-label">Next Milestone</span>
                  <p className="profile-value highlight">Incoming SEP Intern @ JPMorgan Chase & Co.</p>
                </div>
              </div>

              <div className="profile-item">
                <div className="profile-icon-box">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <span className="profile-label">Academics</span>
                  <p className="profile-value">B.Tech CSE · Anurag University (Class of 2028)</p>
                </div>
              </div>

              <div className="profile-item">
                <div className="profile-icon-box">
                  <Award size={16} />
                </div>
                <div>
                  <span className="profile-label">Academic Merit & Hackathons</span>
                  <p className="profile-value">CGPA: 9.58/10 · Top 150 Nationwide (CFG 2026)</p>
                </div>
              </div>

              <div className="profile-item">
                <div className="profile-icon-box">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="profile-label">Location & Status</span>
                  <p className="profile-value">Hyderabad, India · Active Developer</p>
                </div>
              </div>
            </div>

            <div className="card-footer-metrics">
              <div className="metric-chip">
                <span className="metric-num gradient-text">9.58</span>
                <span className="metric-lbl">CGPA</span>
              </div>
              <div className="metric-chip">
                <span className="metric-num gradient-text">Top 150</span>
                <span className="metric-lbl">CFG '26</span>
              </div>
              <div className="metric-chip">
                <span className="metric-num gradient-text">Top 5%</span>
                <span className="metric-lbl">NPTEL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
