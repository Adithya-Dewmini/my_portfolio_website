// src/components/Hero.tsx
import "./styles/Hero.css"; // ✅ Import from styles folder inside components

export default function Hero() {
  return (
    <section className="hero">
      {/* Background Image */}
      <div className="hero-bg"></div>

      {/* Content */}
      <div className="hero-content">
        <h1>Hi, I’m Adithya 👋</h1>
        <p>A Software Engineering Student & Web Developer</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn primary-btn">
            View My Work
          </a>
          <a href="/cv.pdf" className="btn secondary-btn">
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
