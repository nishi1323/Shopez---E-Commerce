const User = require("../models/User");

const Order = require("../models/Order");

const Product = require("../models/Product");


// Get All Users

const getAllUsers = async (req, res) => {

    try {

        const users = await User.find()

            .select("-password");

        res.status(200).json(users);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// Get All Orders

const getAllOrders = async (req, res) => {

    try {

        const orders = await Order.find()

            .populate(

                "user",

                "name email"

            )

            .populate(

                "items.product"

            )

            .sort({

                createdAt: -1

            });

        res.status(200).json(

            orders

        );

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


// Update Order Status

const updateOrderStatus = async (req, res) => {

    try {

        const { status } = req.body;

        const allowedStatus = [

            "Pending",

            "Processing",

            "Shipped",

            "Delivered",

            "Cancelled"

        ];

        if (

            !allowedStatus.includes(

                status

            )

        ) {

            return res.status(400)

            .json({

                message:

                "Invalid status"

            });

        }

        const order =

            await Order.findByIdAndUpdate(

                req.params.id,

                {

                    status

                },

                {

                    new: true

                }

            );

        if (!order) {

            return res.status(404)

            .json({

                message:

                "Order not found"

            });

        }

        res.status(200)

        .json({

            message:

            "Order status updated",

            order

        });

    }

    catch (error) {

        res.status(500)

        .json({

            message:

            error.message

        });

    }

};


// Add Product

const addProduct = async (

    req,

    res

) => {

    try {

        const product =

            await Product.create(

                req.body

            );

        res.status(201)

        .json({

            message:

            "Product Added",

            product

        });

    }

    catch (error) {

        res.status(500)

        .json({

            message:

            error.message

        });

    }

};


// Update Product

const updateProduct = async (

    req,

    res

) => {

    try {

        const product =

            await Product.findByIdAndUpdate(

                req.params.id,

                req.body,

                {

                    new: true,

                    runValidators: true

                }

            );

        if (!product) {

            return res.status(404)

            .json({

                message:

                "Product not found"

            });

        }

        res.status(200)

        .json({

            message:

            "Product Updated",

            product

        });

    }

    catch (error) {

        res.status(500)

        .json({

            message:

            error.message

        });

    }

};


// Delete Product

const deleteProduct = async (

    req,

    res

) => {

    try {

        const product =

            await Product.findById(

                req.params.id

            );

        if (!product) {

            return res.status(404)

            .json({

                message:

                "Product not found"

            });

        }

        await product.deleteOne();

        res.status(200)

        .json({

            message:

            "Product Deleted"

        });

    }

    catch (error) {

        res.status(500)

        .json({

            message:

            error.message

        });

    }

};


module.exports = {

    getAllUsers,

    getAllOrders,

    updateOrderStatus,

    addProduct,

    updateProduct,

    deleteProduct

};