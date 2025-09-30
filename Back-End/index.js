const express = require("express");
const mongoose = require("mongoose");
const cors = require('cors');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/newDB')
  .then(() => console.log(' Database connected'))
  .catch(err => console.error(' Database connection error:', err));

// Import routes
const homeRoute = require('./home');
const aboutRoute = require('./about');
const educationRoute = require('./education');
const contactRoute = require('./contact');
const projectsRoute = require('./projects');

app.use('/home', homeRoute);
app.use('/about', aboutRoute);
app.use('/contact', contactRoute);
app.use('/education', educationRoute);
app.use('/projects', projectsRoute);

// Start server
app.listen(port, () => {
  console.log(` Server running on http://localhost:${port}`);
});
