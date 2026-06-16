const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {

    placeOrder

} = require("../controllers/orderController");

router.use(protect);

router.post("/", placeOrder);

module.exports = router;