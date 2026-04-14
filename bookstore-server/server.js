const express = require("express");

const app = express();

// Sample Data
const books = [
  { id: 1, name: "Harry Potter" },
  { id: 2, name: "The Alchemist" }
];

const authors = [
  { id: 1, name: "J.K. Rowling" },
  { id: 2, name: "Paulo Coelho" }
];

// Routes

// Home
app.get("/", (req, res) => {
  res.send("Welcome to Bookstore API");
});

// Get all books
app.get("/books", (req, res) => {
  res.json(books);
});

// Get single book
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  res.json(book || { message: "Book not found" });
});

// Get all authors
app.get("/authors", (req, res) => {
  res.json(authors);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});