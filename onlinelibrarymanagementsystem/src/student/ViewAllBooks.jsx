import React, { useState } from "react";

export default function ViewAllBooks() {
  // Sample data for books
  const [books] = useState([
    { id: 1, title: "Introduction to Algorithms", author: "Cormen" },
    { id: 2, title: "Clean Code", author: "Robert C. Martin" },
    { id: 3, title: "Effective Java", author: "Joshua Bloch" },
    { id: 4, title: "React Up & Running", author: "Stoyan Stefanov" },
  ]);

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

  const cardContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-around",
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

  const buttonStyle = {
    padding: "8px 15px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>All Books</h1>

      <div style={cardContainerStyle}>
        {books.map((book) => (
          <div key={book.id} style={cardStyle}>
            <h3>{book.title}</h3>
            <p>Author: {book.author}</p>
            <button style={buttonStyle}>Borrow</button>
          </div>
        ))}
      </div>
    </div>
  );
}
