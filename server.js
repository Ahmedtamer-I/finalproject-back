const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');
const cors = require('cors');

dotenv.config();

const app = express();

// Allow requests from Angular frontend
app.use(cors({
  origin: "http://localhost:4200"
}));

// Connect to MongoDB
connectDB();

// Parse JSON
app.use(express.json());

// Serve uploaded images
app.use('/uploads/users', express.static(path.join(__dirname, 'uploads/users')));
app.use('/uploads/books', express.static(path.join(__dirname, 'uploads/books')));

// Import routers
const userRouter = require('./routes/user.routes');
const bookRouter = require('./routes/book.routes');
const cartRouter = require('./routes/cart.routes');

// Use routers
app.use('/users', userRouter);
app.use('/books', bookRouter);
app.use('/cart', cartRouter);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
