import React, { useState } from "react";

export default function RequestBooks() {
  const [bookName, setBookName] = useState("");
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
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
    padding: "20px",
    borderRadius: "10px",
    maxWidth: "500px",
    margin: "30px auto",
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

  const textareaStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none",
    resize: "vertical",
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
    marginTop: "15px",
    textAlign: "center",
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can add API call to submit request
    console.log("Book Requested:", { bookName, author, message });
    setBookName("");
    setAuthor("");
    setMessage("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000); // Hide message after 3 seconds
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>Request a Book</h1>

      <form style={formStyle} onSubmit={handleSubmit}>
        <label style={labelStyle}>Book Name</label>
        <input
          type="text"
          value={bookName}
          onChange={(e) => setBookName(e.target.value)}
          style={inputStyle}
          required
        />

        <label style={labelStyle}>Author</label>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={inputStyle}
          required
        />

        <label style={labelStyle}>Message / Note</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows="4"
          style={textareaStyle}
        />

        <button type="submit" style={buttonStyle}>
          Request Book
        </button>

        {success && <div style={successStyle}>Book request submitted!</div>}
      </form>
    </div>
  );
}
