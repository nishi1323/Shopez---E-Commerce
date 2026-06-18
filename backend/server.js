
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const protect = require("./middleware/authMiddleware");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Load environment variables
dotenv.config();

// Connect MongoDB
connectDB();

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

app.use("/api/cart", cartRoutes);

app.use("/api/orders", orderRoutes);

app.use("/api/admin", adminRoutes);

// Protected Route
app.get("/api/profile", protect, (req, res) => {

    res.json({

        message: "Protected Route Accessed",

        user: req.user

    });

});

// Test Route
app.get("/", (req, res) => {

    res.send("ShopEZ Backend Running 🚀");

});

// Cart Test Route
app.get("/api/cart/test", (req, res) => {

    res.send("Cart Route Working");

});

app.get("/api/admin/test", (req, res) => {

    res.send("Admin Route Working");

});

// Port
const PORT = process.env.PORT || 5000;

// Start Server
app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});