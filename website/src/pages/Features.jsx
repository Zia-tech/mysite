import React from "react";
import "./Features.css";

function Features() {
  return (
    <section className="our-work">
      <h2 className="text-center">Our Work</h2>
      <div className="work-grid">
        {/* Work 1 */}
        <div className="work-card">
          <img src="/hr office.jpg" alt="HR Consulting" />
          <h4>HR Consulting</h4>
          <p>
            Employees who approach their position. We build social diagrams and
            test employees to determine their best qualities and development trends.
          </p>
          <button className="btn">Read More</button>
        </div>

        {/* Work 2 */}
        <div className="work-card">
          <img src="/hiring.jpg" alt="Hiring" />
          <h4>Hiring</h4>
          <p>
            Employees directly affect performance. We carry out the selection of
            employees for specific tasks, take initial interviews and sort CVs.
          </p>
          <button className="btn">Read More</button>
        </div>

        {/* Work 3 */}
        <div className="work-card">
          <img src="/employment testing.jpg" alt="Employment Testing" />
          <h4>Employment Testing</h4>
          <p>
            Best feedback that is objective. Our psychologists are qualified to
            conduct a wide range of different tests to examine cognitive and soft skills.
          </p>
          <button className="btn">Read More</button>
        </div>
      </div>
    </section>
  );
}

export default Features;
