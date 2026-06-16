const Cart = require("../models/Cart");

// Add to Cart

const addToCart = async (req, res) => {

    try {

        const { productId, quantity } = req.body;

        const userId = req.user.id;

        let cart = await Cart.findOne({ user: userId });

        // If cart doesn't exist, create one

        if (!cart) {

            cart = await Cart.create({

                user: userId,

                products: []

            });

        }

        // Check if product already exists

        const existingProduct = cart.products.find(

            item => item.product.toString() === productId

        );

        if (existingProduct) {

            existingProduct.quantity += quantity;

        }

        else {

            cart.products.push({

                product: productId,

                quantity

            });

        }

        await cart.save();

        res.status(200).json({

            message: "Product added to cart",

            cart

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// Get Cart

const getCart = async (req, res) => {

    try {

        const userId = req.user.id;

        const cart = await Cart.findOne({

            user: userId

        }).populate("products.product");


        if (!cart) {

            return res.status(404).json({

                message: "Cart is empty"

            });

        }

        res.status(200).json(cart);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};
const updateCartItem = async (req, res) => {

    try {

        const userId = req.user.id;

        const { quantity } = req.body;

        const { productId } = req.params;

        const cart = await Cart.findOne({

            user: userId

        });

        if (!cart) {

            return res.status(404).json({

                message: "Cart not found"

            });

        }

        const cartItem = cart.products.find(

            item => item.product.toString() === productId

        );

        if (!cartItem) {

            return res.status(404).json({

                message: "Product not found in cart"

            });

        }

        cartItem.quantity = quantity;

        await cart.save();

        res.status(200).json({

            message: "Cart updated successfully",

            cart

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};
const removeCartItem = async (req, res) => {

    try {

        const userId = req.user.id;

        const { productId } = req.params;

        const cart = await Cart.findOne({

            user: userId

        });

        if (!cart) {

            return res.status(404).json({

                message: "Cart not found"

            });

        }

        cart.products = cart.products.filter(

            item => item.product.toString() !== productId

        );

        await cart.save();

        res.status(200).json({

            message: "Product removed from cart",

            cart

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};

module.exports = {

    addToCart,

    getCart,

    updateCartItem,

    removeCartItem

};