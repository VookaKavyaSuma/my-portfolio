import { motion } from 'framer-motion';
import { Award, BookOpen, Star, TrendingUp } from 'lucide-react';
import './About.css';

const slowSmoothEase = [0.16, 1, 0.3, 1];

const About = () => {
  const kpis = [
    {
      icon: <BookOpen size={20} />,
      metric: "9.58",
      label: "CGPA (Top Tier)",
      subtext: "Anurag University · CSE '28"
    },
    {
      icon: <Award size={20} />,
      metric: "Top 150",
      label: "Nationwide Finalist",
      subtext: "JPMC Code for Good 2026 (35K+)"
    },
    {
      icon: <TrendingUp size={20} />,
      metric: "Top 5%",
      label: "Algorithms Nationwide",
      subtext: "NPTEL Design & Analysis"
    },
    {
      icon: <Star size={20} />,
      metric: "2027",
      label: "Incoming SEP Intern",
      subtext: "JPMorgan Chase & Co."
    }
  ];

  return (
    <section id="about" className="section overflow-x-hidden">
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
            Background & Experience
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.15, delay: 0.1, ease: slowSmoothEase }}
          >
            About Me
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.25, delay: 0.2, ease: slowSmoothEase }}
          >
            Dedicated to engineering robust software solutions, scalable backends, and practical AI applications.
          </motion.p>
        </motion.div>

        <div className="about-grid">
          {/* Main Card (Slide in from Left) */}
          <motion.div
            className="about-main-card glass-panel"
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 1.25, ease: slowSmoothEase }}
            whileHover={{ y: -4, scale: 1.008, transition: { duration: 0.35, ease: slowSmoothEase } }}
          >
            <h3 className="about-heading">Engineering Mindset & Academic Excellence</h3>
            <p className="about-paragraph">
              I am a third-year B.Tech CSE student at <strong>Anurag University</strong> (Class of 2028 | CGPA: 9.58) and an <strong>Incoming Software Engineer Program (SEP) Intern at JPMorgan Chase & Co. (2027 Cohort)</strong>. I was selected among the <strong>top 150 out of 35,000+ applicants</strong> nationwide for <strong>JPMorgan Chase & Co.'s Code for Good 2026</strong> hackathon.
            </p>
            <p className="about-paragraph">
              My core technical focus spans scalable full-stack applications (MERN stack, Java Spring Boot) and practical AI systems (LLMs, Vision APIs, Agentic AI workflows). Alongside core development, I serve as Vice President of the <strong>APJ Abdul Kalam Hackers Academy</strong> (Anurag University CSE coding club), where I lead technical workshops, hackathon mentoring, and collaborative coding initiatives.
            </p>

            <div className="about-pill-tags">
              {["JPMorgan Chase 2027 SEP", "Code for Good 2026", "Spring Boot & MERN", "Gemini & Agentic AI", "Hackers Academy VP"].map((tag, i) => (
                <motion.span
                  key={i}
                  className="about-pill"
                  whileHover={{ scale: 1.06, y: -2, transition: { duration: 0.2, ease: slowSmoothEase } }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* KPI Cards Grid (Slide in from Right) */}
          <motion.div
            className="kpi-grid"
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 1.25, delay: 0.1, ease: slowSmoothEase }}
          >
            {kpis.map((kpi, index) => (
              <motion.div
                key={index}
                className="kpi-card glass-panel"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 1.0, delay: index * 0.08, ease: slowSmoothEase }}
                whileHover={{ y: -6, scale: 1.03, transition: { duration: 0.3, ease: slowSmoothEase } }}
              >
                <div className="kpi-icon-wrap">{kpi.icon}</div>
                <div className="kpi-value gradient-text">{kpi.metric}</div>
                <div className="kpi-label">{kpi.label}</div>
                <div className="kpi-subtext">{kpi.subtext}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
