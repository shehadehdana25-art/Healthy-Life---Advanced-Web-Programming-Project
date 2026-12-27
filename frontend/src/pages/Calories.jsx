
import "../styles/calories.css";
import { useState, useEffect } from "react";

function Calories() {

  const [foods, setFoods] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://healthy-life-advanced-web-programming-project-production.up.railway.app/api/calories")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load calories");
        }
        return res.json();
      })
      .then((data) => setFoods(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <section className="cal-hero">
        <div className="container">
          <h1>Calories Guide</h1>
          <p>
            Learn the calories of common healthy foods and
            manage your nutrition better.
          </p>
        </div>
      </section>

      <section className="calorie-section">
        <div className="container">

          {error && <p style={{ color: "red" }}>{error}</p>}

          <div className="row g-4">

            {foods.map((food) => (

              <div className="col-lg-4 col-md-6" key={food.id}>
                <div className="card food-card">
                  <div className="card-body">

                    <div className="food-icon">
                      {food.food_name === "Apple" && "🍎"}
                      {food.food_name === "Boiled Egg" && "🥚"}
                      {food.food_name === "Chicken Breast" && "🍗"}
                      {food.food_name === "Rice" && "🍚"}
                      {food.food_name === "Banana" && "🍌"}
                      {food.food_name === "Avocado" && "🥑"}
                    </div>

                    <h3>{food.food_name}</h3>

                    <p>{food.serving}</p>

                    <div className="calories">
                      {food.calories} kcal
                    </div>

                  </div>
                </div>
              </div>

            ))}

          </div>
        </div>
      </section>

      <section className="tip-section">
        <div className="container">
          <div className="tip-box">
            <h2>💡 Healthy Tip</h2>

            <p>
              To lose weight, eat fewer calories than you burn.
              To gain weight, eat more calories while maintaining
              healthy nutrition.
            </p>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 Healthy Lifestyle Website</p>
      </footer>
    </>
  );
}

export default Calories;
