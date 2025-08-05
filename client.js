const axios = require('axios');

// Task 10: Get all books – Using async/await
async function getAllBooks() {
  try {
    const response = await axios.get('http://localhost:5000/books');
    console.log("All books:", response.data);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

// Task 11: Search by ISBN – Using Promises
function getBookByISBN(isbn) {
  axios.get(`http://localhost:5000/isbn/${isbn}`)
    .then(response => console.log("Book by ISBN:", response.data))
    .catch(err => console.error("Error:", err.message));
}

// Task 12: Search by Author – Using async/await
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`http://localhost:5000/author/${author}`);
    console.log("Books by Author:", response.data);
  } catch (err) {
    console.error("Error:", err.message);
  }
}

// Task 13: Search by Title – Using Promises
function getBooksByTitle(title) {
  axios.get(`http://localhost:5000/title/${title}`)
    .then(response => console.log("Books by Title:", response.data))
    .catch(err => console.error("Error:", err.message));
}

// Uncomment to test
// getAllBooks();
// getBookByISBN("12345");
// getBooksByAuthor("John Doe");
// getBooksByTitle("Node.js Guide");
