import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/admin.css";

export default function ManageDietPlans() {

    const [plans, setPlans] = useState([]);
    const [planName, setPlanName] = useState("");
    const [breakfast, setBreakfast] = useState("");
    const [lunch, setLunch] = useState("");
    const [dinner, setDinner] = useState("");
    const [snack, setSnack] = useState("");
    const [calories, setCalories] = useState("");
    const [editId, setEditId] = useState(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const API = "https://healthy-life-advanced-web-programming-project-production.up.railway.app/api/diet_plans";
    const token = sessionStorage.getItem("token");

    // READ
    async function getPlans() {
        try {
            const res = await fetch(API);
            const data = await res.json();

            if (res.ok) {
                setPlans(data);
            } else {
                setError(data.error);
            }
        } catch (err) {
            setError("Cannot load diet plans");
        }
    }

    useEffect(() => {
        getPlans();
    }, []);

    // Clear Form
    function clearForm() {
        setPlanName("");
        setBreakfast("");
        setLunch("");
        setDinner("");
        setSnack("");
        setCalories("");
        setEditId(null);
    }

    // CREATE and UPDATE
    async function handleSubmit(e) {

        e.preventDefault();
        setError("");
        setMessage("");

        if (!planName.trim() || !breakfast.trim() ||
            !lunch.trim() || !dinner.trim() ||
            !snack.trim() || calories === "" ||
            !Number.isFinite(Number(calories)) ||
            Number(calories) < 0) {

            setError("Please enter valid plan information");
            return;
        }

        const newPlan = {
            plan_name: planName.trim(),
            breakfast: breakfast.trim(),
            lunch: lunch.trim(),
            dinner: dinner.trim(),
            snack: snack.trim(),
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
                body: JSON.stringify(newPlan)
            });

            const data = await res.json();

            if (res.ok) {
                setMessage(data.message);
                clearForm();
                getPlans();
            } else {
                setError(data.error);
            }

        } catch (err) {
            setError("Cannot save diet plan");
        }
    }

    // EDIT
    function editPlan(plan) {

        setEditId(plan.id);
        setPlanName(plan.plan_name);
        setBreakfast(plan.breakfast);
        setLunch(plan.lunch);
        setDinner(plan.dinner);
        setSnack(plan.snack);
        setCalories(plan.calories);

        setError("");
        setMessage("");
    }

    // DELETE
    async function deletePlan(id) {

        if (!window.confirm("Delete this diet plan?")) {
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

                getPlans();
            } else {
                setError(data.error);
            }

        } catch (err) {
            setError("Cannot delete diet plan");
        }
    }

    return (

        <div className="admin-page">

            <Navbar />

            <div className="admin-welcome">

                <h1>Manage Diet Plans</h1>

                <p>Add, edit and delete diet plans.</p>

                <Link to="/admin">
                    Back to Admin Dashboard
                </Link>

            </div>

            <div style={{ padding: "20px 5%" }}>

                <h2>
                    {editId === null ? "Add Diet Plan" : "Edit Diet Plan"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Plan Name"
                        value={planName}
                        onChange={(e) => setPlanName(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Breakfast"
                        value={breakfast}
                        onChange={(e) => setBreakfast(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Lunch"
                        value={lunch}
                        onChange={(e) => setLunch(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Dinner"
                        value={dinner}
                        onChange={(e) => setDinner(e.target.value)}
                        required
                    />

                    <input
                        type="text"
                        placeholder="Snack"
                        value={snack}
                        onChange={(e) => setSnack(e.target.value)}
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

                        {editId === null ? "Add Plan" : "Update Plan"}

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

                {error && <p style={{ color: "red" }}>{error}</p>}

                {message && <p style={{ color: "green" }}>{message}</p>}

                <h3>Total Plans: {plans.length}</h3>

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
                                <th>Plan Name</th>
                                <th>Breakfast</th>
                                <th>Lunch</th>
                                <th>Dinner</th>
                                <th>Snack</th>
                                <th>Calories</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {plans.map((plan) => (

                                <tr key={plan.id}>

                                    <td>{plan.id}</td>
                                    <td>{plan.plan_name}</td>
                                    <td>{plan.breakfast}</td>
                                    <td>{plan.lunch}</td>
                                    <td>{plan.dinner}</td>
                                    <td>{plan.snack}</td>
                                    <td>{plan.calories}</td>

                                    <td>

                                        <button
                                            className="btn btn-warning"
                                            onClick={() => editPlan(plan)}>

                                            Edit

                                        </button>

                                        <button
                                            className="btn btn-danger"
                                            onClick={() => deletePlan(plan.id)}>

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