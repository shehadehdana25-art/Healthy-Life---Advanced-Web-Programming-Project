import "../styles/diet.css";


import "../styles/diet.css";
import { useState, useEffect } from "react";

function Diet() {

  const [plans, setPlans] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://healthy-life-advanced-web-programming-project-production.up.railway.app/api/diet_plans")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load diet plans");
        }
        return res.json();
      })
      .then((data) => setPlans(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <section className="diet-hero">
        <div className="container">
          <h1>Healthy Diet Plans</h1>

          <p>
            Choose the perfect nutrition plan that matches your health and
            fitness goals.
          </p>
        </div>
      </section>

      <section className="diet-section">
        <div className="container">

          {error && <p style={{ color: "red" }}>{error}</p>}

          <div className="row g-4">

            {plans.map((plan) => (

              <div className="col-lg-4 col-md-6" key={plan.id}>
                <div className="card diet-card">

                  <div className="card-header">
                    {plan.plan_name === "Weight Loss" && "🔥 "}
                    {plan.plan_name === "Maintain Weight" && "⚖️ "}
                    {plan.plan_name === "Weight Gain" && "💪 "}
                    {plan.plan_name}
                  </div>

                  <div className="card-body">
                    <ul>
                      <li><b>Breakfast:</b> {plan.breakfast}</li>
                      <li><b>Lunch:</b> {plan.lunch}</li>
                      <li><b>Dinner:</b> {plan.dinner}</li>
                      <li><b>Snack:</b> {plan.snack}</li>
                      <li><b>Calories:</b> {plan.calories}</li>
                    </ul>
                  </div>

                </div>
              </div>

            ))}

          </div>
        </div>
      </section>

      <section className="container">
        <div className="tips-section">

          <h2>🌱 Important Health Tips</h2>

          <div className="row">

            <div className="col-md-6">
              <div className="tip-box">
                💧 Drink at least 2 liters of water daily.
              </div>
            </div>

            <div className="col-md-6">
              <div className="tip-box">
                🥗 Avoid processed foods and excess sugar.
              </div>
            </div>

            <div className="col-md-6">
              <div className="tip-box">
                🏃 Exercise regularly for better health.
              </div>
            </div>

            <div className="col-md-6">
              <div className="tip-box">
                😴 Sleep 7-8 hours every night.
              </div>
            </div>

          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 Healthy Lifestyle Website | Stay Healthy & Strong</p>
      </footer>
    </>
  );
}

export default Diet;
