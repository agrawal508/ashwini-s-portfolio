import React from "react";
import "./../styles/experience.css";

const Experience = () => {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <div className="experience-header">
          <h2>Experience & Education</h2>
          <div className="underline"></div>
        </div>

        {/* ITEM 1 */}
        <div className="experience-item">
          <div className="experience-date">
            OCT '24 - DEC '24
          </div>

          <div className="experience-content">
            <h3>AI Trainer</h3>
            <h4>Outlier AI</h4>
            <p>
              Trained AI models across multiple domains, improving response accuracy by 20%.
              Reviewed and evaluated 1,000+ AI outputs while maintaining a 95%+ quality benchmark.
              Debugged and optimized model responses, boosting correctness and efficiency by 30%.
            </p>
          </div>
        </div>

        {/* ITEM 2 */}
        <div className="experience-item">
          <div className="experience-date">
            PRESENT
          </div>

          <div className="experience-content">
            <h3>Lovely Professional University</h3>
            <h4>B.Tech Computer Science & Engineering</h4>
            <p>
              Pursuing B.Tech CSE with a CGPA of 7.52, building depth in algorithms,
              cloud computing, and full-stack development.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
