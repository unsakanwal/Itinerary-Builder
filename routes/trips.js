const express = require("express");
const router = express.Router();
const db = require("./db");

// Create trip
router.post("/", async (req, res) => {
  try {
    const { guest_name, start_date, pax, total_price, currency } = req.body;

    const [result] = await db.query(
      "INSERT INTO trips (guest_name, start_date, pax, total_price, currency) VALUES (?, ?, ?, ?, ?)",
      [guest_name, start_date, pax, total_price, currency]
    );

    res.json({ message: "Trip created", trip_id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get trip by ID
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM trips WHERE id = ?", [req.params.id]);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;