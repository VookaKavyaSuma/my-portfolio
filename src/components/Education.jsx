import { FaGraduationCap as GraduationCap } from 'react-icons/fa';
import { FiAward as Award, FiCheckCircle as CheckCircle } from 'react-icons/fi';
import './Education.css';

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
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Credentials & Academics</span>
          <h2 className="section-title">Education & Achievements</h2>
          <p className="section-subtitle">
            Academic foundation, prestigious corporate hackathons, and certified milestones.
          </p>
        </div>

        <div className="education-grid">
          {/* Education Column */}
          <div className="edu-column">
            <h3 className="column-title">
              <GraduationCap className="title-icon" size={22} />
              Education Journey
            </h3>

            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker">
                    <span className="marker-dot"></span>
                  </div>

                  <div className="timeline-card glass-panel">
                    <div className="card-meta-row">
                      <span className="edu-duration">{edu.duration}</span>
                      <span className="edu-score-badge">{edu.score}</span>
                    </div>
                    <h4 className="edu-degree">{edu.degree}</h4>
                    <p className="edu-institution">{edu.institution}</p>
                    <span className="edu-highlight">{edu.highlight}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Column */}
          <div className="achieve-column">
            <h3 className="column-title">
              <Award className="title-icon" size={22} />
              Honors & Certifications
            </h3>

            <div className="achievements-container glass-panel">
              {achievements.map((item, index) => (
                <div key={index} className="achievement-card">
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
