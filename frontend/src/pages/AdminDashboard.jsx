import { Link } from "react-router-dom";

function AdminDashboard() {

    return (

        <div className="container mt-5">

            <h1 className="mb-4">

                Admin Dashboard 👨‍💼

            </h1>

            <div className="row">

                <div className="col-md-4">

                    <div className="card text-center p-4 mb-3">

                        <h3>

                            👥 Users

                        </h3>

                        <p>

                            View all registered users

                        </p>

                        <Link

                            to="/admin/users"

                            className="btn btn-primary"

                        >

                            Manage Users

                        </Link>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card text-center p-4 mb-3">

                        <h3>

                            📦 Orders

                        </h3>

                        <p>

                            View and update orders

                        </p>

                        <Link

                            to="/admin/orders"

                            className="btn btn-warning"

                        >

                            Manage Orders

                        </Link>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card text-center p-4 mb-3">

                        <h3>

                            🛒 Products

                        </h3>

                        <p>

                            Add, edit and delete products

                        </p>

                        <Link

                            to="/admin/products"

                            className="btn btn-success"

                        >

                            Manage Products

                        </Link>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminDashboard;