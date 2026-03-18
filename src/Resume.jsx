import React from "react";
import "./Resume.css";

export default function Resume() {
  return (
    <div className="resume-wrapper">

      <div className="resume-card">
        <img
          src="ah.png"
          alt="My Resume"
          className="resume-img"
        />

        <a
          href="/resume.png"
          download="Ahileshwaran_Resume.png"
          className="download-btn"
        >
          ⬇ Download CV
        </a>
      </div>

    </div>
  );
}
