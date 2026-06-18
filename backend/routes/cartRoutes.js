const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {

    addToCart,

    getCart,

    updateCartQuantity,

    removeFromCart

} = require("../controllers/cartController");

// Protect all cart routes

router.use(protect);

// Add product to cart

router.post("/", addToCart);

// Get user cart

router.get("/", getCart);

// Update quantity

router.put(

    "/:productId",

    updateCartQuantity

);

// Remove product from cart

router.delete(

    "/:productId",

    removeFromCart

);

module.exports = router;