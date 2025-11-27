import React, { useState, useEffect } from 'react';

export default function DeleteBooks() {
  const [books, setBooks] = useState([]);

  // Dummy data for demonstration (replace with API fetch)
  useEffect(() => {
    const dummyBooks = [
      { id: 1, title: "C Programming", author: "Dennis Ritchie", category: "Programming" },
      { id: 2, title: "Java Fundamentals", author: "James Gosling", category: "Programming" },
      { id: 3, title: "React Guide", author: "Facebook", category: "Web Development" },
    ];
    setBooks(dummyBooks);
  }, []);

  const containerStyle = {
    width: "100%",
    minHeight: "80vh",
    backgroundColor: "#0f172a",
    color: "white",
    fontFamily: "Arial, sans-serif",
    padding: "40px 20px",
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

  const deleteButtonStyle = {
    padding: "5px 10px",
    backgroundColor: "#dc2626", // red
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      // Replace this with API call to delete book
      setBooks(books.filter((book) => book.id !== id));
    }
  };

  const headerStyle = {
    fontSize: "24px",
    fontWeight: "bold",
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>Delete Books</div>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Title</th>
            <th style={thStyle}>Author</th>
            <th style={thStyle}>Category</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td style={tdStyle}>{book.id}</td>
              <td style={tdStyle}>{book.title}</td>
              <td style={tdStyle}>{book.author}</td>
              <td style={tdStyle}>{book.category}</td>
              <td style={tdStyle}>
                <button style={deleteButtonStyle} onClick={() => handleDelete(book.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {books.length === 0 && (
            <tr>
              <td style={tdStyle} colSpan="5" align="center">No books available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
