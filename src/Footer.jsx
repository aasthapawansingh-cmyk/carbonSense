import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Left Section */}
        <div className="footer-brand">
          <h2>CarbonSense</h2>
          <p>Smart. Sustainable. Simple.</p>
        </div>

        {/* Right Section */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/plan">Plan Route</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
          </ul>
        </div>

      </div>

      <hr />

      <div className="footer-bottom">
        © 2026 CarbonSense. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;