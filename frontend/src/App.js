
import {

    BrowserRouter,

    Routes,

    Route

} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";

import Login from "./pages/Login";

import Register from "./pages/Register";

import Cart from "./pages/Cart";

import Orders from "./pages/Orders";

import AdminDashboard from "./pages/AdminDashboard";

import AdminProducts from "./pages/AdminProducts";

import AdminOrders from "./pages/AdminOrders";

import AdminUsers from "./pages/AdminUsers";

function App() {

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                {/* User Routes */}

                <Route

                    path="/"

                    element={<Home />}

                />

                <Route

                    path="/cart"

                    element={<Cart />}

                />

                <Route

                    path="/orders"

                    element={<Orders />}

                />

                <Route

                    path="/login"

                    element={<Login />}

                />

                <Route

                    path="/register"

                    element={<Register />}

                />

                {/* Admin Routes */}

                <Route

                    path="/admin"

                    element={<AdminDashboard />}

                />

                <Route

                    path="/admin/products"

                    element={<AdminProducts />}

                />

                <Route

                    path="/admin/orders"

                    element={<AdminOrders />}

                />

                <Route

                    path="/admin/users"

                    element={<AdminUsers />}

                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;
