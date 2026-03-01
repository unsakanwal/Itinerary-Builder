const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Kanwal4321@",
  database: "itinerary_builder",
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;