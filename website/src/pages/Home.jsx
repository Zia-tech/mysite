import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <h1>Company Template</h1>
        <p>We help organizations to hire, satisfy, motivate, and retain their employees.</p>
        <button className="btn">Learn More</button>
      </section>

      {/* Why Choose Us Section */}
      <section className="choose-us">
        <h2>Why Choose Us</h2>
        {/* ... your existing cards ... */}
      </section>

      {/* Features Section with 3 Logos */}
      <section className="features">
        <h2>Our Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <img src="/images/logo1.png" alt="Feature 1" />
            <h4>Fast Development</h4>
            <p>We deliver projects quickly with modern tools.</p>
          </div>
          <div className="feature-card">
            <img src="/images/logo2.png" alt="Feature 2" />
            <h4>Creative Design</h4>
            <p>Our designs are unique, professional, and user‑friendly.</p>
          </div>
          <div className="feature-card">
            <img src="/images/logo3.png" alt="Feature 3" />
            <h4>Reliable Support</h4>
            <p>We provide ongoing support to keep your site running smoothly.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
