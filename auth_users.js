// routes/auth_users.js
const express = require('express');
const books = require('../data/books');

const auth_users = express.Router();
const users = [];

function isValid(username) {
  return users.some(user => user.username === username);
}

// Task 6: Register new user
auth_users.post('/register', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password required' });
  }
  if (isValid(username)) {
    return res.status(409).json({ message: 'User already exists' });
  }
  users.push({ username, password });
  res.status(201).json({ message: 'User registered successfully' });
});

// Task 7: Login user
auth_users.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    return res.status(200).json({ message: 'Login successful' });
  }
  res.status(401).json({ message: 'Invalid credentials' });
});

// Middleware to simulate user authentication
auth_users.use((req, res, next) => {
  req.user = req.body.username; // simulate login
  next();
});

// Task 8: Add/Modify review
auth_users.put('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const review = req.body.review;
  const username = req.user;

  if (!books[isbn]) return res.status(404).json({ message: 'Book not found' });

  books[isbn].reviews[username] = review;
  res.status(200).json({ message: 'Review added/updated', reviews: books[isbn].reviews });
});

// Task 9: Delete user’s review
auth_users.delete('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const username = req.user;

  if (!books[isbn] || !books[isbn].reviews[username]) {
    return res.status(404).json({ message: 'Review not found' });
  }

  delete books[isbn].reviews[username];
  res.status(200).json({ message: 'Review deleted' });
});

module.exports = auth_users;
