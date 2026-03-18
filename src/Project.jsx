import React from "react";
import "./Project.css";

const projects = [
  {
    title: "E-Commerce",
    desc: "Mobile E-commerce webpage create with HTML and CSS and JS...",
    img: "project.png",
    github: "#",
    demo: "#",
  },
  {
    title: "College Event",
    desc: "Create college event website with HTML and Css...",
    img: "tech.png",
    github: "#",
    demo: "#",
  },
  {
    title: "Plant's Selling",
    desc: "Plants selling E-commerce webpage design with FIGMA...",
    img: "plant.png",
    github: "#",
    demo: "#",
  },
  {
    title: "Portfolio",
    desc: "Portfolio create with react code...",
    img: "image.png",
    github: "#",
    demo: "#",
  },
  {
    title: "Blog",
    desc: "Blog News page create with react code...",
    img: "blog.png",
    github: "#",
    demo: "#",
  },
  {
    title: "Calculator",
    desc: "Calculator create with HTML and CSS and JS...",
    img: "cal.png",
    github: "#",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <div className="projects-section">
      <h2 className="projects-title">
        My Recent <span>Works</span>
      </h2>
      <p className="projects-subtitle">
        Here are a few projects I’ve worked on recently.
      </p>

      <div className="projects-grid">
        {projects.map((item, index) => (
          <div className="project-card" key={index}>
            <img src={item.img} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.desc}</p>

            <div className="btn-group">
              <a href={item.github} target="_blank">GitHub</a>
              <a href={item.demo} target="_blank">Demo</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
