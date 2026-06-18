
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const admin = require("../middleware/adminMiddleware");

const {

    getAllUsers,

    getAllOrders,

    updateOrderStatus,

    addProduct,

    updateProduct,

    deleteProduct

} = require("../controllers/adminController");

// Protect all admin routes

router.use(protect);

router.use(admin);

// Dashboard

router.get("/", (req, res) => {

    res.json({

        message: "Welcome Admin"

    });

});

// User Management

router.get(

    "/users",

    getAllUsers

);

// Order Management

router.get(

    "/orders",

    getAllOrders

);

router.put(

    "/orders/:id",

    updateOrderStatus

);

// Product Management

router.post(

    "/products",

    addProduct

);

router.put(

    "/products/:id",

    updateProduct

);

router.delete(

    "/products/:id",

    deleteProduct

);

module.exports = router;

