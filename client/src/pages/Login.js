import { useState } from "react";

import axios from "axios";

import { useNavigate, Link } from "react-router-dom";

export default function Login() {
    
    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");



    const loginUser = async () => {

        try {

            const res = await axios.post(

                "http://localhost:5000/api/auth/login",

                {
                    email,
                    password
                }

            );

            localStorage.setItem("token", res.data.token);

            navigate("/dashboard");

        } catch (err) {

            alert("Login Failed");

        }

    };



    return (

        <div className="container mt-5">

            <div className="card p-4">

                <h2>Login</h2>

                <input
                    className="form-control mt-3"
                    type="email"
                    placeholder="Enter Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    className="form-control mt-3"
                    type="password"
                    placeholder="Enter Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    className="btn btn-success mt-3"
                    onClick={loginUser}
                >
                    Login
                </button>

                <p className="mt-3">

                    No account?

                    <Link to="/register">
                        Register
                    </Link>

                </p>

            </div>

        </div>

    );

};
