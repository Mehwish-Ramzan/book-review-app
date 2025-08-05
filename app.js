// app.js
const express = require('express');
const app = express();

app.use(express.json());

// Route imports
const publicRoutes = require('./routes/public_users');
const authRoutes = require('./routes/auth_users');

// Mount routes
app.use('/', publicRoutes);
app.use('/', authRoutes);

// Root
app.get('/', (req, res) => {
  res.send('Book Review API is running!');
});

// 404
app.use((req, res) => {
  res.status(404).send('Endpoint not found');
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
