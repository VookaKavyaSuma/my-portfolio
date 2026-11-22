import { Award, BookOpen, Star, TrendingUp } from 'lucide-react';
import './About.css';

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
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Background & Experience</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Dedicated to engineering robust software solutions, scalable backends, and practical AI applications.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-main-card glass-panel">
            <h3 className="about-heading">Engineering Mindset & Academic Excellence</h3>
            <p className="about-paragraph">
              I am a third-year B.Tech CSE student at <strong>Anurag University</strong> (Class of 2028 | CGPA: 9.58) and an <strong>Incoming Software Engineer Program (SEP) Intern at JPMorgan Chase & Co. (2027 Cohort)</strong>. I was selected among the <strong>top 150 out of 35,000+ applicants</strong> nationwide for <strong>JPMorgan Chase & Co.'s Code for Good 2026</strong> hackathon.
            </p>
            <p className="about-paragraph">
              My core technical focus spans scalable full-stack applications (MERN stack, Java Spring Boot) and practical AI systems (LLMs, Vision APIs, Agentic AI workflows). Alongside core development, I serve as Vice President of the <strong>APJ Abdul Kalam Hackers Academy</strong> (Anurag University CSE coding club), where I lead technical workshops, hackathon mentoring, and collaborative coding initiatives.
            </p>

            <div className="about-pill-tags">
              <span className="about-pill">JPMorgan Chase 2027 SEP</span>
              <span className="about-pill">Code for Good 2026</span>
              <span className="about-pill">Spring Boot & MERN</span>
              <span className="about-pill">Gemini & Agentic AI</span>
              <span className="about-pill">Hackers Academy VP</span>
            </div>
          </div>

          <div className="kpi-grid">
            {kpis.map((kpi, index) => (
              <div key={index} className="kpi-card glass-panel">
                <div className="kpi-icon-wrap">{kpi.icon}</div>
                <div className="kpi-value gradient-text">{kpi.metric}</div>
                <div className="kpi-label">{kpi.label}</div>
                <div className="kpi-subtext">{kpi.subtext}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
