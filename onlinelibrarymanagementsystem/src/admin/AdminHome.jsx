import React from 'react';

export default function AdminHome() {
  const containerStyle = {
    width: "100%",
    minHeight: "100vh",
    backgroundColor: "#0f172a",
    color: "white",
    fontFamily: "Arial, sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    boxSizing: "border-box",
    padding: "20px",
  };

  const headerStyle = {
    fontSize: "36px",
    fontWeight: "bold",
    marginBottom: "20px",
    textAlign: "center",
  };

  const subHeaderStyle = {
    fontSize: "20px",
    color: "#d1d5db",
    textAlign: "center",
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>Welcome, Admin!</div>
      <div style={subHeaderStyle}>
        This is your home page. Use the navigation menu to manage students, books, and requests.
      </div>
    </div>
  );
}
