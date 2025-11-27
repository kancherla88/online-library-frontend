import React, { useState } from "react";

export default function UpdateProfile() {
  // State to hold student info
  const [student, setStudent] = useState({
    name: "Gayathri Tiriveedhi",
    email: "gayathri@example.com",
    rollNo: "CSE12345",
    course: "B.Tech CSE",
  });

  const [success, setSuccess] = useState(false);

  // Inline styles
  const containerStyle = {
    fontFamily: "Arial, sans-serif",
    padding: "30px",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
  };

  const headerStyle = {
    textAlign: "center",
    color: "#2c3e50",
  };

  const formStyle = {
    backgroundColor: "white",
    padding: "25px",
    maxWidth: "500px",
    margin: "30px auto",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
  };

  const labelStyle = {
    display: "block",
    marginBottom: "5px",
    fontWeight: "bold",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none",
  };

  const buttonStyle = {
    padding: "10px 20px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  };

  const successStyle = {
    color: "green",
    textAlign: "center",
    marginTop: "15px",
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  // Handle save/update
  const handleSave = (e) => {
    e.preventDefault();
    console.log("Updated Profile:", student);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000); // Hide message after 3 sec
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>Update Profile</h1>

      <form style={formStyle} onSubmit={handleSave}>
        <label style={labelStyle}>Name</label>
        <input
          type="text"
          name="name"
          value={student.name}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <label style={labelStyle}>Email</label>
        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <label style={labelStyle}>Roll Number</label>
        <input
          type="text"
          name="rollNo"
          value={student.rollNo}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <label style={labelStyle}>Course</label>
        <input
          type="text"
          name="course"
          value={student.course}
          onChange={handleChange}
          style={inputStyle}
          required
        />

        <button type="submit" style={buttonStyle}>
          Save Changes
        </button>

        {success && <div style={successStyle}>Profile updated successfully!</div>}
      </form>
    </div>
  );
}
