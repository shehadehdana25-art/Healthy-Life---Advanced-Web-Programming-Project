import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Main from "./pages/Main";
import Home from "./pages/Home";
import Calories from "./pages/Calories";
import Diet from "./pages/Diet";
import BMI from "./pages/BMI";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import ManageCalories from "./pages/ManageCalories";
import ManageDietPlans from "./pages/ManageDietPlans";
import Navbar from "./components/Navbar";

// User Access
function UserLayout() {

    const token = sessionStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return (
        <>
            <Navbar />
            <Outlet />
        </>
    );
}

// Admin Access
function AdminLayout() {

    const token = sessionStorage.getItem("token");
    const role = sessionStorage.getItem("role");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (role !== "admin") {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Public Pages */}

                <Route path="/" element={<Main />} />

                <Route path="/home" element={<Home />} />

                <Route path="/login" element={<Login />} />

                {/* User Pages */}

                <Route element={<UserLayout />}>

                    <Route path="/dashboard" element={<Dashboard />} />

                    <Route path="/bmi" element={<BMI />} />

                    <Route path="/calories" element={<Calories />} />

                    <Route path="/diet" element={<Diet />} />

                </Route>

                {/* Admin Pages */}

                <Route element={<AdminLayout />}>

                    <Route path="/admin" element={<AdminDashboard />} />

                    <Route path="/admin/users" element={<ManageUsers />} />

                    <Route path="/admin/calories" element={<ManageCalories />} />

                    <Route path="/admin/diet-plans" element={<ManageDietPlans />} />

                </Route>

            </Routes>

        </BrowserRouter>

    );
}

export default App;