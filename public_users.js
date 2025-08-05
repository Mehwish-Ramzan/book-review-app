// routes/public_users.js
const express = require('express');
const axios = require('axios');
const books = require('../data/books');

const public_users = express.Router();

// Task 1: Get the list of books
public_users.get('/', async (req, res) => {
  try {
    const response = await axios.get('http://localhost:5000/api/books');
    res.status(200).json(response.data);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching book list', error: err.message });
  }
});

// Internal endpoint to simulate external API for books (used by Axios above)
public_users.get('/api/books', (req, res) => {
  res.status(200).json(books);
});

// Task 2: Get book by ISBN
public_users.get('/isbn/:isbn', async (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) {
    res.status(200).json(book);
  } else {
    res.status(404).json({ message: 'Book not found' });
  }
});

// Task 3: Get books by author
public_users.get('/author/:author', async (req, res) => {
  const author = req.params.author;
  const filtered = Object.values(books).filter(b => b.author.toLowerCase() === author.toLowerCase());
  res.status(200).json(filtered);
});

// Task 4: Get books by title
public_users.get('/title/:title', async (req, res) => {
  const title = req.params.title;
  const filtered = Object.values(books).filter(b => b.title.toLowerCase() === title.toLowerCase());
  res.status(200).json(filtered);
});

// Task 5: Get book reviews by ISBN
public_users.get('/review/:isbn', async (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];
  if (book) {
    res.status(200).json(book.reviews);
  } else {
    res.status(404).json({ message: 'Book not found' });
  }
});

module.exports = public_users;
