import React from "react";

export default function StudentHome() {
  // Inline styles
  const containerStyle = {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
  };

  const headerStyle = {
    textAlign: "center",
    color: "#2c3e50",
  };

  const searchStyle = {
    display: "flex",
    justifyContent: "center",
    margin: "20px 0",
  };

  const inputStyle = {
    padding: "10px",
    width: "300px",
    borderRadius: "5px 0 0 5px",
    border: "1px solid #ccc",
    outline: "none",
  };

  const buttonStyle = {
    padding: "10px 20px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "0 5px 5px 0",
    cursor: "pointer",
  };

  const cardContainerStyle = {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    marginTop: "30px",
  };

  const cardStyle = {
    backgroundColor: "white",
    padding: "20px",
    width: "250px",
    margin: "10px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
    textAlign: "center",
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>Welcome, Student!</h1>

      {/* Search Bar */}
      <div style={searchStyle}>
        <input
          type="text"
          placeholder="Search for books..."
          style={inputStyle}
        />
        <button style={buttonStyle}>Search</button>
      </div>

      {/* Cards for actions */}
      <div style={cardContainerStyle}>
        <div style={cardStyle}>
          <h3>Borrowed Books</h3>
          <p>View your currently borrowed books and due dates</p>
          <button style={buttonStyle}>View</button>
        </div>

        <div style={cardStyle}>
          <h3>Available Books</h3>
          <p>Browse the library catalog and reserve books</p>
          <button style={buttonStyle}>Browse</button>
        </div>

        <div style={cardStyle}>
          <h3>Profile</h3>
          <p>Update your personal information and settings</p>
          <button style={buttonStyle}>Update</button>
        </div>

        <div style={cardStyle}>
          <h3>Requests & Feedback</h3>
          <p>Request new books or give feedback to the library</p>
          <button style={buttonStyle}>Submit</button>
        </div>
      </div>
    </div>
  );
}
