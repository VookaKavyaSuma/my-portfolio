import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Award, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import './Hero.css';

const slowSmoothEase = [0.16, 1, 0.3, 1];

const Hero = () => {
  return (
    <section className="hero overflow-x-hidden">
      <div className="container hero-container">
        {/* Left Column: Heading, Bio & Buttons (Slide from left) */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 1.25, ease: slowSmoothEase }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.0, ease: slowSmoothEase }}
          >
            <span className="pulse-dot"></span>
            <span>Incoming SEP Intern @ JPMorgan Chase & Co.</span>
          </motion.div>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.2, delay: 0.1, ease: slowSmoothEase }}
          >
            Vooka Kavya Suma
          </motion.h1>

          <motion.h2
            className="hero-title"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.25, delay: 0.18, ease: slowSmoothEase }}
          >
            <span className="gradient-text">Full-Stack & AI Developer</span>
            <span className="hero-title-sub"> · CSE Undergrad @ Anurag University</span>
          </motion.h2>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.3, delay: 0.26, ease: slowSmoothEase }}
          >
            Third-year B.Tech CSE student (CGPA: 9.58) focused on engineering scalable full-stack applications and practical AI systems using Java Spring Boot, MERN stack, and Generative AI workflows. Selected among the top 150 of 35,000+ applicants nationwide for JPMorgan Chase Code for Good 2026.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.35, delay: 0.34, ease: slowSmoothEase }}
          >
            <motion.a
              href="#projects"
              className="btn btn-primary"
              whileHover={{ scale: 1.03, y: -2, transition: { duration: 0.3, ease: slowSmoothEase } }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Projects <ArrowRight size={17} />
            </motion.a>
            <motion.a
              href="/vooka-kavya-suma-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              whileHover={{ scale: 1.03, y: -2, transition: { duration: 0.3, ease: slowSmoothEase } }}
              whileTap={{ scale: 0.98 }}
            >
              <Download size={17} /> Download Resume
            </motion.a>
            <motion.a
              href="#contact"
              className="btn btn-outline"
              whileHover={{ scale: 1.03, y: -2, transition: { duration: 0.3, ease: slowSmoothEase } }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail size={17} /> Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Column: Developer Profile JSON Card (Slide from right) */}
        <motion.div
          className="hero-card-wrapper"
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 1.3, delay: 0.1, ease: slowSmoothEase }}
        >
          <motion.div
            className="hero-summary-card glass-panel"
            whileHover={{ y: -6, scale: 1.01, transition: { duration: 0.4, ease: slowSmoothEase } }}
          >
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
              <motion.div
                className="metric-chip"
                whileHover={{ scale: 1.06, y: -2, transition: { duration: 0.25, ease: slowSmoothEase } }}
              >
                <span className="metric-num gradient-text">9.58</span>
                <span className="metric-lbl">CGPA</span>
              </motion.div>
              <motion.div
                className="metric-chip"
                whileHover={{ scale: 1.06, y: -2, transition: { duration: 0.25, ease: slowSmoothEase } }}
              >
                <span className="metric-num gradient-text">Top 150</span>
                <span className="metric-lbl">CFG '26</span>
              </motion.div>
              <motion.div
                className="metric-chip"
                whileHover={{ scale: 1.06, y: -2, transition: { duration: 0.25, ease: slowSmoothEase } }}
              >
                <span className="metric-num gradient-text">Top 5%</span>
                <span className="metric-lbl">NPTEL</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
