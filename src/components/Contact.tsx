"use client";

import { useState } from "react";
import "./styles/contact.css";

export default function Contact() {
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
      }),
      headers: { "Content-Type": "application/json" },
    });
    if (res.ok) {
  setStatus("Message sent successfully ✅");
  form.reset();
} else {
  setStatus("Something went wrong ❌");
}

// 🕒 Auto-clear after 5 seconds
setTimeout(() => setStatus(null), 5000);

  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Get in Touch</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="contact-input"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="contact-input"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            required
            className="contact-textarea"
          />
          <button type="submit" className="contact-button">
            Send Message
          </button>
        </form>
        {status && (
  <p
    className={`contact-status ${
      status.includes("successfully") ? "success" : "error"
    }`}
  >
    {status}
  </p>
)}

      </div>
    </section>
  );
}
