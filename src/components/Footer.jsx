import { FiGithub as Github, FiLinkedin as Linkedin, FiMail as Mail, FiArrowUp as ArrowUp } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="footer">
      <div className="container">
        {/* Contact CTA Card */}
        <div className="footer-cta-card glass-panel">
          <div className="cta-content">
            <span className="section-badge">Get In Touch</span>
            <h3 className="cta-title">Open to Opportunities & Technical Collaborations</h3>
            <p className="cta-desc">
              Whether you'd like to discuss full-stack engineering, AI architectures, or future opportunities, feel free to reach out.
            </p>
          </div>
          <div className="cta-actions">
            <a href="mailto:vookakavyasuma4@gmail.com" className="btn btn-primary">
              <Mail size={16} /> Send Email
            </a>
            <a
              href="https://www.linkedin.com/in/kavyasumavooka"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <Linkedin size={16} /> Connect on LinkedIn
            </a>
          </div>
        </div>

        {/* Footer Main */}
        <div className="footer-main">
          <div className="footer-brand">
            <h3 className="footer-logo gradient-text">Vooka Kavya Suma</h3>
            <p className="footer-role">
              Incoming SEP Intern @ JPMorgan Chase & Co. · Full-Stack & AI Developer
            </p>
            <p className="footer-location">Hyderabad, Telangana, India</p>
          </div>

          <div className="footer-nav-col">
            <h4 className="footer-col-heading">Navigation</h4>
            <div className="footer-links-list">
              <a href="#about">About Me</a>
              <a href="#skills">Skills & Stack</a>
              <a href="#projects">Featured Projects</a>
              <a href="#education">Education & Honors</a>
            </div>
          </div>

          <div className="footer-social-col">
            <h4 className="footer-col-heading">Social & Profiles</h4>
            <div className="footer-social-links">
              <a
                href="https://github.com/VookaKavyaSuma"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="GitHub"
              >
                <Github size={18} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/kavyasumavooka"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:vookakavyasuma4@gmail.com"
                className="social-btn"
                aria-label="Email"
              >
                <Mail size={18} />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Vooka Kavya Suma. All rights reserved.</p>
          <button onClick={scrollToTop} className="scroll-top-btn" aria-label="Scroll to top">
            Back to Top <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
