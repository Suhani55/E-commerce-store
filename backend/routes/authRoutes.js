const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect('your-mongo-url', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Use auth routes
app.use('/', authRoutes);

// Serve static frontend files
app.use(express.static('frontend'));

app.listen(5500, () => {
  console.log('Server running at http://localhost:5500');
});