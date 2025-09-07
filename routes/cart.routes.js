const express = require("express");
const router = express.Router();

// Import cart controller functions
const {
  addToCart,
  getCart,
  removeFromCart,
} = require("../controllers/cart.controller");

// Add a book to the cart
router.post("/add", addToCart);

// Get user’s cart
router.get("/:userId", getCart);

// Remove a book from the cart
router.delete("/:userId/:bookId", removeFromCart);

module.exports = router;
