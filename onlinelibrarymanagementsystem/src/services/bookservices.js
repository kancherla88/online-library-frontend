// src/services/bookService.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/books";

// GET all books
export const getAllBooks = () => {
  return axios.get(API_BASE_URL);
};

// GET one book by id
export const getBookById = (id) => {
  return axios.get(`${API_BASE_URL}/${id}`);
};

// POST: add a new book
export const addBook = (book) => {
  return axios.post(API_BASE_URL, book);
};

// PUT: update a book
export const updateBook = (id, book) => {
  return axios.put(`${API_BASE_URL}/${id}`, book);
};

// DELETE: delete a book
export const deleteBook = (id) => {
  return axios.delete(`${API_BASE_URL}/${id}`);
};
