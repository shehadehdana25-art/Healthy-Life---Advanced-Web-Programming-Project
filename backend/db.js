import mysql from "mysql2";

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "healthy_life",
    port: 3306
});

db.connect((err) => {
    if (err) {
        console.log("Connection failed", err);
    } else {
        console.log("Database connected");
    }
});

export default db;