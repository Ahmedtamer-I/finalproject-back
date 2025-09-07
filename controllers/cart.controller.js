const User = require("../models/user.model");

// Add book to cart
exports.addToCart = async (req, res) => {
  try {
    const { userId, bookId, quantity } = req.body;
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    const existingItem = user.cart.find(
      (item) => item.book.toString() === bookId
    );

    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      user.cart.push({ book: bookId, quantity: quantity || 1 });
    }

    await user.save();
    res.json({ message: "Book added to cart", cart: user.cart });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get user cart
exports.getCart = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId).populate("cart.book");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user.cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Remove from cart
exports.removeFromCart = async (req, res) => {
  try {
    const { userId, bookId } = req.params;
    const user = await User.findById(userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    user.cart = user.cart.filter(
      (item) => item.book.toString() !== bookId
    );

    await user.save();
    res.json({ message: "Book removed from cart", cart: user.cart });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
