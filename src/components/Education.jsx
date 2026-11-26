import { motion } from 'framer-motion';
import { FaGraduationCap as GraduationCap } from 'react-icons/fa';
import { FiAward as Award, FiCheckCircle as CheckCircle } from 'react-icons/fi';
import './Education.css';

const slowSmoothEase = [0.16, 1, 0.3, 1];

const education = [
  {
    degree: "Bachelor of Technology in Computer Science & Engineering",
    institution: "Anurag University, Hyderabad",
    duration: "2024 - 2028",
    score: "CGPA: 9.58 / 10",
    highlight: "Class of 2028 · Top Percentile"
  },
  {
    degree: "Intermediate Education (MPC)",
    institution: "Trividyaa Junior College, Hyderabad",
    duration: "2022 - 2024",
    score: "Percentage: 97.6%",
    highlight: "Telangana State Board"
  },
  {
    degree: "Secondary School Certificate (Class X)",
    institution: "Sri Vidya Bharathi Model High School",
    duration: "2021 - 2022",
    score: "CGPA: 10 / 10",
    highlight: "Perfect GPA"
  }
];

const achievements = [
  {
    title: "JPMorgan Chase & Co. – Code for Good 2026",
    badge: "Top 150 Nationwide",
    detail: "Selected among the top 150 participants from 35,000+ applicants nationwide. Built 'OM — Our Mentor' for Barabari Collective NGO."
  },
  {
    title: "JPMorgan Chase & Co. – Software Engineering Virtual Experience",
    badge: "Forage 2026",
    detail: "Completed hands-on engineering modules on Spring Boot REST controllers, Kafka transaction processing, and system architecture."
  },
  {
    title: "NPTEL – Programming in Java",
    badge: "Elite + Gold",
    detail: "Earned Elite + Gold certification demonstrating mastery in Java, OOP principles, collections framework, and multi-threading (2025)."
  },
  {
    title: "NPTEL – Fundamental Algorithms: Design and Analysis",
    badge: "Top 5% Nationwide",
    detail: "Ranked among top 5% of candidates across India in algorithm design, complexity analysis, dynamic programming, and graph algorithms (2026)."
  },
  {
    title: "APJ Abdul Kalam Hackers Academy",
    badge: "Vice President",
    detail: "Leading technical workshops, hackathon mentoring sessions, and peer learning initiatives for Anurag University CSE students."
  },
  {
    title: "Spark Ideathon",
    badge: "3rd Place",
    detail: "Secured 3rd place in college-wide innovation and problem-solving ideathon."
  },
  {
    title: "MongoDB University",
    badge: "Atlas Certified",
    detail: "Completed Getting Started with MongoDB Atlas certification (2026)."
  }
];

const Education = () => {
  return (
    <section id="education" className="section overflow-x-hidden">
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
            Credentials & Academics
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.15, delay: 0.1, ease: slowSmoothEase }}
          >
            Education & Achievements
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.25, delay: 0.2, ease: slowSmoothEase }}
          >
            Academic foundation, prestigious corporate hackathons, and certified milestones.
          </motion.p>
        </motion.div>

        <div className="education-grid">
          {/* Education Column (Slide in from Left) */}
          <motion.div
            className="edu-column"
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.25, ease: slowSmoothEase }}
          >
            <h3 className="column-title">
              <GraduationCap className="title-icon" size={22} />
              Education Journey
            </h3>

            <div className="timeline">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  className="timeline-item"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 1.0, delay: index * 0.12, ease: slowSmoothEase }}
                >
                  <div className="timeline-marker">
                    <span className="marker-dot"></span>
                  </div>

                  <motion.div
                    className="timeline-card glass-panel"
                    whileHover={{ y: -5, scale: 1.015, transition: { duration: 0.35, ease: slowSmoothEase } }}
                  >
                    <div className="card-meta-row">
                      <span className="edu-duration">{edu.duration}</span>
                      <span className="edu-score-badge">{edu.score}</span>
                    </div>
                    <h4 className="edu-degree">{edu.degree}</h4>
                    <p className="edu-institution">{edu.institution}</p>
                    <span className="edu-highlight">{edu.highlight}</span>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements Column (Slide in from Right) */}
          <motion.div
            className="achieve-column"
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.25, delay: 0.1, ease: slowSmoothEase }}
          >
            <h3 className="column-title">
              <Award className="title-icon" size={22} />
              Honors & Certifications
            </h3>

            <div className="achievements-container glass-panel">
              {achievements.map((item, index) => (
                <motion.div
                  key={index}
                  className="achievement-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ duration: 1.0, delay: index * 0.08, ease: slowSmoothEase }}
                  whileHover={{ x: 5, transition: { duration: 0.25, ease: slowSmoothEase } }}
                >
                  <div className="achievement-icon-box">
                    <CheckCircle size={16} />
                  </div>
                  <div className="achievement-content">
                    <div className="achievement-title-row">
                      <h4 className="achievement-title">{item.title}</h4>
                      <span className="achievement-badge">{item.badge}</span>
                    </div>
                    <p className="achievement-detail">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
