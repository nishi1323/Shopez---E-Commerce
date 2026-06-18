
import axios from "axios";

function ProductCard({ product }) {

    const addToCart = async () => {

        try {

            const token = localStorage.getItem("token");

            if (!token) {

                alert("Please login first");

                return;

            }

            const response = await axios.post(

                "http://localhost:5000/api/cart",

                {

                    productId: product._id,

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

            console.log(error.response?.data);

            alert(

                error.response?.data?.message ||

                "Failed to add to cart"

            );

        }

    };

    return (

        <div className="card h-100">

            <img

                src={product.image}

                className="card-img-top"

                alt={product.name}

                style={{

                    height: "200px",

                    objectFit: "cover"

                }}

            />

            <div className="card-body">

                <h5>{product.name}</h5>

                <p>{product.description}</p>

                <h6>₹ {product.price}</h6>

                <button

                    className="btn btn-primary"

                    onClick={addToCart}

                >

                    Add To Cart

                </button>

            </div>

        </div>

    );

}

export default ProductCard;
