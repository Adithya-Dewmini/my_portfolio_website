// src/components/About.tsx
"use client";

import Image from "next/image";
import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa6";

import "../components/styles/About.css";

export default function About() {
  return (
    <section className="about-container">
      <div className="about-card">
        {/* Profile Image */}
        <div className="about-image">
          <Image
            src="/profile.png" // replace with your image in public/
            alt="Profile picture"
            width={150}
            height={150}
            className="rounded-full object-cover"
          />
        </div>

        {/* Text */}
        <div className="about-text">
          <h1 className="about-title">About Me</h1>
          <p className="about-desc">
            I’m a passionate Software Engineering student and Web Developer
            who loves building modern, scalable, and user-friendly applications.
          </p>

          <p className="about-item"><strong>Education:</strong> BSc in Software Engineering</p>
          <p className="about-item"><strong>Achievements:</strong> Hackathon Winner, Open Source Contributor</p>

          {/* Social Icons */}
          <div className="about-socials">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
