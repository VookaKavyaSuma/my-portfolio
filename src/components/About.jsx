import './About.css';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title reveal">About Me</h2>

        <div className="about-content">
          <div className="about-text glass-panel reveal delay-1">
            <p>
              Third-year B.Tech CSE student at <strong>Anurag University</strong> (Class of 2028 | CGPA: 9.58) and <strong>Incoming Software Engineer Program (SEP) Intern at JPMorgan Chase & Co. (2027 Cohort)</strong>. Selected among the <strong>top 150 out of 35,000+ applicants</strong> nationwide for <strong>JPMorgan Chase & Co.'s Code for Good 2026</strong> hackathon.
            </p>
            <p>
              Focused on building scalable full-stack applications (MERN stack, Java Spring Boot) and practical AI systems (LLMs, Vision APIs, Agentic AI workflows). I also serve as Vice President of the <strong>APJ Abdul Kalam Hackers Academy</strong> (Anurag University CSE coding club).
            </p>
            <div className="stats-container">
              <div className="stat-item">
                <h3 className="gradient-text">9.58</h3>
                <p>CGPA</p>
              </div>
              <div className="stat-item">
                <h3 className="gradient-text">Top 150</h3>
                <p>JPMC Code for Good (35K+)</p>
              </div>
              <div className="stat-item">
                <h3 className="gradient-text">Top 5%</h3>
                <p>NPTEL Algorithms</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
