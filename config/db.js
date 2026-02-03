const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",           // XAMPP default
  password: "",           // XAMPP default
  database: "stillhouse", // change to your DB name
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

db.getConnection((err, connection) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL");
    connection.release();
  }
});

module.exports = db;
