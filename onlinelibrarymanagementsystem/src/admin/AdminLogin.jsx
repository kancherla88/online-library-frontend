import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  
  // State to simulate hover effect for the button
  const [isHovered, setIsHovered] = useState(false); 

  // --- REVISED INLINE CSS STYLES ---

  const containerStyle = {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#0F0F0F", // Deep black background
    color: "#E0E0E0", // Light gray text
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    boxSizing: "border-box",
    padding: "20px",
  };

  const formStyle = {
    backgroundColor: "#1F1F1F", // Dark gray form background
    padding: "50px 40px",
    borderRadius: "15px", // Rounded corners
    width: "380px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    boxShadow: "0px 10px 30px rgba(0, 255, 255, 0.15)", // Subtle cyan glow shadow
    border: "1px solid #3A3A3A",
  };

  const labelStyle = {
    fontWeight: "600",
    marginBottom: "5px",
    fontSize: "14px",
    color: "#AAAAAA", // Muted label color
  };

  const inputStyle = {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #444444",
    backgroundColor: "#2A2A2A", // Dark input background
    color: "white",
    width: "100%",
    boxSizing: "border-box",
    fontSize: "16px",
    outline: "none",
    transition: "border-color 0.3s",
  };

  const buttonStyle = {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: isHovered ? "#00AEEF" : "#0091D5", // Bright blue/cyan for button
    color: "#0F0F0F", // Dark text for high contrast
    fontSize: "17px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "25px",
    transition: "background-color 0.2s, transform 0.1s",
    transform: isHovered ? "translateY(-1px)" : "translateY(0)",
  };

  const errorStyle = {
    color: "#FF6B6B", // Soft red for errors
    fontWeight: "bold",
    textAlign: "center",
    marginTop: "10px",
    fontSize: "14px",
  };
  
  const headerStyle = {
    textAlign: "center", 
    marginBottom: "30px", 
    fontSize: "32px",
    color: "#00BFFF", // Bright cyan/blue for header
    letterSpacing: "1px",
  };

  // --- Handler Function ---

  const handleLogin = (e) => {
    e.preventDefault();
    // Dummy check for demonstration
    if (email === "admin@example.com" && password === "admin123") {
      setError("");
      navigate("/admin/home"); 
    } else {
      setError("Invalid email or password");
    }
  };

  // --- Component Render ---

  return (
    <div style={containerStyle}>
      <form style={formStyle} onSubmit={handleLogin}>
        <h2 style={headerStyle}>
          Admin Panel Access
        </h2>
        
        {/* Email Field */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={labelStyle}>EMAIL ADDRESS</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
            placeholder="Enter your email"
            required
          />
        </div>
        
        {/* Password Field */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={labelStyle}>PASSWORD</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
            placeholder="Enter your password"
            required
          />
        </div>
        
        {/* Login Button with Hover Simulation */}
        <button 
          type="submit" 
          style={buttonStyle}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          LOG IN SECURELY
        </button>
        
        {/* Error Message */}
        {error && <div style={errorStyle}>{error}</div>}
      </form>
    </div>
  );
}