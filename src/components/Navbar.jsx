import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMenu as Menu, FiX as X, FiGithub as Github, FiLinkedin as Linkedin, FiMail as Mail, FiFileText as FileText } from 'react-icons/fi';
import './Navbar.css';

const slowSmoothEase = [0.16, 1, 0.3, 1];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav
      className={`navbar ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.0, ease: slowSmoothEase }}
    >
      <div className="container nav-container">
        <a href="#" className="logo">
          <span className="logo-text">Kavya Suma</span>
          <span className="logo-badge">SEP '27</span>
        </a>

        <div className="nav-links">
          {navLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="nav-link"
              whileHover={{ y: -2, transition: { duration: 0.2, ease: slowSmoothEase } }}
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        <div className="nav-actions">
          <motion.a
            href="/vooka-kavya-suma-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm resume-nav-btn"
            whileHover={{ scale: 1.03, y: -2, transition: { duration: 0.25, ease: slowSmoothEase } }}
            whileTap={{ scale: 0.98 }}
          >
            <FileText size={15} /> Resume
          </motion.a>

          <div className="social-links">
            <motion.a
              href="https://github.com/VookaKavyaSuma"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              whileHover={{ scale: 1.15, y: -2, transition: { duration: 0.2, ease: slowSmoothEase } }}
            >
              <Github size={18} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/kavyasumavooka"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              whileHover={{ scale: 1.15, y: -2, transition: { duration: 0.2, ease: slowSmoothEase } }}
            >
              <Linkedin size={18} />
            </motion.a>
            <motion.a
              href="mailto:vookakavyasuma4@gmail.com"
              aria-label="Email"
              whileHover={{ scale: 1.15, y: -2, transition: { duration: 0.2, ease: slowSmoothEase } }}
            >
              <Mail size={18} />
            </motion.a>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          className="mobile-menu glass-panel"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3, ease: slowSmoothEase }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="mobile-nav-link"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="mobile-menu-actions">
            <a
              href="/vooka-kavya-suma-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FileText size={15} /> Download Resume
            </a>
            <div className="mobile-socials">
              <a href="https://github.com/VookaKavyaSuma" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="https://www.linkedin.com/in/kavyasumavooka" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="mailto:vookakavyasuma4@gmail.com" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
