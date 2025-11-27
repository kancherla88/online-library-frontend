import React, { useState, useEffect } from 'react';

export default function ViewAllStudents() {
  const [students, setStudents] = useState([]);

  // Example: Fetch students data (replace with API call)
  useEffect(() => {
    // Dummy data for demonstration
    const dummyStudents = [
      { id: 1, name: "Alice", email: "alice@example.com", course: "CSE" },
      { id: 2, name: "Bob", email: "bob@example.com", course: "ECE" },
      { id: 3, name: "Charlie", email: "charlie@example.com", course: "MECH" },
    ];
    setStudents(dummyStudents);
  }, []);

  const containerStyle = {
    width: "100%",
    padding: "40px 20px",
    backgroundColor: "#0f172a",
    minHeight: "80vh",
    color: "white",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  };

  const thStyle = {
    border: "1px solid #ccc",
    padding: "10px",
    backgroundColor: "#1f2937",
    textAlign: "left",
  };

  const tdStyle = {
    border: "1px solid #ccc",
    padding: "10px",
  };

  const headerStyle = {
    fontSize: "24px",
    fontWeight: "bold",
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>All Students</div>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Course</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td style={tdStyle}>{student.id}</td>
              <td style={tdStyle}>{student.name}</td>
              <td style={tdStyle}>{student.email}</td>
              <td style={tdStyle}>{student.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
