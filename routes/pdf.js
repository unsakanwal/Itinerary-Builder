const express = require("express");
const router = express.Router();
const db = require("./db");
const fs = require("fs");
const path = require("path");
const generatePdf = require("../pdf/generatePdf");

const coverPage = require("../pdf/templates/coverPage");
const accommodationPage = require("../pdf/templates/accommodationPage");
const transportPage = require("../pdf/templates/transportPage");
const dayPage = require("../pdf/templates/dayPage");
const complementaryPage = require("../pdf/templates/complementaryPage");
const inclusionsExclusionsPage = require("../pdf/templates/inclusionsExclusionsPage");
const termsPage = require("../pdf/templates/termsPage");
const musthavesPage = require("../pdf/templates/musthavesPage");
const thankyouPage = require("../pdf/templates/thankyouPage");

// Resolve paths relative to THIS file (routes/pdf.js -> project root)
const PROJECT_ROOT = path.resolve(__dirname, "..");

// Convert a local image file to a base64 data URI - works on ALL platforms
function imgToDataUri(relPath) {
  try {
    const absPath = path.join(PROJECT_ROOT, relPath);
    if (!fs.existsSync(absPath)) {
      console.warn("Image not found:", absPath);
      return "";
    }
    const ext = path.extname(relPath).toLowerCase().replace(".", "");
    let mime;
    if (ext === "png") mime = "image/png";
    else if (ext === "ttf" || ext === "woff") mime = "font/truetype";
    else mime = "image/jpeg";
    const data = fs.readFileSync(absPath).toString("base64");
    return `data:${mime};base64,${data}`;
  } catch (e) {
    console.warn("imgToDataUri error:", e.message);
    return "";
  }
}

