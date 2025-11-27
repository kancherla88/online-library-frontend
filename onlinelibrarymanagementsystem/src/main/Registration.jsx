import React, { useState } from "react";

// StudentRegistration.jsx - React component with inline CSS
// Usage: import StudentRegistration from './StudentRegistration.jsx' and render <StudentRegistration />

export default function StudentRegistration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    rollNo: "",
    department: "",
    year: ""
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
    select: { padding: 12, borderRadius: 8, border: "1px solid rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)", color: "#eaf2ff", fontSize: 14 },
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
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    // In real apps, send formData to backend
    console.log("Student Registered:", formData);
    setSubmitted(true);
    setFormData({ name: "", email: "", password: "", confirmPassword: "", rollNo: "", department: "", year: "" });
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>Student Registration</h1>
          <p style={styles.subtitle}>Register to access the Online Library Management System</p>
        </header>

        {!submitted ? (
          <form style={styles.form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="text"
              name="rollNo"
              placeholder="Roll Number"
              value={formData.rollNo}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              style={styles.select}
              required
            >
              <option value="">Select Department</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
              <option value="MECH">MECH</option>
              <option value="CIVIL">CIVIL</option>
            </select>

            <select
              name="year"
              value={formData.year}
              onChange={handleChange}
              style={styles.select}
              required
            >
              <option value="">Select Year</option>
              <option value="1">1st Year</option>
              <option value="2">2nd Year</option>
              <option value="3">3rd Year</option>
              <option value="4">4th Year</option>
            </select>

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              style={styles.input}
              required
            />

            <button type="submit" style={styles.button}>Register</button>
          </form>
        ) : (
          <div style={styles.success}>Registration successful! You can now log in.</div>
        )}

        <footer style={styles.footer}>
          © {new Date().getFullYear()} Online Library — All Rights Reserved
        </footer>
      </div>
    </div>
  );
}