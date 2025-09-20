"use client";

import {
  FaFacebook,
  FaInstagram,
  FaXTwitter,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa6";
import "./styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo + Brand */}
        <div className="footer-brand">
          <div className="footer-logo">✦</div>
          <h2>MY PORTFOLIO WEBSITE</h2>
          <div className="social-icons">
            <FaFacebook />
            <FaInstagram />
            <FaXTwitter />
            <FaLinkedin />
            <FaYoutube />
          </div>
        </div>

        {/* Links */}
        <div className="footer-links">
          <div>
            <h3>Explore</h3>
            <ul>
              <li>About</li>
              <li>Skills</li>
              <li>Projects</li>
              <li>Blog</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3>Resources</h3>
            <ul>
              <li>Docs</li>
              <li>Guides</li>
              <li>Tools</li>
              <li>Tips</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div>
            <h3>Connect</h3>
            <ul>
              <li>Email</li>
              <li>GitHub</li>
              <li>Resume</li>
              <li>Events</li>
              <li>Support</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <p>All rights reserved © 2025 my portfolio website</p>
        <div className="footer-legal">
          <span>Privacy</span>
          <span>Terms</span>
          <span>Cookies</span>
        </div>
      </div>
    </footer>
  );
}
