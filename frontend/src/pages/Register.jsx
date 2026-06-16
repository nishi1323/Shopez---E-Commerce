
import { useState } from "react";

import axios from "axios";

function Register() {

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");


const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        const response = await axios.post(

            "http://localhost:5000/api/auth/register",

            {

                name,

                email,

                password

            }

        );

        console.log(response.data);

        setMessage(response.data.message);

        setName("");

        setEmail("");

        setPassword("");

    }

    catch (error) {

        console.log(error.response?.data);

        setMessage(

            error.response?.data?.message ||

            "Something went wrong"

        );

    }

};


    return (

        <div className="container mt-5">

            <h2>Register</h2>

            {

                message &&

                <div className="alert alert-info">

                    {message}

                </div>

            }

            <form onSubmit={handleSubmit}>

                <div className="mb-3">

                    <label className="form-label">

                        Name

                    </label>

                    <input

                        type="text"

                        className="form-control"

                        value={name}

                        onChange={(e) =>

                            setName(e.target.value)

                        }

                        required

                    />

                </div>

                <div className="mb-3">

                    <label className="form-label">

                        Email

                    </label>

                    <input

                        type="email"

                        className="form-control"

                        value={email}

                        onChange={(e) =>

                            setEmail(e.target.value)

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

                            setPassword(e.target.value)

                        }

                        required

                    />

                </div>

                <button

                    type="submit"

                    className="btn btn-primary"

                >

                    Register

                </button>

            </form>

        </div>

    );

}

export default Register;

