import { useEffect, useState } from "react";

import axios from "axios";

function AdminProducts() {

    const [products, setProducts] = useState([]);

    const [name, setName] = useState("");

    const [description, setDescription] = useState("");

    const [price, setPrice] = useState("");

    const [category, setCategory] = useState("");

    const [stock, setStock] = useState("");

    const [image, setImage] = useState("");

    const [message, setMessage] = useState("");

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

    };


    const addProduct = async (e) => {

        e.preventDefault();

        try {

            const token = localStorage.getItem("token");

            const response = await axios.post(

                "http://localhost:5000/api/admin/products",

                {

                    name,

                    description,

                    price,

                    category,

                    stock,

                    image

                },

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

            setName("");

            setDescription("");

            setPrice("");

            setCategory("");

            setStock("");

            setImage("");

            fetchProducts();

        }

        catch (error) {

            setMessage(

                error.response?.data?.message ||

                "Failed to add product"

            );

        }

    };


    const deleteProduct = async (id) => {

        try {

            const token = localStorage.getItem("token");

            await axios.delete(

                `http://localhost:5000/api/admin/products/${id}`,

                {

                    headers: {

                        Authorization:

                        `Bearer ${token}`

                    }

                }

            );

            alert(

                "Product Deleted"

            );

            fetchProducts();

        }

        catch (error) {

            alert(

                error.response?.data?.message ||

                "Delete Failed"

            );

        }

    };


    useEffect(() => {

        fetchProducts();

    }, []);


    return (

        <div className="container mt-4">

            <h2>

                Admin Products 📱

            </h2>

            {

                message &&

                <div className="alert alert-danger">

                    {message}

                </div>

            }


            <form

                className="mb-5"

                onSubmit={addProduct}

            >

                <input

                    className="form-control mb-2"

                    placeholder="Name"

                    value={name}

                    onChange={(e) =>

                        setName(

                            e.target.value

                        )

                    }

                    required

                />

                <input

                    className="form-control mb-2"

                    placeholder="Description"

                    value={description}

                    onChange={(e) =>

                        setDescription(

                            e.target.value

                        )

                    }

                    required

                />

                <input

                    type="number"

                    className="form-control mb-2"

                    placeholder="Price"

                    value={price}

                    onChange={(e) =>

                        setPrice(

                            e.target.value

                        )

                    }

                    required

                />

                <input

                    className="form-control mb-2"

                    placeholder="Category"

                    value={category}

                    onChange={(e) =>

                        setCategory(

                            e.target.value

                        )

                    }

                    required

                />

                <input

                    type="number"

                    className="form-control mb-2"

                    placeholder="Stock"

                    value={stock}

                    onChange={(e) =>

                        setStock(

                            e.target.value

                        )

                    }

                    required

                />

                <input

                    className="form-control mb-3"

                    placeholder="Image URL"

                    value={image}

                    onChange={(e) =>

                        setImage(

                            e.target.value

                        )

                    }

                    required

                />

                <button

                    className="btn btn-success"

                    type="submit"

                >

                    Add Product

                </button>

            </form>


            <div className="row">

                {

                    products.map(

                        (product) => (

                            <div

                                key={product._id}

                                className="col-md-4 mb-4"

                            >

                                <div className="card h-100">

                                    <img

                                        src={product.image}

                                        alt={product.name}

                                        className="card-img-top"

                                        style={{

                                            height:

                                            "250px",

                                            objectFit:

                                            "cover"

                                        }}

                                    />

                                    <div className="card-body">

                                        <h5>

                                            {

                                                product.name

                                            }

                                        </h5>

                                        <p>

                                            {

                                                product.description

                                            }

                                        </p>

                                        <p>

                                            ₹

                                            {

                                                product.price

                                            }

                                        </p>

                                        <button

                                            className="btn btn-danger"

                                            onClick={() =>

                                                deleteProduct(

                                                    product._id

                                                )

                                            }

                                        >

                                            Delete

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

export default AdminProducts;