// Convert CSS asset URLs: replace __ASSETS_BASE__path/to/file with base64 data URI
function withAssets(css) {
  return css.replace(/__ASSETS_BASE__(pdf\/assets\/[^"'\)]+)/g, (match, relPath) => {
    return imgToDataUri(relPath);
  });
}

// Load and embed all CSS
const globalCss   = withAssets(fs.readFileSync(path.join(PROJECT_ROOT, "pdf/templates/global.css"), "utf8"));
const coverCss    = withAssets(fs.readFileSync(path.join(PROJECT_ROOT, "pdf/templates/cover.css"), "utf8"));
const accommodationCss = fs.readFileSync(path.join(PROJECT_ROOT, "pdf/templates/accommodation.css"), "utf8");
const transportCss     = fs.readFileSync(path.join(PROJECT_ROOT, "pdf/templates/transport.css"), "utf8");
const dayCss           = fs.readFileSync(path.join(PROJECT_ROOT, "pdf/templates/day.css"), "utf8");
const complementaryCss = fs.readFileSync(path.join(PROJECT_ROOT, "pdf/templates/complementary.css"), "utf8");
const incExcCss        = fs.readFileSync(path.join(PROJECT_ROOT, "pdf/templates/inclusionsExclusions.css"), "utf8");
const termsCss         = fs.readFileSync(path.join(PROJECT_ROOT, "pdf/templates/terms.css"), "utf8");
const musthavesCss     = fs.readFileSync(path.join(PROJECT_ROOT, "pdf/templates/musthaves.css"), "utf8");
const thankyouCss      = fs.readFileSync(path.join(PROJECT_ROOT, "pdf/templates/thankyou.css"), "utf8");

const incExcData = {
  inclusions: [
    "Private vehicle for inter-city transfers",
    "Accommodation as mentioned in the itinerary",
    "Meal plan as mentioned",
    "1-hour Shikara ride",
    "Driver expenses (toll, parking, fuel, night stays, meals)",
    "Sightseeing as per itinerary"
  ],
  exclusions: [
    "Air/Train tickets (to be arranged by guests)",
    "Union cabs as and when required",
    "Pony rides anywhere",
    "Gondola rides Gulmarg",
    "Anti-skid snow cabs (mandatory after snowfall)",
    "Garden entry tickets",
    "Lunches during the tour",
    "Travel insurance",
    "Personal expenses (laundry, tips, calls, etc.)",
    "Anything not mentioned in inclusions"
  ]
};

const termsData = {
  terms: [
    "The balance amount must be paid one week before arrival.",
    "Rates are net and non-commissionable.",
    "Vehicle is not at guest disposal.",
    "No refund on unutilized services.",
    "Additional services charged as per rates."
  ],
  cancellation: [
    "Within 60 days: 25% retention.",
    "Within 25 days: 50% retention.",
    "Within 15 days: 100% retention."
  ],
  expenses: [
    "Garden entry tickets: \u20b920\u2013\u20b9100",
    "Pony rides approx \u20b91500",
    "Guide services approx \u20b9900",
    "Snow cab approx \u20b92500"
  ],
  note: "Government-fixed rates will be shared separately."
};

router.get("/:tripId", async (req, res) => {
  try {
    const { tripId } = req.params;

    const [tripRows] = await db.query("SELECT * FROM trips WHERE id = ?", [tripId]);
    if (tripRows.length === 0) return res.status(404).json({ error: "Trip not found" });
    const trip = tripRows[0];

    const [days] = await db.query(
      "SELECT * FROM trip_days WHERE trip_id=? ORDER BY sort_order ASC",
      [tripId]
    );

    // Auto-fix day dates from trip start_date if DB dates have wrong year
    if (trip.start_date && days.length > 0) {
      const tripStart = new Date(trip.start_date);
      days.forEach((day, idx) => {
        const dayDate = day.day_date ? new Date(day.day_date) : null;
        if (!dayDate || dayDate.getUTCFullYear() !== tripStart.getUTCFullYear()) {
          const computed = new Date(tripStart);
          computed.setUTCDate(tripStart.getUTCDate() + idx);
          day.day_date = computed.toISOString().split("T")[0];
        }
      });
    }

    // Default hero images per day sort order - embed as base64
    const defaultDayImages = {
      1: "pdf/assets/images/day1-srinagar.jpg",
      2: "pdf/assets/images/day2-sonamarg.jpg",
      3: "pdf/assets/images/day3-gulmarg.jpg",
      4: "pdf/assets/images/day4-departure.jpg",
    };

    for (const day of days) {
      const [bullets] = await db.query(
        "SELECT bullet_text FROM trip_day_bullets WHERE trip_day_id=?",
        [day.id]
      );
      day.bullets = bullets.map(b => b.bullet_text);
      const imgRelPath = day.hero_image || defaultDayImages[day.sort_order] || "pdf/assets/images/day1-srinagar.jpg";
      day.hero_image = imgToDataUri(imgRelPath);
    }

    const [nights] = await db.query(
      `SELECT tn.*, h.name AS hotel_name, h.star_rating
       FROM trip_nights tn
       LEFT JOIN hotels h ON tn.hotel_id = h.id
       WHERE tn.trip_id=?
       ORDER BY tn.night_order ASC`,
      [tripId]
    );

    for (const night of nights) {
      // Use accommodation image as base64 data URI
      const order = Number(night.night_order) || 1;
      night.image_data_uri = imgToDataUri(`pdf/assets/images/accommodation-${order}.jpg`);
      if (night.hotel_id) {
        const [imgs] = await db.query("SELECT image_url FROM hotel_images WHERE hotel_id=?", [night.hotel_id]);
        night.images = imgs.map(x => x.image_url);
      } else {
        night.images = [];
      }
    }

    const [staticRows] = await db.query("SELECT * FROM static_content LIMIT 1");

    let html = `
    <html>
    <head>
      <style>
        ${globalCss}
        ${coverCss}
        ${accommodationCss}
        ${transportCss}
        ${dayCss}
        ${complementaryCss}
        ${incExcCss}
        ${termsCss}
        ${musthavesCss}
        ${thankyouCss}
      </style>
    </head>
    <body>
    `;

    html += coverPage(trip);
    html += accommodationPage(nights);
    html += transportPage(days);
    days.forEach(day => { html += dayPage(day); });
    html += complementaryPage({
      title: "SRINAGAR INCLUSION – 1 HOUR (SHIKARA RIDE)",
      hero_image: imgToDataUri("pdf/assets/images/shikara.jpg"),
      bullets: [
        "Board your Shikara from the ghat and glide across Dal Lake.",
        "Stop at floating market to sample Kahwa or explore crafts.",
        "Return relaxed with beautiful lake views."
      ]
    });
    html += inclusionsExclusionsPage(incExcData);
    html += termsPage(termsData);
    html += musthavesPage({
      mustHaves: [
        "Carry postpaid SIM cards to Kashmir.",
        "Prepaid SIMs from outside J&K do not work in Kashmir.",
        "Prepaid SIMs can be purchased at Srinagar Airport.",
        "Carry light woollens up to October end and heavy woollens from November to March.",
        "No AC vehicle available on steep hill drives.",
        "Ask agent for government-fixed rates to avoid extra charges."
      ],
      responsibilities: [
        "Timely payment of tour balance",
        "Carrying valid SIM, ID proofs, suitable clothing",
        "Paying directly for optional activities/union services",
        "Following government regulations and local rules",
        "Bearing costs for services not included"
      ],
      payment: { beneficiary: "VIAKASHMIR OPC PRIVATE LIMITED", account: "001361900005184", ifsc: "YESB0000013" },
      contact: { phone: "+91 9186051499", partner: "Via Kashmir" }
    });
    html += thankyouPage({
      phone: "+91 9188051499",
      website: "viakashmir.com",
      brand: "VIAKASHMIR",
      hiker_img: imgToDataUri("pdf/assets/images/hiker.png")
    });
    html += `</body></html>`;

    const outputPath = path.join(__dirname, `../trip-${tripId}.pdf`);
    await generatePdf(html, outputPath);
    res.download(outputPath);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
