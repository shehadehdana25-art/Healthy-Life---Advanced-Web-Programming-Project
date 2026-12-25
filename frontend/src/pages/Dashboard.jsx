import { Link } from "react-router-dom";
import "../styles/dashboard.css";

function Dashboard() {

  const firstName = sessionStorage.getItem("first_name");

  return (
    <div className="dashboard-page">

      <div className="dashboard-welcome">

        <h1>Welcome, {firstName || "User"}! 👋</h1>

        <p>
          Let's continue your healthy journey together.
        </p>

      </div>

      <div className="dashboard-cards">

        <Link to="/bmi" className="dashboard-card">
          <span>⚖️</span>
          <h2>BMI Calculator</h2>
          <p>Calculate your Body Mass Index.</p>
        </Link>

        <Link to="/calories" className="dashboard-card">
          <span>🔥</span>
          <h2>Calories</h2>
          <p>Discover the calories in your favorite foods.</p>
        </Link>

        <Link to="/diet" className="dashboard-card">
          <span>🥗</span>
          <h2>Diet Plans</h2>
          <p>Explore healthy and balanced meal plans.</p>
        </Link>

        <div className="dashboard-card">
          <span>👤</span>
          <h2>My Profile</h2>
          <p>Name: {firstName}</p>
          <p>Healthy Life Member</p>
        </div>

      </div>

      <div className="dashboard-footer">
        Healthy Life © 2026 | Eat Healthy, Live Better
      </div>

    </div>
  );
}

export default Dashboard;