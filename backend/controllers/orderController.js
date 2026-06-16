const Order = require("../models/Order");

const Cart = require("../models/Cart");

const placeOrder = async (req, res) => {

    try {

        const userId = req.user.id;

        const cart = await Cart.findOne({

            user: userId

        }).populate("products.product");

        if (!cart || cart.products.length === 0) {

            return res.status(400).json({

                message: "Cart is empty"

            });

        }

        let totalAmount = 0;

        const items = cart.products.map(item => {

            totalAmount += item.product.price * item.quantity;

            return {

                product: item.product._id,

                quantity: item.quantity

            };

        });

        const order = await Order.create({

            user: userId,

            items,

            totalAmount

        });

        // Clear Cart

        cart.products = [];

        await cart.save();

        res.status(201).json({

            message: "Order placed successfully",

            order

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

module.exports = {

    placeOrder

};