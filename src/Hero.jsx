
// src/Hero.jsx
import React, { useState } from 'react';
import './Hero.css';

function Hero({ onCalculate }) {
  const [mode, setMode] = useState('Car'); // Track the selected mode

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onCalculate) {
      onCalculate(e, mode); // Trigger the calculation in Planner.jsx
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Travel Smart. Travel Green.</h1>
        <p>Find the most eco-friendly route to your destination.</p>
        
        <div className="route-form">
          <input type="text" placeholder="Starting Point" />
          <input type="text" placeholder="Destination" />
          
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="Car">Car</option>
            <option value="Bus">Bus</option>
            <option value="Bike">Bike</option>
          </select>
          
          <button onClick={handleSubmit}>Find Green Route</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;