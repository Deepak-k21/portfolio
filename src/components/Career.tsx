import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI/ML Developer Intern</h4>
                <h5>CODTECH</h5>
              </div>
              <h3 className="career-year-sm">2022 - 2023</h3>
            </div>
            <p>
              Built AI-based applications and tools, focusing on machine learning
              models and intelligent system integration.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer Intern</h4>
                <h5>Encapsulation IT | Coimbatore, India</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Built and debugged features for Java business applications under
              the guidance of senior engineers.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer Intern</h4>
                <h5>IHUB</h5>
              </div>
              <h3 className="career-year-sm">2023 - 2024</h3>
            </div>
            <p>
              Developing full-stack applications using the MERN stack and
              handling end-to-end debugging and deployment.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Head Of Software</h4>
                <h5>Voltexsolution</h5>
              </div>
              <h3 className="career-year-sm">2025 - NOW</h3>
            </div>
            <p>
              Leading the development of software solutions and managing
              the technical direction of the company.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
