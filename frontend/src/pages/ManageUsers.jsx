import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/admin.css";

function ManageUsers() {

    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function getUsers() {

            try {

                const token = sessionStorage.getItem("token");

                const res = await fetch(
                    "https://healthy-life-advanced-web-programming-project-production.up.railway.app/api/admin/users",
                    {
                        headers: {
                            Authorization: "Bearer " + token
                        }
                    }
                );

                const data = await res.json();

                if (!res.ok) {
                    setError(data.error);
                } else {
                    setUsers(data);
                }

            } catch (err) {
                setError("Cannot connect to the server");
            } finally {
                setLoading(false);
            }
        }

        getUsers();

    }, []);

    return (

        <div className="admin-page">

            <Navbar />

            <div className="admin-welcome">

                <h1>Manage Users</h1>

                <p>View all registered users.</p>

                <Link to="/admin">Back to Admin Dashboard</Link>

            </div>

            {error && <p style={{color: "red"}}>{error}</p>}

            {loading && <p>Loading users...</p>}

            {!loading && !error && (

                <div style={{padding: "20px", overflowX: "auto"}}>

                    <h3>Total Accounts: {users.length}</h3>

                    <table border="1" cellPadding="12"
                        style={{
                            width: "100%",
                            backgroundColor: "white",
                            borderCollapse: "collapse"
                        }}>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Email</th>
                                <th>Gender</th>
                                <th>Age Group</th>
                                <th>Goal</th>
                                <th>Preferred Meal</th>
                                <th>Role</th>
                            </tr>
                        </thead>

                        <tbody>

                            {users.map((user) => (

                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.first_name}</td>
                                    <td>{user.last_name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.gender}</td>
                                    <td>{user.age_group}</td>
                                    <td>{user.goal}</td>
                                    <td>{user.preferred_meal}</td>
                                    <td>{user.role}</td>
                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </div>
    );
}

export default ManageUsers;