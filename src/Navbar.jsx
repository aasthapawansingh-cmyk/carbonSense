import React from 'react';
import { Link } from 'react-router-dom';
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">🌱 CarbonSense</div>
      <ul className="nav-links">
        {/* Link to="/" takes you to the top of the Home page */}
        <li><Link to="/">Home</Link></li>

        {/* Use an anchor tag #planner to jump to the calculator section */}
       
         <Link to="/plan">Plan Route</Link>
          <Link to="/Report">Report</Link>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/login">Login</Link></li>
      </ul>
      <Link to="/login">
        <button className="signup-btn">Login / Sign Up</button>
      </Link>
      
    </nav>
  );
}

export default Navbar;