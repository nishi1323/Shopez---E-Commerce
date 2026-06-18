
import { useEffect, useState } from "react";

import axios from "axios";

function AdminOrders() {

    const [orders, setOrders] = useState([]);

    const [message, setMessage] = useState("");

    const fetchOrders = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(

                "http://localhost:5000/api/admin/orders",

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

    };

    const updateStatus = async (

        orderId,

        status

    ) => {

        try {

            const token = localStorage.getItem("token");

            await axios.put(

                `http://localhost:5000/api/admin/orders/${orderId}`,

                {

                    status

                },

                {

                    headers: {

                        Authorization:

                        `Bearer ${token}`

                    }

                }

            );

            alert(

                "Order status updated"

            );

            fetchOrders();

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Update failed"

            );

        }

    };

    useEffect(() => {

        fetchOrders();

    }, []);

    return (

        <div className="container mt-4">

            <h2 className="mb-4">

                Admin Orders 📦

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

                        No Orders Found

                    </p>

                )

                :

                (

                    orders.map(

                        (order) => (

                            <div

                                key={order._id}

                                className="card shadow mb-4"

                            >

                                <div className="card-body">

                                    <h5>

                                        Customer

                                    </h5>

                                    <p>

                                        {

                                            order.user?.name

                                        }

                                    </p>

                                    <p>

                                        {

                                            order.user?.email

                                        }

                                    </p>

                                    <p>

                                        <strong>

                                            Order ID:

                                        </strong>

                                        {" "}

                                        {

                                            order._id

                                        }

                                    </p>

                                    <p>

                                        <strong>

                                            Total:

                                        </strong>

                                        {" "}

                                        ₹

                                        {

                                            order.totalAmount

                                        }

                                    </p>

                                    <p>

                                        <strong>

                                            Status:

                                        </strong>

                                        {" "}

                                        {

                                            order.status

                                        }

                                    </p>

                                    <hr />

                                    <h6>

                                        Products

                                    </h6>

                                    {

                                        order.items.map(

                                            (item) => (

                                                <div

                                                    key={item._id}

                                                    className="border rounded p-2 mb-2"

                                                >

                                                    <p>

                                                        {

                                                            item.product.name

                                                        }

                                                    </p>

                                                    <p>

                                                        Quantity:

                                                        {" "}

                                                        {

                                                            item.quantity

                                                        }

                                                    </p>

                                                </div>

                                            )

                                        )

                                    }

                                    <select

                                        className="form-select mt-3"

                                        defaultValue={

                                            order.status

                                        }

                                        onChange={(e) =>

                                            updateStatus(

                                                order._id,

                                                e.target.value

                                            )

                                        }

                                    >

                                        <option>

                                            Pending

                                        </option>

                                        <option>

                                            Processing

                                        </option>

                                        <option>

                                            Shipped

                                        </option>

                                        <option>

                                            Delivered

                                        </option>

                                        <option>

                                            Cancelled

                                        </option>

                                    </select>

                                </div>

                            </div>

                        )

                    )

                )

            }

        </div>

    );

}

export default AdminOrders;
