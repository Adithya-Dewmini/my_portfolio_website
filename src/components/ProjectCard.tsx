"use client";

import Image from "next/image";
import "./styles/Projects.css";

interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  image: string;
  liveDemo: string;
  github: string;
}

export default function ProjectCard({
  title,
  description,
  techStack,
  image,
  liveDemo,
  github,
}: ProjectCardProps) {
  return (
    <div className="project-card">
      {/* Project image */}
      <Image
        src={image}
        alt={title}
        width={600}
        height={300}
        className="project-image"
      />

      {/* Content */}
      <div className="project-card-content">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-desc">{description}</p>
        <p className="project-card-tech">
          {techStack.join(", ")}
        </p>

        {/* Links */}
        <div className="project-links">
          <a href={liveDemo} target="_blank" rel="noopener noreferrer">
            Live Demo
          </a>
          <a href={github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
