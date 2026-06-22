// import files and packages up here
const express = require('express');
const morgan = require('morgan');
const data = require('./data.json');

const app = express();

// middleware
app.use(morgan('dev'));
app.use(express.static('../public')); // <-- FIXED because app.js is inside /server

// GET /
app.get('/', (req, res) => {
  res.status(200).send("It's working");
});

// GET /data
app.get('/data', (req, res) => {
  res.status(200).json(data);
});

// START THE SERVER (this was missing)
const port = 3000;
app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});

// finally export the express application
module.exports = app;
