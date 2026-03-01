import React from "react";
import "./Report.css";

function Report() {
  return (
    <div className="report-wrapper">

      <div className="mobile-card">

        {/* Header */}
        <div className="report-header">
          <h2>Your Emissions Report</h2>
          <div className="date-box">Apr 1 – Apr 30, 2024</div>
        </div>

        {/* ESG Report Button Row */}
        <div className="esg-row">
          <span>ESG Report</span>
          <button className="menu-btn">•••</button>
        </div>

        {/* Weekly Emissions */}
        <div className="section">
          <h3>Weekly CO₂ Emissions</h3>

          <div className="chart">
            <div className="bar" style={{ height: "60%" }}></div>
            <div className="bar" style={{ height: "80%" }}></div>
            <div className="bar" style={{ height: "55%" }}></div>
            <div className="bar" style={{ height: "75%" }}></div>
            <div className="bar" style={{ height: "50%" }}></div>
          </div>

          <div className="week-labels">
            <span>W1</span>
            <span>W2</span>
            <span>W3</span>
            <span>W4</span>
            <span>W5</span>
          </div>
        </div>

        {/* Eco Tips */}
        <div className="section">
          <h3>Eco-Friendly Tips</h3>
          <ul className="tips">
            <li>Install a bike rack for short trips</li>
            <li>Use a hybrid or electric vehicle</li>
            <li>Combine trips to reduce travel</li>
            <li>Carpool with friends & coworkers</li>
          </ul>
        </div>

      </div>
    </div>
  );
}

export default Report;