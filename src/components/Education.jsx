import { FaGraduationCap as GraduationCap } from 'react-icons/fa';
import { FiAward as Award } from 'react-icons/fi';
import './Education.css';

const education = [
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "Anurag University, Hyderabad",
    duration: "2024 - 2028",
    score: "CGPA: 9.58/10"
  },
  {
    degree: "Intermediate Education",
    institution: "Trividyaa Junior College, Hyderabad",
    duration: "2022 - 2024",
    score: "Percentage: 97.6%"
  },
  {
    degree: "SSC, Class X",
    institution: "Sri Vidya Bharathi Model High School",
    duration: "2021 - 2022",
    score: "CGPA: 10/10"
  }
];

const achievements = [
  (
    <>
      <strong>JPMorgan Chase & Co. – Code for Good 2026:</strong> Selected among the top 150 participants from 35,000+ applicants nationwide.
    </>
  ),
  (
    <>
      <strong>JPMorgan Chase & Co. – Software Engineering Virtual Experience (Forage, 2026):</strong> Completed hands-on modules on Spring Boot REST controllers and Kafka transaction processing.
    </>
  ),
  (
    <>
      <strong>NPTEL – Programming in Java:</strong> Elite + Gold Certification (2025).
    </>
  ),
  (
    <>
      <strong>NPTEL – Fundamental Algorithms: Design and Analysis:</strong> Top 5% of candidates nationwide (2026).
    </>
  ),
  (
    <>
      <strong>Vice President, APJ Abdul Kalam Hackers Academy:</strong> Anurag University CSE coding club, leading technical workshops and peer learning initiatives.
    </>
  ),
  (
    <>
      <strong>Spark Ideathon:</strong> Secured 3rd place in team innovation challenge.
    </>
  ),
  (
    <>
      <strong>MongoDB University:</strong> Getting Started with MongoDB Atlas (2026).
    </>
  )
];

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="education-grid">
          <div>
            <h2 className="section-title align-left reveal">Education</h2>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className={`timeline-item reveal delay-${(index % 3) + 1}`}>
                  <div className="timeline-icon">
                    <GraduationCap size={20} />
                  </div>
                  <div className="timeline-content glass-panel">
                    <h3 className="degree">{edu.degree}</h3>
                    <h4 className="institution">{edu.institution}</h4>
                    <div className="timeline-meta">
                      <span className="duration">{edu.duration}</span>
                      <span className="score gradient-text">{edu.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="section-title align-left reveal">Achievements & Certifications</h2>
            <div className="achievements-list glass-panel reveal delay-2">
              {achievements.map((item, index) => (
                <div key={index} className="achievement-item">
                  <Award className="achievement-icon" size={20} />
                  <p>{item}</p>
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
