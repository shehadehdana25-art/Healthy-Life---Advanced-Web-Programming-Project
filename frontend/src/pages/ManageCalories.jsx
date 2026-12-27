import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/admin.css";

function ManageCalories() {

    const [foods, setFoods] = useState([]);
    const [foodName, setFoodName] = useState("");
    const [serving, setServing] = useState("");
    const [calories, setCalories] = useState("");
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const API = "https://healthy-life-advanced-web-programming-project-production.up.railway.app/api/calories";
    const token = sessionStorage.getItem("token");

    // READ
    async function getFoods() {
        try {
            const res = await fetch(API);
            const data = await res.json();

            if (res.ok) {
                setFoods(data);
            } else {
                setError(data.error);
            }
        } catch (err) {
            setError("Cannot load foods");
        }
    }

    useEffect(() => {
        getFoods();
    }, []);

    // Clear input fields
    function clearForm() {
        setFoodName("");
        setServing("");
        setCalories("");
        setEditId(null);
    }

    // CREATE and UPDATE
    async function handleSubmit(e) {

        e.preventDefault();

        setError("");
        setMessage("");

        if (!foodName.trim() || !serving.trim() ||
            calories === "" || Number(calories) < 0 ||
            !Number.isFinite(Number(calories))) {

            setError("Please enter valid food information");
            return;
        }

        const newFood = {
            food_name: foodName.trim(),
            serving: serving.trim(),
            calories: Number(calories)
        };

        let url = API;
        let method = "POST";

        if (editId !== null) {
            url = API + "/" + editId;
            method = "PUT";
        }

        try {
            const res = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + token
                },
                body: JSON.stringify(newFood)
            });

            const data = await res.json();

            if (res.ok) {
                setMessage(data.message);
                clearForm();
                getFoods();
            } else {
                setError(data.error);
            }

        } catch (err) {
            setError("Cannot save food");
        }
    }

    // Fill inputs when clicking Edit
    function editFood(food) {

        setEditId(food.id);
        setFoodName(food.food_name);
        setServing(food.serving);
        setCalories(food.calories);

        setError("");
        setMessage("");
    }

    // DELETE
    async function deleteFood(id) {

        if (!window.confirm("Delete this food?")) {
            return;
        }

        setError("");
        setMessage("");

        try {
            const res = await fetch(API + "/" + id, {
                method: "DELETE",
                headers: {
                    Authorization: "Bearer " + token
                }
            });

            const data = await res.json();

            if (res.ok) {
                setMessage(data.message);

                if (editId === id) {
                    clearForm();
                }

                getFoods();
            } else {
                setError(data.error);
            }

        } catch (err) {
            setError("Cannot delete food");
        }
    }

    return (

        <div className="admin-page">

            <Navbar />

            <div className="admin-welcome">
                <h1>Manage Calories</h1>
                <p>Add, edit and delete food calories.</p>

                <Link to="/admin">
                    Back to Admin Dashboard
                </Link>
            </div>

            <div style={{ padding: "20px 5%" }}>

                <h2>
                    {editId === null ? "Add Food" : "Edit Food"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Food Name"
                        value={foodName}
                        onChange={(e) => setFoodName(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Serving"
                        value={serving}
                        onChange={(e) => setServing(e.target.value)}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Calories"
                        value={calories}
                        onChange={(e) => setCalories(e.target.value)}
                        min="0"
                        step="any"
                        required
                    />

                    <button type="submit" className="btn btn-success">
                        {editId === null ? "Add Food" : "Update Food"}
                    </button>

                    {editId !== null && (
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={clearForm}>
                            Cancel
                        </button>
                    )}

                </form>

                {error && (
                    <p style={{ color: "red" }}>{error}</p>
                )}

                {message && (
                    <p style={{ color: "green" }}>{message}</p>
                )}

                <h3>Total Foods: {foods.length}</h3>

                <div style={{ overflowX: "auto" }}>

                    <table
                        border="1"
                        cellPadding="12"
                        style={{
                            width: "100%",
                            backgroundColor: "white",
                            borderCollapse: "collapse"
                        }}>

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Food Name</th>
                                <th>Serving</th>
                                <th>Calories</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {foods.map((food) => (

                                <tr key={food.id}>

                                    <td>{food.id}</td>
                                    <td>{food.food_name}</td>
                                    <td>{food.serving}</td>
                                    <td>{food.calories}</td>

                                    <td>

                                        <button
                                            className="btn btn-warning"
                                            onClick={() => editFood(food)}>
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-danger"
                                            onClick={() => deleteFood(food.id)}>
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default ManageCalories;