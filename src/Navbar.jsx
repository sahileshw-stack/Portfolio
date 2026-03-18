import React from "react";
import { Link } from "react-router-dom";
import "./Nav.css";

export default function Navbar() {
  return (
    <nav className="me">
      <div className="Ahil">Ahileshwaran</div>

      <div className="link">
        <Link to="/" className="nav-item">Home</Link>
        <Link to="/about" className="nav-item">About</Link>
        <Link to="/projects" className="nav-item">Projects</Link>
        <Link to="/resume" className="nav-item">Resume</Link>
      </div>
    </nav>
  );
}
