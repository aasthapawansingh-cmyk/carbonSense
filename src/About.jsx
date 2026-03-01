import React from 'react';
import './About.css';

const About = () => {
  const missionData = [
    { id: 1, title: "Eco-Efficiency", desc: "Road transport contributes nearly 20% of global co2 emission.", img: "/image1.jpg.jpeg" },
    { id: 2, title: "Smart Logic",desc:"Tons of avialable carbon emission are released due to inefficient routing.", img: "/image2.png" },
    { id: 3, title: "Global Impact", desc: "our mission is to make every route smarter,greener climate-consious by design", img: "/image3jpg.jpeg"},
  ];

  return (
    <div className="about-page">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">carbonSense</h1>
        <p className="hero-subtitle">Redefining how the world moves!!</p>
      </section>

      {/* 2. Our Mission Section */}
      <section className="section-container">
        <h2 className="section-heading">Our Mission</h2>
        <div className="mission-row">
          {missionData.map((item) => (
            <div key={item.id} className="mission-card">
              <div className="image-placeholder">
                <img src={item.img} alt={item.title} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Intelligence Section */}
      <section className="section-container">
        <h2 className="section-heading">Intoducing carbonSense</h2>
         <p className="INTRO-subtitle">carbonSense changes the way you navigate!!</p>
        <div className="points-grid">
          <div className="point-box"><span>01</span> compare routes based on carbon emmision , distance and cost</div>
          <div className="point-box"><span>02</span> Enables business to reduce carbon footprint.</div>
          <div className="point-box"><span>03</span> Generate a ESG-oriented carbon-emission report.</div>
          <div className="point-box"><span>04</span> Turns everyday navigation into measurable climate action.</div>
        </div>
      </section>

      {/* 4. Massive Global Impact Section */}
      <section className="section-container">
        <h2 className="section-heading">Massive Global Impact</h2>
        <p className="impact-text">
         By optimizing thousands of journeys, carbonSense turns small route changes into massive global impact.Reducing just 100 
         of co2 equals planting 5 trees,while one ton matches the power of 50 trees .Together,we transform everyday travel
         into meaningful climate action for a greener planet.
        </p>
      </section>

      {/* 5. Footer */}
      <footer className="about-footer">
        <h2 className="footer-line">Smart Route, Green Planet!!</h2>
      </footer>
    </div>
  );
};

export default About;