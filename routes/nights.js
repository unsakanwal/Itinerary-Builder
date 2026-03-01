const express = require("express");
const router = express.Router();
const db = require("./db");

/**
 * 1) Add a night (accommodation)
 * POST /api/nights/:tripId
 */
router.post("/:tripId", async (req, res) => {
  try {
    const { tripId } = req.params;
    const { night_order, city, hotel_id, room_type, meal_plan } = req.body;

    // if hotel_id provided, confirm hotel exists
    if (hotel_id) {
      const [hotelCheck] = await db.query("SELECT id FROM hotels WHERE id = ?", [
        hotel_id,
      ]);
      if (hotelCheck.length === 0) {
        return res.status(404).json({ error: "Hotel not found. Wrong hotel_id." });
      }
    }

    const [result] = await db.query(
      `INSERT INTO trip_nights (trip_id, night_order, city, hotel_id, room_type, meal_plan)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [tripId, night_order, city, hotel_id || null, room_type, meal_plan]
    );

    res.json({ message: "Night added!", night_id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * 2) Get all nights of a trip (with hotel details + images)
 * GET /api/nights/:tripId
 */
router.get("/:tripId", async (req, res) => {
  try {
    const { tripId } = req.params;

    // nights + hotel info
    const [nights] = await db.query(
      `SELECT tn.*, h.name AS hotel_name, h.star_rating
       FROM trip_nights tn
       LEFT JOIN hotels h ON tn.hotel_id = h.id
       WHERE tn.trip_id = ?
       ORDER BY tn.night_order ASC`,
      [tripId]
    );

    // attach images for each night hotel
    for (const night of nights) {
      if (night.hotel_id) {
        const [imgs] = await db.query(
          "SELECT image_url FROM hotel_images WHERE hotel_id = ?",
          [night.hotel_id]
        );
        night.images = imgs.map((x) => x.image_url);
      } else {
        night.images = [];
      }
    }

    res.json(nights);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * 3) Update a night (change hotel, meal plan, etc.)
 * PUT /api/nights/:nightId
 */
router.put("/update/:nightId", async (req, res) => {
  try {
    const { nightId } = req.params;
    const { city, hotel_id, room_type, meal_plan, night_order } = req.body;

    await db.query(
      `UPDATE trip_nights
       SET city=?, hotel_id=?, room_type=?, meal_plan=?, night_order=?
       WHERE id=?`,
      [city, hotel_id || null, room_type, meal_plan, night_order, nightId]
    );

    res.json({ message: "Night updated!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;