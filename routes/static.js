const express = require("express");
const router = express.Router();
const db = require("./db");

/**
 * 1) Get static content
 * GET /api/static
 */
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM static_content LIMIT 1");

    if (rows.length === 0) {
      return res.json({
        message: "No static content found. Please create it first.",
        data: null,
      });
    }

    res.json({ data: rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * 2) Create static content (only once)
 * POST /api/static
 */
router.post("/", async (req, res) => {
  try {
    const { terms_html, payment_html, inclusions_html, exclusions_html, thankyou_html } =
      req.body;

    // check if already exists
    const [existing] = await db.query("SELECT id FROM static_content LIMIT 1");
    if (existing.length > 0) {
      return res.status(400).json({
        error: "Static content already exists. Use PUT /api/static to update.",
      });
    }

    await db.query(
      `INSERT INTO static_content (terms_html, payment_html, inclusions_html, exclusions_html, thankyou_html)
       VALUES (?, ?, ?, ?, ?)`,
      [terms_html, payment_html, inclusions_html, exclusions_html, thankyou_html]
    );

    res.json({ message: "Static content created!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 *3) Update static content (admin edits)
 * PUT /api/static
 */
router.put("/", async (req, res) => {
  try {
    const { terms_html, payment_html, inclusions_html, exclusions_html, thankyou_html } =
      req.body;

    const [existing] = await db.query("SELECT id FROM static_content LIMIT 1");
    if (existing.length === 0) {
      return res.status(400).json({
        error: "No static content exists yet. Use POST /api/static first.",
      });
    }

    await db.query(
      `UPDATE static_content
       SET terms_html=?, payment_html=?, inclusions_html=?, exclusions_html=?, thankyou_html=?
       WHERE id=?`,
      [
        terms_html,
        payment_html,
        inclusions_html,
        exclusions_html,
        thankyou_html,
        existing[0].id,
      ]
    );

    res.json({ message: "Static content updated!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;