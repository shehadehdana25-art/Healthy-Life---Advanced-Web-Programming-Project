import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {

    const navigate = useNavigate();
    const role = sessionStorage.getItem("role");

    function handleLogout() {

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("role");
        sessionStorage.removeItem("first_name");

        navigate("/login");
    }

    return (
        <nav className="healthy-navbar">

            <h2>🌿 Healthy Life</h2>

            <div className="healthy-nav-links">

                <Link to="/dashboard">Dashboard</Link>

                <Link to="/bmi">BMI</Link>

                <Link to="/calories">Calories</Link>

                <Link to="/diet">Diet Plans</Link>

                {role === "admin" && (
                    <Link to="/admin">Admin Dashboard</Link>
                )}

                <button onClick={handleLogout}>
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;