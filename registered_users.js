const express = require('express');
const bodyParser = require('body-parser'); // Import body-parser explicitly
const books = require('../data/books');

const registered_users = express.Router();

// ✅ CRITICAL FIX: Add body-parser middleware to this router
registered_users.use(bodyParser.json());

let users = [];

// Utility functions
const isValid = (username) => users.some(user => user.username === username);
const authenticateUser = (username, password) =>
  users.find(user => user.username === username && user.password === password);

// ✅ Task 6: Register New User
registered_users.post('/register', (req, res) => {
  // Add validation for req.body existence
  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({ message: 'Invalid request body' });
  }
  
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }
  
  if (isValid(username)) {
    return res.status(409).json({ message: 'User already exists' });
  }
  
  users.push({ username, password });
  return res.status(201).json({ message: 'User registered successfully' });
});

// ✅ Task 7: Login User
registered_users.post('/login', (req, res) => {
  // Add validation for req.body existence
  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({ message: 'Invalid request body' });
  }
  
  const { username, password } = req.body;
  const user = authenticateUser(username, password);
  
  if (user) {
    return res.status(200).json({ 
      message: 'Login successful',
      username: username
    });
  } else {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
});

// ✅ Middleware: Only runs for /auth routes
registered_users.use('/auth', (req, res, next) => {
  // Get username from headers
  const username = req.headers['x-username'];
  
  if (!username || !isValid(username)) {
    return res.status(403).json({ message: 'Unauthorized. Login first.' });
  }
  
  req.user = username;
  next();
});

// ✅ Task 8: Add/Modify Review
registered_users.put('/auth/review/:isbn', (req, res) => {
  // Add validation for req.body existence
  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({ message: 'Invalid request body' });
  }
  
  const isbn = req.params.isbn;
  const review = req.body.review;
  const username = req.user;

  if (!books[isbn]) {
    return res.status(404).json({ message: 'Book not found' });
  }

  books[isbn].reviews[username] = review;
  return res.status(200).json({ message: 'Review added/updated', reviews: books[isbn].reviews });
});

// ✅ Task 9: Delete Review
registered_users.delete('/auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const username = req.user;

  if (!books[isbn] || !books[isbn].reviews[username]) {
    return res.status(404).json({ message: 'Review not found' });
  }

  delete books[isbn].reviews[username];
  return res.status(200).json({ message: 'Review deleted' });
});

module.exports = registered_users;