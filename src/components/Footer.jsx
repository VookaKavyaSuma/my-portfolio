import { motion } from 'framer-motion';
import { FiGithub as Github, FiLinkedin as Linkedin, FiMail as Mail, FiArrowUp as ArrowUp } from 'react-icons/fi';
import './Footer.css';

const slowSmoothEase = [0.16, 1, 0.3, 1];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="footer overflow-x-hidden">
      <div className="container">
        {/* Contact CTA Card */}
        <motion.div
          className="footer-cta-card glass-panel"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 1.25, ease: slowSmoothEase }}
        >
          <div className="cta-content">
            <motion.span
              className="section-badge"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 1.0, ease: slowSmoothEase }}
            >
              Get In Touch
            </motion.span>
            <motion.h3
              className="cta-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 1.15, delay: 0.1, ease: slowSmoothEase }}
            >
              Open to Opportunities & Technical Collaborations
            </motion.h3>
            <motion.p
              className="cta-desc"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 1.25, delay: 0.18, ease: slowSmoothEase }}
            >
              Whether you'd like to discuss full-stack engineering, AI architectures, or future opportunities, feel free to reach out.
            </motion.p>
          </div>
          <div className="cta-actions">
            <motion.a
              href="mailto:vookakavyasuma4@gmail.com"
              className="btn btn-primary"
              whileHover={{ scale: 1.03, y: -2, transition: { duration: 0.3, ease: slowSmoothEase } }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail size={16} /> Send Email
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/kavyasumavooka"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              whileHover={{ scale: 1.03, y: -2, transition: { duration: 0.3, ease: slowSmoothEase } }}
              whileTap={{ scale: 0.98 }}
            >
              <Linkedin size={16} /> Connect on LinkedIn
            </motion.a>
          </div>
        </motion.div>

        {/* Footer Main */}
        <motion.div
          className="footer-main"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 1.2, delay: 0.1, ease: slowSmoothEase }}
        >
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
              <motion.a
                href="https://github.com/VookaKavyaSuma"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="GitHub"
                whileHover={{ scale: 1.05, y: -2, transition: { duration: 0.25, ease: slowSmoothEase } }}
              >
                <Github size={18} />
                <span>GitHub</span>
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/kavyasumavooka"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="LinkedIn"
                whileHover={{ scale: 1.05, y: -2, transition: { duration: 0.25, ease: slowSmoothEase } }}
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </motion.a>
              <motion.a
                href="mailto:vookakavyasuma4@gmail.com"
                className="social-btn"
                aria-label="Email"
                whileHover={{ scale: 1.05, y: -2, transition: { duration: 0.25, ease: slowSmoothEase } }}
              >
                <Mail size={18} />
                <span>Email</span>
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Footer Bottom */}
        <motion.div
          className="footer-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 1.0, ease: slowSmoothEase }}
        >
          <p>© {new Date().getFullYear()} Vooka Kavya Suma. All rights reserved.</p>
          <motion.button
            onClick={scrollToTop}
            className="scroll-top-btn"
            aria-label="Scroll to top"
            whileHover={{ scale: 1.04, y: -2, transition: { duration: 0.25, ease: slowSmoothEase } }}
            whileTap={{ scale: 0.98 }}
          >
            Back to Top <ArrowUp size={15} />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
