const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    port: 3360, 
    password: "",
    database: "auth_system"
});

connection.connect((err) => {
    if (err) {
        console.log("❌ Connection failed:", err.stack);
    } else {
        console.log("✅ Connected to back successfully");
    }
});

module.exports = connection;
