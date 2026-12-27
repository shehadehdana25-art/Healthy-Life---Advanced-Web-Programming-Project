import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleLogin(e) {

        e.preventDefault();

        setError("");

        try {

            const res = await fetch(
                "https://healthy-life-advanced-web-programming-project-production.up.railway.app/api/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );

            if (res.status === 404) {
                setError("Login API not found");
                return;
            }

            const data = await res.json();

            if (!res.ok) {

                setError(data.error);

            } else {

                sessionStorage.setItem("token", data.token);
                sessionStorage.setItem("role", data.role);
                sessionStorage.setItem("first_name", data.first_name);

                if (data.role === "admin") {

                    navigate("/admin", { replace: true });

                } else {

                    navigate("/dashboard", { replace: true });

                }
            }

        } catch (err) {

            setError("Cannot connect to the server");

        }
    }

    return (
        <div className="login-container">

            <h2>Welcome Back</h2>

            <form onSubmit={handleLogin}>

                <label>Email</label>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label>Password</label>

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Login</button>

                {error && (
                    <p style={{ color: "red" }}>{error}</p>
                )}

            </form>

        </div>
    );
}

export default Login;