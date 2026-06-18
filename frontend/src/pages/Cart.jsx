
import { useEffect, useState } from "react";

import axios from "axios";

function Cart() {

    const [cart, setCart] = useState(null);

    const [message, setMessage] = useState("");

    // Fetch Cart

    const fetchCart = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(

                "http://localhost:5000/api/cart",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setCart(response.data);

        }

        catch (error) {

            console.log(

                error.response?.data

            );

            setMessage(

                error.response?.data?.message ||

                "Failed to fetch cart"

            );

        }

    };


    // Update Quantity

    const updateQuantity = async (

        productId,

        quantity

    ) => {

        try {

            const token =

                localStorage.getItem(

                    "token"

                );

            await axios.put(

                `http://localhost:5000/api/cart/${productId}`,

                {

                    quantity

                },

                {

                    headers: {

                        Authorization:

                        `Bearer ${token}`

                    }

                }

            );

            fetchCart();

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Failed to update quantity"

            );

        }

    };


    // Remove Product

    const removeItem = async (

        productId

    ) => {

        try {

            const token =

                localStorage.getItem(

                    "token"

                );

            await axios.delete(

                `http://localhost:5000/api/cart/${productId}`,

                {

                    headers: {

                        Authorization:

                        `Bearer ${token}`

                    }

                }

            );

            fetchCart();

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Failed to remove product"

            );

        }

    };


    // Place Order

    const placeOrder = async () => {

        try {

            const token =

                localStorage.getItem(

                    "token"

                );

            const response =

                await axios.post(

                    "http://localhost:5000/api/orders",

                    {},

                    {

                        headers: {

                            Authorization:

                            `Bearer ${token}`

                        }

                    }

                );

            alert(

                response.data.message

            );

            fetchCart();

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Order failed"

            );

        }

    };


    useEffect(() => {

        fetchCart();

    }, []);


    return (

        <div className="container mt-4">

            <h2 className="mb-4">

                Your Cart 🛒

            </h2>

            {

                message &&

                <div className="alert alert-danger">

                    {message}

                </div>

            }

            {

                !cart ||

                cart.products.length === 0

                ?

                (

                    <p>

                        Cart is empty

                    </p>

                )

                :

                (

                    <>

                        {

                            cart.products.map(

                                (item) => (

                                    <div

                                        key={

                                            item.product._id

                                        }

                                        className="card mb-3"

                                    >

                                        <div className="card-body">

                                            <h4>

                                                {

                                                    item.product.name

                                                }

                                            </h4>

                                            <p>

                                                Price :

                                                ₹

                                                {

                                                    item.product.price

                                                }

                                            </p>

                                            <p>

                                                Quantity :

                                                {

                                                    item.quantity

                                                }

                                            </p>

                                            <p>

                                                Subtotal :

                                                ₹

                                                {

                                                    item.product.price *

                                                    item.quantity

                                                }

                                            </p>

                                            <button

                                                className="btn btn-secondary me-2"

                                                onClick={() =>

                                                    updateQuantity(

                                                        item.product._id,

                                                        item.quantity + 1

                                                    )

                                                }

                                            >

                                                +

                                            </button>

                                            <button

                                                className="btn btn-warning me-2"

                                                disabled={

                                                    item.quantity <= 1

                                                }

                                                onClick={() =>

                                                    updateQuantity(

                                                        item.product._id,

                                                        item.quantity - 1

                                                    )

                                                }

                                            >

                                                -

                                            </button>

                                            <button

                                                className="btn btn-danger"

                                                onClick={() =>

                                                    removeItem(

                                                        item.product._id

                                                    )

                                                }

                                            >

                                                Remove

                                            </button>

                                        </div>

                                    </div>

                                )

                            )

                        }

                        <button

                            className="btn btn-success"

                            onClick={placeOrder}

                        >

                            Place Order

                        </button>

                    </>

                )

            }

        </div>

    );

}

export default Cart;

