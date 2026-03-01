const express = require("express");
const router = express.Router();
const db = require("./db");

// Get all hotels
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM hotels");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add hotel
router.post("/", async (req, res) => {
  try {
    const { name, city, star_rating, description } = req.body;

    const [result] = await db.query(
      "INSERT INTO hotels (name, city, star_rating, description) VALUES (?, ?, ?, ?)",
      [name, city, star_rating, description]
    );

    res.json({ message: "Hotel added", hotel_id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;