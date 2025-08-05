// const express = require('express');
// const bodyParser = require('body-parser');
// const public_users = require('./routes/public_users');
// const registered_users = require('./routes/registered_users');

// const app = express();
// const PORT = 5000;

// app.use(bodyParser.json());
// app.use(express.json()); 
// app.use('/api', public_users);
// app.use('/api/customer', registered_users);

// app.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });


// server.js
const express = require('express');
const bodyParser = require('body-parser');
const public_users = require('./routes/public_users');
const registered_users = require('./routes/registered_users');

const app = express();
const PORT = 5000;

// ✅ CRITICAL FIX: Configure body-parser properly
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use('/api', public_users);
app.use('/api/customer', registered_users);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
       
