import React, { useState } from "react";



export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const styles = {
    page: {
      fontFamily: "Segoe UI, Roboto, system-ui, -apple-system, 'Helvetica Neue', Arial",
      background: "linear-gradient(180deg,#0f1724 0%, #0b1220 100%)",
      color: "#e6eef8",
      minHeight: "100vh",
      padding: 24,
      boxSizing: "border-box",
      display: "flex",
      justifyContent: "center"
    },
    container: {
      width: "100%",
      maxWidth: 700,
      background: "rgba(255,255,255,0.03)",
      borderRadius: 12,
      padding: 28,
      boxShadow: "0 6px 30px rgba(2,6,23,0.6)",
      boxSizing: "border-box"
    },
    header: { marginBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: 12 },
    title: { margin: 0, fontSize: 28, color: "#eaf2ff" },
    subtitle: { margin: "6px 0 0 0", fontSize: 15, color: "#9fb4d1" },
    form: { display: "flex", flexDirection: "column", gap: 14, marginTop: 16 },
    input: { padding: 12, borderRadius: 8, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)", color: "#eaf2ff", fontSize: 14 },
    textarea: { padding: 12, borderRadius: 8, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)", color: "#eaf2ff", fontSize: 14, minHeight: 120 },
    button: { padding: "12px 16px", borderRadius: 8, border: "none", background: "#0ea5e9", color: "#05263b", fontWeight: 700, cursor: "pointer", fontSize: 15 },
    success: { marginTop: 16, color: "#10b981", fontWeight: 600 },
    footer: { marginTop: 24, textAlign: "center", color: "#93a6c0", fontSize: 13 }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In real apps, send formData to backend or email service
    console.log("Form Submitted:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>Contact Us</h1>
          <p style={styles.subtitle}>We’d love to hear from you! Please fill out the form below.</p>
        </header>

        {!submitted ? (
          <form style={styles.form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              style={styles.textarea}
              required
            />

            <button type="submit" style={styles.button}>Send Message</button>
          </form>
        ) : (
          <div style={styles.success}>Thank you! Your message has been sent successfully.</div>
        )}

        <footer style={styles.footer}>
          © {new Date().getFullYear()} Online Library — Reach us anytime at support@onlinelibrary.com
        </footer>
      </div>
    </div>
  );
}