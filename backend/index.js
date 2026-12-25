import express from "express";
import cors from "cors";
import db from "./db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const app = express();

app.use(cors());
app.use(express.json());

// Verify Token
function verifyToken(req, res, next) {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "Access denied. No token provided"
        });
    }

    const token = authHeader.split(" ")[1];

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (err) {

        res.status(401).json({
            error: "Invalid or expired token"
        });

    }
}

// Check Admin Role
function isAdmin(req, res, next) {

    db.query(
        "SELECT role FROM users WHERE id = ?",
        [req.user.id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    error: "Database error"
                });
            }

            if (result.length === 0 ||
                result[0].role !== "admin") {

                return res.status(403).json({
                    error: "Admin access only"
                });
            }

            next();
        }
    );
}

// GET Diet Plans
app.get("/api/diet_plans", (req, res) => {
    db.query("SELECT * FROM diet_plans", (err, result) => {
        if (err) {
            res.status(500).json({ error: "Database error" });
        } else {
            res.json(result);
        }
    });
});

// GET Calories
app.get("/api/calories", (req, res) => {
    db.query("SELECT * FROM calories", (err, result) => {
        if (err) {
            res.status(500).json({ error: "Database error" });
        } else {
            res.json(result);
        }
    });
});

// POST Signup
app.post("/api/signup", async (req, res) => {

    const {
        first_name,
        last_name,
        email,
        gender,
        age_group,
        goal,
        preferred_meal,
        password
    } = req.body;

    const fields = [
        first_name,
        last_name,
        email,
        gender,
        age_group,
        goal,
        preferred_meal,
        password
    ];

    if (fields.some(value =>
        typeof value !== "string" || !value.trim())) {

        return res.status(400).json({
            error: "Please fill in all fields"
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            error: "Invalid email address"
        });
    }

    if (password.length < 8 || Buffer.byteLength(password) > 72) {
        return res.status(400).json({
            error: "Invalid password length"
        });
    }

    try {

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `INSERT INTO users
        (first_name, last_name, email, gender, age_group,
        goal, preferred_meal, password, role)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

        db.query(sql, [
            first_name.trim(),
            last_name.trim(),
            email.trim().toLowerCase(),
            gender,
            age_group,
            goal,
            preferred_meal,
            hashedPassword,
            "user"
        ], (err, result) => {

            if (err) {

                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        error: "Email already exists"
                    });
                }

                return res.status(500).json({
                    error: "Database error"
                });

            } else {

                res.status(201).json({
                    message: "Registration successful",
                    id: result.insertId
                });

            }
        });

    } catch (err) {

        res.status(500).json({
            error: "Registration failed"
        });

    }
});

// POST Login
app.post("/api/login", (req, res) => {

    const { email, password } = req.body;

    if (!email || !password ||
        typeof email !== "string" ||
        typeof password !== "string") {

        return res.status(400).json({
            error: "Email and password are required"
        });
    }

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email.trim().toLowerCase()], async (err, result) => {

        if (err) {
            return res.status(500).json({
                error: "Database error"
            });
        }

        if (result.length === 0) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        const user = result[0];

        try {

            const validPassword = await bcrypt.compare(
                password,
                user.password
            );

            if (!validPassword) {
                return res.status(401).json({
                    error: "Invalid email or password"
                });
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    role: user.role
                },
                process.env.JWT_SECRET,
                { expiresIn: "1h" }
            );

            res.json({
                message: "Login successful",
                token: token,
                role: user.role,
                first_name: user.first_name
            });

        } catch (err) {

            console.log("Login error:", err.message);

            res.status(500).json({
                error: "Login failed"
            });

        }
    });
});
// GET All Users - Admin Only
app.get("/api/admin/users", verifyToken, isAdmin, (req, res) => {

    const sql = `SELECT id, first_name, last_name,
                 email, gender, age_group, goal,
                 preferred_meal, role FROM users`;

    db.query(sql, (err, result) => {

        if (err) {
            res.status(500).json({
                error: "Database error"
            });
        } else {
            res.json(result);
        }

    });
});
// POST Calories - Admin Only
app.post("/api/calories", verifyToken, isAdmin, (req, res) => {

    const { food_name, serving, calories } = req.body;

    if (!food_name || !serving ||
        calories === "" || calories == null ||
        !Number.isFinite(Number(calories)) ||
        Number(calories) < 0) {

        return res.status(400).json({
            error: "Please enter valid food information"
        });
    }

    const sql = `INSERT INTO calories
                 (food_name, serving, calories)
                 VALUES (?, ?, ?)`;

    db.query(sql, [food_name, serving, calories], (err, result) => {

        if (err) {
            res.status(500).json({
                error: "Database error"
            });
        } else {
            res.status(201).json({
                message: "Food added successfully",
                id: result.insertId
            });
        }
    });
});

// PUT Calories - Admin Only
app.put("/api/calories/:id", verifyToken, isAdmin, (req, res) => {

    const id = req.params.id;

    const { food_name, serving, calories } = req.body;

    if (!food_name || !serving ||
        calories === "" || calories == null ||
        !Number.isFinite(Number(calories)) ||
        Number(calories) < 0) {

        return res.status(400).json({
            error: "Please enter valid food information"
        });
    }

    const sql = `UPDATE calories
                 SET food_name = ?, serving = ?, calories = ?
                 WHERE id = ?`;

    db.query(sql, [food_name, serving, calories, id], (err, result) => {

        if (err) {
            res.status(500).json({
                error: "Database error"
            });
        } else if (result.affectedRows === 0) {
            res.status(404).json({
                error: "Food not found"
            });
        } else {
            res.json({
                message: "Food updated successfully"
            });
        }
    });
});

// DELETE Calories - Admin Only
app.delete("/api/calories/:id", verifyToken, isAdmin, (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM calories WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            res.status(500).json({
                error: "Database error"
            });
        } else if (result.affectedRows === 0) {
            res.status(404).json({
                error: "Food not found"
            });
        } else {
            res.json({
                message: "Food deleted successfully"
            });
        }
    });
});
// ADD Diet Plan
app.post("/api/diet_plans", verifyToken, isAdmin, (req, res) => {

    const { plan_name, breakfast, lunch, dinner, snack, calories } = req.body;

    if (!plan_name || !breakfast || !lunch || !dinner || !snack ||
        calories == null || calories === "" ||
        !Number.isFinite(Number(calories)) || Number(calories) < 0) {

        return res.status(400).json({
            error: "Please enter valid plan information"
        });
    }

    const sql = `INSERT INTO diet_plans
        (plan_name, breakfast, lunch, dinner, snack, calories)
        VALUES (?, ?, ?, ?, ?, ?)`;

    db.query(sql,
        [plan_name, breakfast, lunch, dinner, snack, calories],
        (err, result) => {

            if (err) {
                res.status(500).json({ error: "Database error" });
            } else {
                res.status(201).json({ message: "Plan added successfully" });
            }
        });
});


// UPDATE Diet Plan
app.put("/api/diet_plans/:id", verifyToken, isAdmin, (req, res) => {

    const id = req.params.id;

    const { plan_name, breakfast, lunch, dinner, snack, calories } = req.body;

    if (!plan_name || !breakfast || !lunch || !dinner || !snack ||
        calories == null || calories === "" ||
        !Number.isFinite(Number(calories)) || Number(calories) < 0) {

        return res.status(400).json({
            error: "Please enter valid plan information"
        });
    }

    const sql = `UPDATE diet_plans
        SET plan_name = ?, breakfast = ?, lunch = ?,
        dinner = ?, snack = ?, calories = ?
        WHERE id = ?`;

    db.query(sql,
        [plan_name, breakfast, lunch, dinner, snack, calories, id],
        (err, result) => {

            if (err) {
                res.status(500).json({ error: "Database error" });
            } else if (result.affectedRows === 0) {
                res.status(404).json({ error: "Plan not found" });
            } else {
                res.json({ message: "Plan updated successfully" });
            }
        });
});


// DELETE Diet Plan
app.delete("/api/diet_plans/:id", verifyToken, isAdmin, (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM diet_plans WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            res.status(500).json({ error: "Database error" });
        } else if (result.affectedRows === 0) {
            res.status(404).json({ error: "Plan not found" });
        } else {
            res.json({ message: "Plan deleted successfully" });
        }
    });
});
// Save BMI - Logged-in User
app.post("/api/bmi", verifyToken, (req, res) => {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    const user_id = req.user.id;

    if (!Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 || height <= 0) {

        return res.status(400).json({
            error: "Please enter valid weight and height"
        });
    }

    const bmi = Number(
        (weight / ((height / 100) ** 2)).toFixed(2)
    );

    if (!Number.isFinite(bmi) || bmi <= 0) {
        return res.status(400).json({
            error: "Invalid BMI result"
        });
    }

    let category;

    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi < 25) {
        category = "Normal";
    } else if (bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    const sql = `INSERT INTO bmi
        (weight, height, bmi, category, user_id)
        VALUES (?, ?, ?, ?, ?)`;

    db.query(sql,
        [weight, height, bmi, category, user_id],
        (err, result) => {

            if (err) {
                res.status(500).json({
                    error: "Database error"
                });
            } else {
                res.status(201).json({
                    message: "BMI saved successfully",
                    bmi: bmi,
                    category: category
                });
            }
        });
});
// Start Server
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, "0.0.0.0", () => {
    console.log("Server is running on port " + PORT);
});

server.on("error", (err) => {
    console.log("Server error:", err);
});

server.on("close", () => {
    console.log("Server has stopped");
});