
import { useEffect, useState } from "react";

import axios from "axios";

function Home() {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {

        try {

            const response = await axios.get(

                "http://localhost:5000/api/products"

            );

            setProducts(response.data);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };


    const addToCart = async (productId) => {

        try {

            const token = localStorage.getItem("token");

            if (!token) {

                alert("Please login first");

                return;

            }

            const response = await axios.post(

                "http://localhost:5000/api/cart",

                {

                    productId,

                    quantity: 1

                },

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            alert(response.data.message);

        }

        catch (error) {

            console.log(

                error.response?.data

            );

            alert(

                error.response?.data?.message ||

                "Failed to add product"

            );

        }

    };


    useEffect(() => {

        fetchProducts();

    }, []);


    if (loading) {

        return (

            <div className="container mt-5">

                <h3>

                    Loading Products...

                </h3>

            </div>

        );

    }


    return (

        <div className="container mt-4">

            <h1 className="mb-4">

                ShopEZ Products 🛒

            </h1>

            <div className="row">

                {

                    products.map(

                        (product) => (

                            <div

                                key={product._id}

                                className="col-md-4 mb-4"

                            >

                                <div className="card h-100 shadow">

                                    <img

                                        src={product.image}

                                        alt={product.name}

                                        className="card-img-top"

                                        style={{

                                            height: "250px",

                                            objectFit: "cover"

                                        }}

                                        onError={(e) => {

                                            e.target.src =

                                            "https://via.placeholder.com/300";

                                        }}

                                    />

                                    <div className="card-body">

                                        <h4>

                                            {product.name}

                                        </h4>

                                        <p>

                                            {

                                                product.description

                                            }

                                        </p>

                                        <p>

                                            <strong>

                                                Category:

                                            </strong>

                                            {" "}

                                            {

                                                product.category

                                            }

                                        </p>

                                        <p>

                                            <strong>

                                                Stock:

                                            </strong>

                                            {" "}

                                            {

                                                product.stock

                                            }

                                        </p>

                                        <h5>

                                            ₹

                                            {

                                                product.price

                                            }

                                        </h5>

                                    </div>

                                    <div className="card-footer bg-white border-0">

                                        <button

                                            className="btn btn-primary w-100"

                                            onClick={() =>

                                                addToCart(

                                                    product._id

                                                )

                                            }

                                        >

                                            Add To Cart

                                        </button>

                                    </div>

                                </div>

                            </div>

                        )

                    )

                }

            </div>

        </div>

    );

}

export default Home;
