import { useNavigate } from "react-router-dom";
import "../styles/admin.css";
import Navbar from "../components/Navbar";

function AdminDashboard() {

    const navigate = useNavigate();

    const firstName = sessionStorage.getItem("first_name");

    return (

        <div className="admin-page">

            <Navbar />

            <div className="admin-welcome">

                <h1>Welcome, {firstName}! 👋</h1>

                <p>Manage your Healthy Life website.</p>

            </div>

            <div className="admin-cards">

                {/* Manage Users */}

                <div className="admin-card"
                    onClick={() => navigate("/admin/users")}
                    style={{ cursor: "pointer" }}>

                    <span>👥</span>

                    <h2>Manage Users</h2>

                    <p>View registered users.</p>

                </div>

                {/* Manage Calories */}

                <div className="admin-card"
                    onClick={() => navigate("/admin/calories")}
                    style={{ cursor: "pointer" }}>

                    <span>🔥</span>

                    <h2>Manage Calories</h2>

                    <p>Add, edit and delete food calories.</p>

                </div>

                {/* Manage Diet Plans */}

                <div className="admin-card"
                    onClick={() => navigate("/admin/diet-plans")}
                    style={{ cursor: "pointer" }}>

                    <span>🥗</span>

                    <h2>Manage Diet Plans</h2>

                    <p>Add, edit and delete diet plans.</p>

                </div>

            </div>

        </div>

    );
}

export default AdminDashboard;