import "../styles/home.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [goal, setGoal] = useState("");
  const [preferredMeal, setPreferredMeal] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");
    setMessage("");

    const newUser = {
      first_name: firstName,
      last_name: lastName,
      email: email,
      gender: gender,
      age_group: ageGroup,
      goal: goal,
      preferred_meal: preferredMeal,
      password: password
    };

    try {

      const res = await fetch("https://healthy-life-advanced-web-programming-project-production.up.railway.app/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newUser)
      });

      console.log("Server status:", res.status);

      const contentType = res.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(
          "Server returned a non-JSON response. Status: " + res.status
        );
      }

      const data = await res.json();

      if (!res.ok) {

        setError(data.error || "Registration failed");

      } else {

        setMessage(data.message);

        setFirstName("");
        setLastName("");
        setEmail("");
        setGender("");
        setAgeGroup("");
        setGoal("");
        setPreferredMeal("");
        setPassword("");

        navigate("/login");

      }

    } catch (err) {

      console.error("Signup error:", err);
      setError(err.message);

    }

  };

  return (
    <div className="home-page">
      <div className="form-container">

        <div className="form-header">

          <h1>Start Your Healthy Journey</h1>

          <p>
            Fill in your information and begin your
            personalized health experience.
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="input-group">

            <label>First Name</label>

            <input
              type="text"
              placeholder="Enter Your First Name"
              maxLength="15"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />

          </div>

          <div className="input-group">

            <label>Last Name</label>

            <input
              type="text"
              placeholder="Enter Your Last Name"
              maxLength="15"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />

          </div>

          <div className="input-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          <div className="input-group">

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter Your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength="8"
              required
            />

          </div>

          <div className="input-group">

            <label>Gender</label>

            <div className="gender-box">

              <div className="gender-option">

                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={gender === "Female"}
                  onChange={(e) => setGender(e.target.value)}
                  required
                /> Female

              </div>

              <div className="gender-option">

                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={gender === "Male"}
                  onChange={(e) => setGender(e.target.value)}
                  required
                /> Male

              </div>

            </div>

          </div>

          <div className="input-group">

            <label>Age Group</label>

            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value)}
              required
            >

              <option value="">Select Age Group</option>
              <option>Under 18</option>
              <option>18 - 25</option>
              <option>26 - 35</option>
              <option>36 - 50</option>
              <option>50+</option>

            </select>

          </div>

          <div className="input-group">

            <label>Your Goal</label>

            <div className="goal-cards">

              <div
                className="goal-card"
                onClick={() => setGoal("Lose Weight")}
                style={{
                  border: goal === "Lose Weight"
                    ? "2px solid green"
                    : ""
                }}
              >
                🔥
                <h3>Lose Weight</h3>
              </div>

              <div
                className="goal-card"
                onClick={() => setGoal("Gain Muscle")}
                style={{
                  border: goal === "Gain Muscle"
                    ? "2px solid green"
                    : ""
                }}
              >
                💪
                <h3>Gain Muscle</h3>
              </div>

              <div
                className="goal-card"
                onClick={() => setGoal("Maintain")}
                style={{
                  border: goal === "Maintain"
                    ? "2px solid green"
                    : ""
                }}
              >
                ⚖️
                <h3>Maintain</h3>
              </div>

            </div>

          </div>

          <div className="input-group">

            <label>Preferred Meal</label>

            <select
              value={preferredMeal}
              onChange={(e) => setPreferredMeal(e.target.value)}
              required
            >

              <option value="">Select Meal</option>
              <option>Breakfast</option>
              <option>Lunch</option>
              <option>Dinner</option>
              <option>Healthy Snacks</option>

            </select>

          </div>

          <input
            type="submit"
            value="Start Now"
            className="submit-btn"
          />

          {error && (
            <p style={{ color: "red" }}>{error}</p>
          )}

          {message && (
            <p style={{ color: "green" }}>{message}</p>
          )}

        </form>

        <div className="footer-text">
          Healthy Life © 2026 | Eat Healthy, Live Better
        </div>

      </div>
    </div>
  );
}

export default Home;
