import React, { useState } from "react";
import axios from "axios";

export default function AddBooks() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [isbn, setIsbn] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");

  const containerStyle = {
    width: "100%",
    minHeight: "80vh",
    backgroundColor: "#0f172a",
    color: "white",
    fontFamily: "Arial, sans-serif",
    padding: "40px 20px",
    boxSizing: "border-box",
  };

  const formStyle = {
    display: "flex",
    flexDirection: "column",
    maxWidth: "500px",
    margin: "0 auto",
    gap: "15px",
  };

  const inputStyle = {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    width: "100%",
  };

  const labelStyle = {
    fontWeight: "bold",
    marginBottom: "5px",
  };

  const buttonStyle = {
    padding: "10px",
    fontSize: "16px",
    backgroundColor: "#1f2937",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  };

  const messageStyle = {
    color: "#4ade80", // green for success
    marginTop: "10px",
    fontWeight: "bold",
  };

  const errorStyle = {
    ...messageStyle,
    color: "#f97373", // red for errors
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !author || !description || !isbn || !quantity) {
      setMessage({ type: "error", text: "Please fill all fields" });
      return;
    }

    const book = {
      title,
      author,
      description,
      isbn,
      quantity: parseInt(quantity, 10),
    };

    try {
      const response = await axios.post(
        "http://localhost:8080/api/books",
        book
      );
      // response.data is the saved book from backend
      setMessage({
        type: "success",
        text: `Book "${response.data.title}" added successfully!`,
      });

      // Clear form
      setTitle("");
      setAuthor("");
      setDescription("");
      setIsbn("");
      setQuantity("");
    } catch (error) {
      console.error(error);
      setMessage({
        type: "error",
        text: "Error adding book. Please check backend and try again.",
      });
    }
  };

  return (
    <div style={containerStyle}>
      <h2>Add New Book</h2>
      <form style={formStyle} onSubmit={handleSubmit}>
        <div>
          <label style={labelStyle}>Book Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>ISBN</label>
          <input
            type="text"
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={labelStyle}>Quantity</label>
          <input
            type="number"
            min="0"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            style={inputStyle}
          />
        </div>

        <button type="submit" style={buttonStyle}>
          Add Book
        </button>

        {message && message.text && (
          <div style={message.type === "error" ? errorStyle : messageStyle}>
            {message.text}
          </div>
        )}
      </form>
    </div>
  );
}
