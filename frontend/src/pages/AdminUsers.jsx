
import { useEffect, useState } from "react";

import axios from "axios";

function AdminUsers() {

    const [users, setUsers] = useState([]);

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(

                "http://localhost:5000/api/admin/users",

                {

                    headers: {

                        Authorization:

                        `Bearer ${token}`

                    }

                }

            );

            setUsers(response.data);

        }

        catch (error) {

            console.log(

                error.response?.data

            );

            setMessage(

                error.response?.data?.message ||

                "Failed to fetch users"

            );

        }

        finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchUsers();

    }, []);

    if (loading) {

        return (

            <div className="container mt-5">

                <h3>

                    Loading Users...

                </h3>

            </div>

        );

    }

    return (

        <div className="container mt-4">

            <h2 className="mb-4">

                Admin - Users 👥

            </h2>

            {

                message &&

                <div className="alert alert-danger">

                    {message}

                </div>

            }

            {

                users.length === 0

                ?

                (

                    <p>

                        No users found.

                    </p>

                )

                :

                (

                    <table className="table table-bordered table-striped">

                        <thead>

                            <tr>

                                <th>

                                    Name

                                </th>

                                <th>

                                    Email

                                </th>

                                <th>

                                    Role

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                users.map(

                                    (user) => (

                                        <tr

                                            key={user._id}

                                        >

                                            <td>

                                                {

                                                    user.name

                                                }

                                            </td>

                                            <td>

                                                {

                                                    user.email

                                                }

                                            </td>

                                            <td>

                                                <span

                                                    className={

                                                        user.role === "ADMIN"

                                                        ?

                                                        "badge bg-danger"

                                                        :

                                                        "badge bg-primary"

                                                    }

                                                >

                                                    {

                                                        user.role

                                                    }

                                                </span>

                                            </td>

                                        </tr>

                                    )

                                )

                            }

                        </tbody>

                    </table>

                )

            }

        </div>

    );

}

export default AdminUsers;
