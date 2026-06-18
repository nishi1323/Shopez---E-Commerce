import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(

                "http://localhost:5000/api/auth/login",

                {

                    email,

                    password

                }

            );

            console.log(response.data);

            // Save JWT Token

            localStorage.setItem(

                "token",

                response.data.token

            );

            // Save User

            localStorage.setItem(

                "user",

                JSON.stringify(

                    response.data.user

                )

            );

            setMessage(

                "Login Successful"

            );

            // Redirect

            navigate("/");

        }

        catch (error) {

            console.log(

                error.response?.data

            );

            setMessage(

                error.response?.data?.message ||

                "Something went wrong"

            );

        }

    };

    return (

        <div className="container mt-5">

            <h2>

                Login

            </h2>

            {

                message &&

                <div className="alert alert-info">

                    {message}

                </div>

            }

            <form onSubmit={handleSubmit}>

                <div className="mb-3">

                    <label className="form-label">

                        Email

                    </label>

                    <input

                        type="email"

                        className="form-control"

                        value={email}

                        onChange={(e) =>

                            setEmail(

                                e.target.value

                            )

                        }

                        required

                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">

                        Password

                    </label>

                    <input

                        type="password"

                        className="form-control"

                        value={password}

                        onChange={(e) =>

                            setPassword(

                                e.target.value

                            )

                        }

                        required

                    />

                </div>

                <button

                    type="submit"

                    className="btn btn-primary"

                >

                    Login

                </button>

            </form>

        </div>

    );

}

export default Login;