"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import "./styles/Navbar.css";

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo (clickable) */}
        <Link href="/" className="logo">
          <div className="logo-icon">A</div>
          <span className="logo-text">MyPortfolio</span>
        </Link>

        {/* Navigation links */}
        <nav className="nav-pill">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/blog">Blogs</Link>
        </nav>

        {/* Right: Theme toggle + CTA */}
        <div className="navbar-right">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="theme-toggle"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="icon sun" />
            ) : (
              <Moon className="icon moon" />
            )}
          </button>

          <Link href="/contact" className="cta-btn">
            Let’s Talk
          </Link>
        </div>
      </div>
    </header>
  );
}
