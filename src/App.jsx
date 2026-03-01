
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './Navbar';
import Planner from './Planner'; // This is your merged component
import About from './About';
import Login from './Login';
import Footer from "./Footer";
import EcoPlanner from './EcoPlanner';
import Report from './Report';
function App() {
  return (
    <Router>
      <div className="app">
        {/* The Navbar stays visible on every page */}
        <Navbar /> 
        
        <Routes>
          {/* Default view: Merged Route Planner & Carbon Calculator */}
          <Route path="/" element={<Planner />} />
          <Route path="/plan" element={<EcoPlanner />} />
          <Route path="/report" element={<Report />} />
          {/* Separate "Next Page" views */}
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
     
      <Footer/>
    </Router>
  );
}

export default App;



