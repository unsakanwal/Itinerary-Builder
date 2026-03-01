const express = require("express");
const router = express.Router();
const db = require("./db");

/**
 * 1) Add a day to a trip
 * POST /api/days/:tripId
 */
router.post("/:tripId", async (req, res) => {
  try {
    const { tripId } = req.params;
    const { sort_order, day_date, title, hero_image, transport_service } = req.body;

    const [result] = await db.query(
      `INSERT INTO trip_days (trip_id, sort_order, day_date, title, hero_image, transport_service)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [tripId, sort_order, day_date, title, hero_image, transport_service]
    );

    res.json({ message: "Day added!", day_id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * 2) Get all days of a trip (sorted)
 * GET /api/days/:tripId
 */
router.get("/:tripId", async (req, res) => {
  try {
    const { tripId } = req.params;

    const [days] = await db.query(
      `SELECT * FROM trip_days WHERE trip_id = ? ORDER BY sort_order ASC`,
      [tripId]
    );

    // attach bullets for each day
    for (const day of days) {
      const [bullets] = await db.query(
        "SELECT bullet_text FROM trip_day_bullets WHERE trip_day_id = ?",
        [day.id]
      );
      day.bullets = bullets.map((b) => b.bullet_text);
    }

    res.json(days);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * 3) Add bullet to a day
 * POST /api/days/bullets/:dayId
 */
router.post("/bullets/:dayId", async (req, res) => {
  try {
    const { dayId } = req.params;
    const { bullet_text } = req.body;

    // STEP 1: Check if day exists
    const [check] = await db.query(
      "SELECT id FROM trip_days WHERE id = ?",
      [dayId]
    );

    if (check.length === 0) {
      return res.status(404).json({
        error: "Day not found. Please use correct day_id."
      });
    }

    // STEP 2: Insert bullet
    await db.query(
      "INSERT INTO trip_day_bullets (trip_day_id, bullet_text) VALUES (?, ?)",
      [dayId, bullet_text]
    );

    res.json({ message: "Bullet added successfully!" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * 4) Reorder days (drag & drop)
 * PUT /api/days/reorder/:tripId
 * Body: [{ day_id: 10, sort_order: 1 }, { day_id: 11, sort_order: 2 }]
 */
router.put("/reorder/:tripId", async (req, res) => {
  const conn = await db.getConnection();
  try {
    const updates = req.body; // array of {day_id, sort_order}

    await conn.beginTransaction();

    for (const item of updates) {
      await conn.query("UPDATE trip_days SET sort_order = ? WHERE id = ?", [
        item.sort_order,
        item.day_id,
      ]);
    }

    await conn.commit();
    res.json({ message: "Days reordered!" });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

module.exports = router;