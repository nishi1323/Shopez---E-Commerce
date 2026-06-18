
import { useEffect, useState } from "react";

import axios from "axios";

function Orders() {

    const [orders, setOrders] = useState([]);

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(

                "http://localhost:5000/api/orders",

                {

                    headers: {

                        Authorization:

                        `Bearer ${token}`

                    }

                }

            );

            setOrders(response.data);

        }

        catch (error) {

            console.log(

                error.response?.data

            );

            setMessage(

                error.response?.data?.message ||

                "Failed to fetch orders"

            );

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchOrders();

    }, []);

    const getBadgeColor = (status) => {

        switch (status) {

            case "Pending":

                return "bg-warning text-dark";

            case "Processing":

                return "bg-info";

            case "Shipped":

                return "bg-primary";

            case "Delivered":

                return "bg-success";

            case "Cancelled":

                return "bg-danger";

            default:

                return "bg-secondary";

        }

    };

    if (loading) {

        return (

            <div className="container mt-5">

                <h3>

                    Loading Orders...

                </h3>

            </div>

        );

    }

    return (

        <div className="container mt-4">

            <h2 className="mb-4">

                My Orders 📦

            </h2>

            {

                message &&

                <div className="alert alert-danger">

                    {message}

                </div>

            }

            {

                orders.length === 0

                ?

                (

                    <p>

                        No orders found.

                    </p>

                )

                :

                (

                    orders.map((order) => (

                        <div

                            key={order._id}

                            className="card shadow mb-4"

                        >

                            <div className="card-body">

                                <h5>

                                    Order ID

                                </h5>

                                <p>

                                    {order._id}

                                </p>

                                <p>

                                    <strong>

                                        Date:

                                    </strong>

                                    {" "}

                                    {

                                        new Date(

                                            order.createdAt

                                        )

                                        .toLocaleString()

                                    }

                                </p>

                                <h6>

                                    Status:

                                    <span

                                        className={`ms-2 badge ${getBadgeColor(

                                            order.status

                                        )}`}

                                    >

                                        {

                                            order.status

                                        }

                                    </span>

                                </h6>

                                <hr />

                                <h5>

                                    Products

                                </h5>

                                {

                                    order.items.map(

                                        (item) => (

                                            <div

                                                key={item._id}

                                                className="border rounded p-3 mb-2"

                                            >

                                                <h6>

                                                    {

                                                        item.product.name

                                                    }

                                                </h6>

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

                                            </div>

                                        )

                                    )

                                }

                                <hr />

                                <h5>

                                    Total Amount :

                                    ₹

                                    {

                                        order.totalAmount

                                    }

                                </h5>

                            </div>

                        </div>

                    ))

                )

            }

        </div>

    );

}

export default Orders;
