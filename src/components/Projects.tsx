"use client";

import "./styles/Projects.css";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Portfolio Website",
    description: "A modern portfolio built with Next.js, TailwindCSS, and TypeScript.",
    techStack: ["Next.js", "TypeScript", "TailwindCSS"],
    image: "/pcard1.png", // Replace later
    liveDemo: "https://your-portfolio.com",
    github: "https://github.com/yourusername/portfolio",
  },
  {
    title: "E-commerce Store",
    description: "A full-stack e-commerce app with authentication and payments.",
    techStack: ["React", "Node.js", "MongoDB"],
    image: "/pcard2.png", // Replace later
    liveDemo: "https://your-store.com",
    github: "https://github.com/yourusername/store",
  },
  {
    title: "E-commerce Store",
    description: "A full-stack e-commerce app with authentication and payments.",
    techStack: ["React", "Node.js", "MongoDB"],
    image: "/pcard3.png", // Replace later
    liveDemo: "https://your-store.com",
    github: "https://github.com/yourusername/store",
  },
   {
    title: "E-commerce Store",
    description: "A full-stack e-commerce app with authentication and payments.",
    techStack: ["React", "Node.js", "MongoDB"],
    image: "/pcard3.png", // Replace later
    liveDemo: "https://your-store.com",
    github: "https://github.com/yourusername/store",
  },
];

export default function Projects() {
  return (
    <section className="projects-section">
      <h2 className="projects-title">Projects</h2>

      <div className="projects-grid">
        {projects.map((project, idx) => (
          <ProjectCard key={idx} {...project} />
        ))}
      </div>
    </section>
  );
}

