const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",        // change if needed
  password: "ArJiT@1407",        // your MySQL password
  database: "movies_db"
});

db.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err);
    return;
  }
  console.log("Connected to MySQL: movies_db");
});

module.exports = db;
