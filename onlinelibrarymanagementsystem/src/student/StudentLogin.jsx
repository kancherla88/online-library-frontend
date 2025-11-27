import React, { useState } from "react";

export default function StudentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Updated inline styles
  const containerStyle = {
    fontFamily: "Arial, sans-serif",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #6c5ce7, #0984e3)", // modern gradient background
    padding: "20px",
  };

  const formStyle = {
    backgroundColor: "#ffffff",
    padding: "40px 30px",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.25)", // deeper shadow
    width: "100%",
    maxWidth: "400px",
    transition: "transform 0.3s ease",
  };

  const headerStyle = {
    textAlign: "center",
    color: "#2d3436",
    marginBottom: "30px",
    fontSize: "28px",
    fontWeight: "700",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "8px",
    fontWeight: "600",
    color: "#2d3436",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 15px",
    marginBottom: "20px",
    borderRadius: "8px",
    border: "1px solid #dfe6e9",
    outline: "none",
    fontSize: "16px",
    transition: "border-color 0.3s ease",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#6c5ce7",
    color: "white",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "background-color 0.3s ease",
  };

  const buttonHoverStyle = {
    backgroundColor: "#341f97",
  };

  const errorStyle = {
    color: "#d63031",
    textAlign: "center",
    marginTop: "15px",
    fontWeight: "600",
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "student@example.com" && password === "12345") {
      console.log("Login successful");
      setError("");
      // Redirect to dashboard or home page
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={containerStyle}>
      <form
        style={formStyle}
        onSubmit={handleLogin}
        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <h2 style={headerStyle}>Student Login</h2>

        <label style={labelStyle}>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
          required
        />

        <label style={labelStyle}>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
          required
        />

        <button
          type="submit"
          style={buttonStyle}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#341f97")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#6c5ce7")}
        >
          Login
        </button>

        {error && <div style={errorStyle}>{error}</div>}
      </form>
    </div>
  );
}
